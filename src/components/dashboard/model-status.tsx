"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ModelStatusItem {
  modelAlias: string;
  provider: string;
  status: "HEALTHY" | "DEGRADED" | "DOWN";
  circuitBreakerState: "CLOSED" | "OPEN" | "HALF_OPEN";
  errorRate: number;
  avgLatencyMs: number;
  requestsPerMinute: number;
}

const mockModels: ModelStatusItem[] = [
  {
    modelAlias: "claude-3.5-sonnet",
    provider: "ANTHROPIC",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    errorRate: 0.002,
    avgLatencyMs: 450,
    requestsPerMinute: 120,
  },
  {
    modelAlias: "gpt-4o",
    provider: "OPENAI",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    errorRate: 0.005,
    avgLatencyMs: 380,
    requestsPerMinute: 95,
  },
  {
    modelAlias: "gemini-2.0-flash",
    provider: "GOOGLE",
    status: "DEGRADED",
    circuitBreakerState: "HALF_OPEN",
    errorRate: 0.08,
    avgLatencyMs: 1200,
    requestsPerMinute: 45,
  },
  {
    modelAlias: "claude-3-haiku",
    provider: "ANTHROPIC",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    errorRate: 0.001,
    avgLatencyMs: 180,
    requestsPerMinute: 250,
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "HEALTHY":
      return <Badge variant="default" className="bg-green-500 hover:bg-green-600">Healthy</Badge>;
    case "DEGRADED":
      return <Badge variant="default" className="bg-yellow-500 hover:bg-yellow-600">Degraded</Badge>;
    case "DOWN":
      return <Badge variant="destructive">Down</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getCircuitBadge(state: string) {
  switch (state) {
    case "CLOSED":
      return <Badge variant="outline" className="text-green-600 border-green-600">Closed</Badge>;
    case "OPEN":
      return <Badge variant="outline" className="text-red-600 border-red-600">Open</Badge>;
    case "HALF_OPEN":
      return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Half Open</Badge>;
    default:
      return <Badge variant="outline">{state}</Badge>;
  }
}

export function ModelStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>모델 상태</CardTitle>
        <CardDescription>등록된 모델의 현재 상태 및 Circuit Breaker 정보</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockModels.map((model) => (
            <div
              key={model.modelAlias}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{model.modelAlias}</span>
                  <span className="text-xs text-muted-foreground">{model.provider}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>Latency: {model.avgLatencyMs}ms</span>
                  <span>Error: {(model.errorRate * 100).toFixed(1)}%</span>
                  <span>{model.requestsPerMinute} req/min</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getCircuitBadge(model.circuitBreakerState)}
                {getStatusBadge(model.status)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
