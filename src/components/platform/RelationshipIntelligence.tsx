'use client';

import {
  Network,
  GitBranch,
  Users,
  Eye,
  AlertTriangle,
  Fingerprint,
  Activity,
  Database,
  Code2,
  Mail,
  Phone,
  Building2,
  Globe,
  Hash,
  AtSign,
  Linkedin,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockKnowledgeGraph } from '@/lib/mock-data';
import type { GraphNode, GraphEdge } from '@/lib/types';

const nodeTypeConfig: Record<
  string,
  { color: string; borderColor: string; bg: string; icon: React.ElementType; label: string }
> = {
  persona: { color: 'text-cyan-400', borderColor: 'border-cyan-500/60', bg: 'bg-cyan-500/10', icon: Users, label: 'Persona' },
  curp: { color: 'text-cyan-300', borderColor: 'border-cyan-400/40', bg: 'bg-cyan-500/5', icon: Hash, label: 'CURP' },
  rfc: { color: 'text-emerald-400', borderColor: 'border-emerald-400/40', bg: 'bg-emerald-500/5', icon: Hash, label: 'RFC' },
  email: { color: 'text-purple-400', borderColor: 'border-purple-400/40', bg: 'bg-purple-500/5', icon: Mail, label: 'Email' },
  telefono: { color: 'text-yellow-400', borderColor: 'border-yellow-400/40', bg: 'bg-yellow-500/5', icon: Phone, label: 'Telefono' },
  empresa: { color: 'text-orange-400', borderColor: 'border-orange-400/40', bg: 'bg-orange-500/5', icon: Building2, label: 'Empresa' },
  dominio: { color: 'text-pink-400', borderColor: 'border-pink-400/40', bg: 'bg-pink-500/5', icon: Globe, label: 'Dominio' },
  username: { color: 'text-violet-400', borderColor: 'border-violet-400/40', bg: 'bg-violet-500/5', icon: AtSign, label: 'Username' },
  red_social: { color: 'text-blue-400', borderColor: 'border-blue-400/40', bg: 'bg-blue-500/5', icon: Linkedin, label: 'Red Social' },
};

const capabilities = [
  {
    icon: Fingerprint,
    title: 'Entity Resolution',
    description: 'Resolucion automatica de entidades duplicadas mediante algoritmos de similitud y correlacion',
    color: 'cyan',
  },
  {
    icon: Eye,
    title: 'Deteccion de redes ocultas',
    description: 'Identificacion de conexiones ocultas entre entidades aparentemente no relacionadas',
    color: 'purple',
  },
  {
    icon: GitBranch,
    title: 'Relaciones indirectas',
    description: 'Descubrimiento de relaciones de segundo y tercer nivel entre entidades del grafo',
    color: 'emerald',
  },
  {
    icon: AlertTriangle,
    title: 'Patrones sospechosos',
    description: 'Deteccion de patrones de comportamiento anomalos basados en analisis de grafos',
    color: 'yellow',
  },
  {
    icon: Activity,
    title: 'Visualizacion interactiva',
    description: 'Exploracion visual del grafo de conocimiento con filtros y zoom interactivo',
    color: 'pink',
  },
];

const capabilityColorMap: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
  cyan: { bg: 'bg-cyan-500/5', border: 'border-cyan-500/20', text: 'text-cyan-400', iconBg: 'bg-cyan-500/10' },
  purple: { bg: 'bg-purple-500/5', border: 'border-purple-500/20', text: 'text-purple-400', iconBg: 'bg-purple-500/10' },
  emerald: { bg: 'bg-emerald-500/5', border: 'border-emerald-500/20', text: 'text-emerald-400', iconBg: 'bg-emerald-500/10' },
  yellow: { bg: 'bg-yellow-500/5', border: 'border-yellow-500/20', text: 'text-yellow-400', iconBg: 'bg-yellow-500/10' },
  pink: { bg: 'bg-pink-500/5', border: 'border-pink-500/20', text: 'text-pink-400', iconBg: 'bg-pink-500/10' },
};

const techBadges = [
  { name: 'Neo4j', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' },
  { name: 'NetworkX', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  { name: 'Cytoscape.js', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
];

function KnowledgeGraphViz() {
  const { nodes, edges } = mockKnowledgeGraph;

  // Find center node (persona)
  const centerNode = nodes.find((n) => n.type === 'persona');
  const surroundingNodes = nodes.filter((n) => n.type !== 'persona');

  // Calculate positions for surrounding nodes in a circle
  const centerX = 50; // percentage
  const centerY = 50;
  const radius = 35; // percentage

  const nodePositions = surroundingNodes.map((node, index) => {
    const angle = (2 * Math.PI * index) / surroundingNodes.length - Math.PI / 2;
    return {
      node,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  // Get edges from center
  const centerEdges = edges.filter((e) => e.source === centerNode?.id || e.target === centerNode?.id);
  const otherEdges = edges.filter((e) => e.source !== centerNode?.id && e.target !== centerNode?.id);

  return (
    <div className="relative w-full" style={{ paddingBottom: '100%' }}>
      <div className="absolute inset-0 overflow-hidden rounded-xl border border-[#1E293B] bg-[#0B1120]/80">
        {/* Grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        {/* SVG for edges */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Center edges */}
          {centerEdges.map((edge) => {
            const targetId = edge.source === centerNode?.id ? edge.target : edge.source;
            const targetPos = nodePositions.find((np) => np.node.id === targetId);
            if (!targetPos) return null;

            return (
              <g key={`${edge.source}-${edge.target}`}>
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={targetPos.x}
                  y2={targetPos.y}
                  stroke="rgba(0,212,255,0.2)"
                  strokeWidth="0.3"
                  strokeDasharray="1,1"
                />
                {/* Edge label */}
                <text
                  x={(centerX + targetPos.x) / 2}
                  y={(centerY + targetPos.y) / 2 - 1}
                  fill="rgba(148,163,184,0.6)"
                  fontSize="1.8"
                  textAnchor="middle"
                  fontFamily="var(--font-geist-mono)"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {/* Other edges (non-center) */}
          {otherEdges.map((edge) => {
            const sourcePos = nodePositions.find((np) => np.node.id === edge.source);
            const targetPos = nodePositions.find((np) => np.node.id === edge.target);
            if (!sourcePos || !targetPos) return null;

            return (
              <g key={`${edge.source}-${edge.target}`}>
                <line
                  x1={sourcePos.x}
                  y1={sourcePos.y}
                  x2={targetPos.x}
                  y2={targetPos.y}
                  stroke="rgba(139,92,246,0.2)"
                  strokeWidth="0.3"
                  strokeDasharray="1,1"
                />
                <text
                  x={(sourcePos.x + targetPos.x) / 2}
                  y={(sourcePos.y + targetPos.y) / 2 - 1}
                  fill="rgba(148,163,184,0.5)"
                  fontSize="1.8"
                  textAnchor="middle"
                  fontFamily="var(--font-geist-mono)"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Center node */}
        {centerNode && (() => {
          const config = nodeTypeConfig[centerNode.type];
          return (
            <div
              className="absolute z-10 flex flex-col items-center"
              style={{
                left: `${centerX}%`,
                top: `${centerY}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className={`flex size-16 sm:size-20 items-center justify-center rounded-full border-2 ${config.borderColor} ${config.bg} shadow-lg shadow-cyan-500/10`}
              >
                <Users className={`size-7 sm:size-8 ${config.color}`} />
              </div>
              <div className="mt-1.5 text-center">
                <p className={`text-[10px] sm:text-xs font-semibold ${config.color} whitespace-nowrap`}>
                  {centerNode.label}
                </p>
                <Badge className="mt-0.5 bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-[8px] px-1 py-0">
                  {config.label}
                </Badge>
              </div>
            </div>
          );
        })()}

        {/* Surrounding nodes */}
        {nodePositions.map(({ node, x, y }) => {
          const config = nodeTypeConfig[node.type] || nodeTypeConfig.email;
          const Icon = config.icon;
          return (
            <div
              key={node.id}
              className="absolute z-10 flex flex-col items-center"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className={`flex size-10 sm:size-12 items-center justify-center rounded-full border ${config.borderColor} ${config.bg} transition-transform hover:scale-110`}
              >
                <Icon className={`size-4 sm:size-5 ${config.color}`} />
              </div>
              <div className="mt-1 text-center max-w-[70px] sm:max-w-[90px]">
                <p className={`text-[8px] sm:text-[10px] font-medium ${config.color} truncate`}>
                  {node.value || node.label}
                </p>
                <Badge className={`${config.bg} ${config.color} border ${config.borderColor} text-[7px] px-1 py-0 mt-0.5`}>
                  {config.label}
                </Badge>
              </div>
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-2 left-2 flex flex-wrap gap-1.5">
          {Object.entries(nodeTypeConfig).slice(0, 5).map(([type, config]) => (
            <div key={type} className="flex items-center gap-1">
              <div className={`size-2 rounded-full ${config.bg} border ${config.borderColor}`} />
              <span className="text-[8px] text-gray-500">{config.label}</span>
            </div>
          ))}
        </div>

        {/* Node count */}
        <div className="absolute top-2 right-2">
          <Badge className="bg-[#111827] text-gray-400 border-[#1E293B] text-[9px]">
            <Database className="size-3 mr-1" />
            {nodes.length} nodos / {edges.length} relaciones
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default function RelationshipIntelligence() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-yellow-500/10">
              <Network className="size-5 text-yellow-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-gray-100">Knowledge Graph Engine</CardTitle>
              <CardDescription className="text-gray-400">
                Motor de grafos de conocimiento para analisis de relaciones y entidades
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Knowledge Graph Visualization */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <CardTitle className="text-base text-gray-200 flex items-center gap-2">
            <Network className="size-4 text-cyan-400" />
            Visualizacion del Grafo
          </CardTitle>
          <CardDescription>
            Representacion visual de las relaciones de identidad detectadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <KnowledgeGraphViz />
        </CardContent>
      </Card>

      {/* Capabilities */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <CardTitle className="text-base text-gray-200 flex items-center gap-2">
            <Activity className="size-4 text-emerald-400" />
            Capacidades
          </CardTitle>
          <CardDescription>
            Funcionalidades del motor de grafos de conocimiento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap) => {
              const colors = capabilityColorMap[cap.color];
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className={`rounded-lg border ${colors.border} ${colors.bg} p-4 transition-colors hover:opacity-90`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`flex size-8 items-center justify-center rounded-md ${colors.iconBg}`}>
                      <Icon className={`size-4 ${colors.text}`} />
                    </div>
                    <h4 className={`text-sm font-semibold ${colors.text}`}>{cap.title}</h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{cap.description}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Technologies */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-none">
        <CardHeader>
          <CardTitle className="text-base text-gray-200 flex items-center gap-2">
            <Code2 className="size-4 text-purple-400" />
            Tecnologias
          </CardTitle>
          <CardDescription>Tecnologias utilizadas en el motor de grafos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {techBadges.map((tech) => (
              <Badge key={tech.name} className={`${tech.color} px-4 py-1.5 text-sm font-medium`}>
                {tech.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
