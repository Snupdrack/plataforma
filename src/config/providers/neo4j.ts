import { env } from '@/config/env';
import { BaseProvider, ProviderConfig, ProviderResponse, createSimulatedResponse } from './base';
import { mockKnowledgeGraph } from '@/lib/mock-data';
import type { KnowledgeGraph, GraphNode, GraphEdge } from '@/lib/types';

// ============ CONFIG ============
interface Neo4jConfig extends ProviderConfig {
  uri: string;
  username: string;
  password: string;
  database: string;
}

// ============ RESPONSE TYPES ============
interface CypherQueryResult {
  records: Array<Record<string, unknown>>;
  summary: {
    query: {
      text: string;
    };
    counters: {
      nodesCreated: number;
      relationshipsCreated: number;
      propertiesSet: number;
    };
  };
}

interface PathResult {
  path: Array<{
    node: GraphNode;
    relationship?: { type: string; properties: Record<string, unknown> };
  }>;
  length: number;
}

// ============ PROVIDER ============
export class Neo4jProvider extends BaseProvider<Neo4jConfig> {
  private driver: unknown = null;

  constructor() {
    const password = env.neo4j.password;
    super({
      name: 'Neo4j Knowledge Graph',
      provider: 'neo4j',
      baseUrl: env.neo4j.uri,
      uri: env.neo4j.uri,
      username: env.neo4j.username,
      password,
      database: env.neo4j.database,
      isConfigured: !!password,
    });

    // Initialize driver lazily — only when configured and used
    if (this.config.isConfigured) {
      this.initDriver();
    }
  }

  private async initDriver(): Promise<void> {
    // Neo4j driver is not installed by default - only attempt when configured
    // Install with: bun add neo4j-driver
    console.warn('[Neo4jProvider] neo4j-driver is not installed. Install with: bun add neo4j-driver. Falling back to simulation.');
    this.config.isConfigured = false;
    this.driver = null;
  }

  private async getSession(): Promise<unknown> {
    if (!this.driver) {
      await this.initDriver();
    }
    if (!this.driver) return null;

    const driver = this.driver as {
      session: (opts: { database: string }) => {
        run: (cypher: string, params?: Record<string, unknown>) => Promise<CypherQueryResult>;
        close: () => void;
      };
    };
    return driver.session({ database: this.config.database });
  }

  protected async simulate<T>(endpoint: string, startTime: number): Promise<ProviderResponse<T>> {
    if (endpoint.includes('query') || endpoint.includes('graph')) {
      return createSimulatedResponse(mockKnowledgeGraph as unknown as T, this.config.provider, 'Neo4j', startTime);
    }
    if (endpoint.includes('node')) {
      const node: GraphNode = {
        id: `sim-${Date.now()}`,
        label: 'Simulated Node',
        type: 'persona',
      };
      return createSimulatedResponse(node as unknown as T, this.config.provider, 'Neo4j', startTime);
    }
    if (endpoint.includes('relationship') || endpoint.includes('edge')) {
      const edge: GraphEdge = {
        source: 'sim-source',
        target: 'sim-target',
        label: 'RELATED_TO',
      };
      return createSimulatedResponse(edge as unknown as T, this.config.provider, 'Neo4j', startTime);
    }
    if (endpoint.includes('path')) {
      const pathResult: PathResult = {
        path: [
          { node: { id: 'persona-1', label: 'Roberto Gomez Rodriguez', type: 'persona' } },
          {
            node: { id: 'empresa-1', label: 'TechCorp Solutions', type: 'empresa' },
            relationship: { type: 'EMPLEADO_EN', properties: {} },
          },
        ],
        length: 1,
      };
      return createSimulatedResponse(pathResult as unknown as T, this.config.provider, 'Neo4j', startTime);
    }
    return createSimulatedResponse(mockKnowledgeGraph as unknown as T, this.config.provider, 'Neo4j', startTime);
  }

  // ---- Run Cypher Query ----
  async queryGraph(cypher: string, params?: Record<string, unknown>): Promise<ProviderResponse<KnowledgeGraph>> {
    const startTime = Date.now();
    if (!this.config.isConfigured) {
      return this.simulate<KnowledgeGraph>('query', startTime);
    }

    const session = await this.getSession();
    if (!session) {
      return this.simulate<KnowledgeGraph>('query', startTime);
    }

    const s = session as {
      run: (cypher: string, params?: Record<string, unknown>) => Promise<CypherQueryResult>;
      close: () => void;
    };

    try {
      const result = await s.run(cypher, params);

      // Transform Neo4j records to KnowledgeGraph
      const nodes: GraphNode[] = [];
      const edges: GraphEdge[] = [];
      const nodeIds = new Set<string>();

      for (const record of result.records) {
        const values = Object.values(record);
        for (const value of values) {
          if (this.isNeo4jNode(value)) {
            const node = this.transformNeo4jNode(value);
            if (!nodeIds.has(node.id)) {
              nodeIds.add(node.id);
              nodes.push(node);
            }
          }
          if (this.isNeo4jRelationship(value)) {
            edges.push(this.transformNeo4jRelationship(value));
          }
        }
      }

      return {
        success: true,
        data: { nodes, edges },
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Neo4j query failed',
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } finally {
      s.close();
    }
  }

  // ---- Create Node ----
  async createNode(label: string, properties: Record<string, unknown>): Promise<ProviderResponse<GraphNode>> {
    const startTime = Date.now();
    if (!this.config.isConfigured) {
      return this.simulate<GraphNode>('node', startTime);
    }

    const session = await this.getSession();
    if (!session) {
      return this.simulate<GraphNode>('node', startTime);
    }

    const s = session as {
      run: (cypher: string, params?: Record<string, unknown>) => Promise<CypherQueryResult>;
      close: () => void;
    };

    try {
      const cypher = `CREATE (n:${label} $props) RETURN n`;
      const result = await s.run(cypher, { props: properties });
      const createdNode = this.extractNodeFromResult(result);

      return {
        success: true,
        data: createdNode,
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Node creation failed',
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } finally {
      s.close();
    }
  }

  // ---- Create Relationship ----
  async createRelationship(
    fromId: string,
    toId: string,
    type: string,
    properties?: Record<string, unknown>
  ): Promise<ProviderResponse<GraphEdge>> {
    const startTime = Date.now();
    if (!this.config.isConfigured) {
      return this.simulate<GraphEdge>('relationship', startTime);
    }

    const session = await this.getSession();
    if (!session) {
      return this.simulate<GraphEdge>('relationship', startTime);
    }

    const s = session as {
      run: (cypher: string, params?: Record<string, unknown>) => Promise<CypherQueryResult>;
      close: () => void;
    };

    try {
      const safeType = type.replace(/[^a-zA-Z0-9_]/g, '_');
      const cypher = `
        MATCH (a), (b)
        WHERE elementId(a) = $fromId OR id(a) = toInteger($fromId)
          AND elementId(b) = $toId OR id(b) = toInteger($toId)
        CREATE (a)-[r:${safeType} $props]->(b)
        RETURN type(r) AS relType, elementId(a) AS fromId, elementId(b) AS toId
      `;
      const result = await s.run(cypher, { fromId, toId, props: properties ?? {} });

      const edge: GraphEdge = {
        source: fromId,
        target: toId,
        label: type,
      };

      return {
        success: true,
        data: edge,
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Relationship creation failed',
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } finally {
      s.close();
    }
  }

  // ---- Find Paths ----
  async findPaths(fromId: string, toId: string, maxDepth = 5): Promise<ProviderResponse<PathResult[]>> {
    const startTime = Date.now();
    if (!this.config.isConfigured) {
      return this.simulate<PathResult[]>('path', startTime);
    }

    const session = await this.getSession();
    if (!session) {
      return this.simulate<PathResult[]>('path', startTime);
    }

    const s = session as {
      run: (cypher: string, params?: Record<string, unknown>) => Promise<CypherQueryResult>;
      close: () => void;
    };

    try {
      const cypher = `
        MATCH path = (a)-[*1..${maxDepth}]-(b)
        WHERE elementId(a) = $fromId OR id(a) = toInteger($fromId)
          AND elementId(b) = $toId OR id(b) = toInteger($toId)
        RETURN path
        LIMIT 10
      `;
      const result = await s.run(cypher, { fromId, toId });

      const paths: PathResult[] = [];
      for (const record of result.records) {
        const path = record['path'];
        if (path && typeof path === 'object' && 'length' in (path as object)) {
          paths.push({
            path: [],
            length: (path as { length: number }).length,
          });
        }
      }

      return {
        success: true,
        data: paths,
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Path search failed',
        meta: {
          provider: this.config.provider,
          source: 'Neo4j',
          response_time_ms: Date.now() - startTime,
          cached: false,
          simulated: false,
        },
      };
    } finally {
      s.close();
    }
  }

  // ---- Helpers for Neo4j record transformation ----
  private isNeo4jNode(value: unknown): boolean {
    return value && typeof value === 'object' && value.identity !== undefined && value.labels !== undefined;
  }

  private isNeo4jRelationship(value: unknown): boolean {
    return value && typeof value === 'object' && value.type !== undefined && value.start !== undefined && value.end !== undefined;
  }

  private transformNeo4jNode(node: any): GraphNode {
    const labels: string[] = node.labels || [];
    const typeMap: Record<string, GraphNode['type']> = {
      Person: 'persona',
      Company: 'empresa',
      CURP: 'curp',
      RFC: 'rfc',
      Email: 'email',
      Phone: 'telefono',
      Domain: 'dominio',
      SocialMedia: 'red_social',
      Username: 'username',
    };

    const label = labels[0] || 'Person';
    const props = node.properties || {};

    return {
      id: String(node.identity?.toNumber?.() ?? node.identity ?? `node-${Date.now()}`),
      label: props.nombre || props.name || props.label || label,
      type: typeMap[label] || 'persona',
      value: props.value || undefined,
    };
  }

  private transformNeo4jRelationship(rel: any): GraphEdge {
    return {
      source: String(rel.start?.toNumber?.() ?? rel.start ?? 'unknown'),
      target: String(rel.end?.toNumber?.() ?? rel.end ?? 'unknown'),
      label: rel.type || 'RELATED_TO',
    };
  }

  private extractNodeFromResult(result: CypherQueryResult): GraphNode {
    const record = result.records[0];
    if (!record) {
      return { id: `node-${Date.now()}`, label: 'Created Node', type: 'persona' };
    }
    const nodeValue = Object.values(record)[0];
    if (this.isNeo4jNode(nodeValue)) {
      return this.transformNeo4jNode(nodeValue);
    }
    return { id: `node-${Date.now()}`, label: 'Created Node', type: 'persona' };
  }
}
