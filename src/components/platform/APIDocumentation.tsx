'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Code2,
  ChevronDown,
  ChevronRight,
  Users,
  CreditCard,
  Database,
  UserCog,
  ShoppingCart,
  Landmark,
  ArrowRight,
} from 'lucide-react';
import { mockAPIEndpoints } from '@/lib/mock-data';
import type { APIEndpoint } from '@/lib/types';

const methodColors: Record<string, { bg: string; text: string; border: string }> = {
  POST: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  GET: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  PUT: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30' },
  DELETE: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
};

const integrations = [
  { name: 'CRM', icon: Users, description: 'Salesforce, HubSpot, Pipedrive' },
  { name: 'Fintechs', icon: CreditCard, description: 'Stripe, PayPal, MercadoPago' },
  { name: 'ERPs', icon: Database, description: 'SAP, Oracle, NetSuite' },
  { name: 'HR Systems', icon: UserCog, description: 'Workday, BambooHR, Rippling' },
  { name: 'Marketplaces', icon: ShoppingCart, description: 'Amazon, MercadoLibre, Shopify' },
  { name: 'Bancos', icon: Landmark, description: 'BBVA, Banorte, Santander' },
];

function EndpointCard({ endpoint }: { endpoint: APIEndpoint }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const colors = methodColors[endpoint.method] || methodColors.POST;

  return (
    <div className="rounded-lg border border-[#1E293B] bg-[#0B1120] overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#111827] transition-colors text-left"
      >
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
        )}
        <Badge
          variant="outline"
          className={`${colors.bg} ${colors.border} ${colors.text} font-mono text-[10px] px-2 py-0.5 min-w-[52px] justify-center`}
        >
          {endpoint.method}
        </Badge>
        <code className="text-sm text-slate-200 font-mono">{endpoint.path}</code>
        <span className="text-sm text-slate-400 ml-auto hidden sm:block">{endpoint.description}</span>
      </button>

      {isExpanded && (
        <div className="border-t border-[#1E293B] px-4 py-4 space-y-4">
          {/* Description (mobile) */}
          <p className="text-sm text-slate-400 sm:hidden">{endpoint.description}</p>

          {endpoint.requestBody && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={`${colors.bg} ${colors.border} ${colors.text} text-[10px]`}>
                  {endpoint.method}
                </Badge>
                <span className="text-xs text-slate-400 font-medium">Request Body</span>
              </div>
              <pre className="rounded-lg bg-[#0B1120] border border-[#1E293B] p-3 text-xs font-mono text-slate-300 overflow-x-auto">
                {endpoint.requestBody}
              </pre>
            </div>
          )}

          {endpoint.responseExample && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 text-[10px]">
                  200
                </Badge>
                <span className="text-xs text-slate-400 font-medium">Response Example</span>
              </div>
              <pre className="rounded-lg bg-[#0B1120] border border-[#1E293B] p-3 text-xs font-mono text-slate-300 overflow-x-auto">
                {endpoint.responseExample}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function APIDocumentation() {
  const [connectingIntegration, setConnectingIntegration] = useState<string | null>(null);

  const handleConnect = (name: string) => {
    setConnectingIntegration(name);
    setTimeout(() => {
      setConnectingIntegration(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
              <Code2 className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <CardTitle className="text-white text-lg">API & Integraciones</CardTitle>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* REST API Section */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-cyan-400" />
            <CardTitle className="text-white text-sm">REST API</CardTitle>
            <Badge variant="outline" className="border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-[10px] ml-2">
              v2.1
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {mockAPIEndpoints.map((endpoint, index) => (
            <EndpointCard key={index} endpoint={endpoint} />
          ))}
        </CardContent>
      </Card>

      {/* Integrations Section */}
      <Card className="border-[#1E293B] bg-[#111827] shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ArrowRight className="h-4 w-4 text-purple-400" />
            <CardTitle className="text-white text-sm">Integraciones</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((integration) => {
              const Icon = integration.icon;
              const isConnecting = connectingIntegration === integration.name;

              return (
                <div
                  key={integration.name}
                  className="flex flex-col items-center gap-3 p-5 rounded-xl border border-[#1E293B] bg-[#0B1120] hover:border-[#334155] transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10">
                    <Icon className="h-6 w-6 text-purple-400" />
                  </div>
                  <div className="text-center">
                    <h4 className="text-sm font-semibold text-white">{integration.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{integration.description}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleConnect(integration.name)}
                    disabled={isConnecting}
                    className="mt-auto bg-[#1E293B] hover:bg-[#334155] text-slate-200 border border-[#334155] text-xs"
                  >
                    {isConnecting ? 'Conectando...' : 'Conectar'}
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
