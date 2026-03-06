"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockModels = [
  {
    id: "1",
    modelAlias: "claude-3.5-sonnet",
    provider: "ANTHROPIC",
    modelName: "claude-3-5-sonnet-20241022",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    avgLatencyMs: 450,
    errorRate: 0.002,
    enabled: true,
  },
  {
    id: "2",
    modelAlias: "gpt-4o",
    provider: "OPENAI",
    modelName: "gpt-4o-2024-08-06",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    avgLatencyMs: 380,
    errorRate: 0.005,
    enabled: true,
  },
  {
    id: "3",
    modelAlias: "gemini-2.0-flash",
    provider: "GOOGLE",
    modelName: "gemini-2.0-flash",
    status: "DEGRADED",
    circuitBreakerState: "HALF_OPEN",
    avgLatencyMs: 1200,
    errorRate: 0.08,
    enabled: true,
  },
  {
    id: "4",
    modelAlias: "claude-3-haiku",
    provider: "ANTHROPIC",
    modelName: "claude-3-haiku-20240307",
    status: "HEALTHY",
    circuitBreakerState: "CLOSED",
    avgLatencyMs: 180,
    errorRate: 0.001,
    enabled: false,
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "HEALTHY":
      return <Badge className="bg-green-500 hover:bg-green-600">Healthy</Badge>;
    case "DEGRADED":
      return <Badge className="bg-yellow-500 hover:bg-yellow-600">Degraded</Badge>;
    case "DOWN":
      return <Badge variant="destructive">Down</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function getProviderBadge(provider: string) {
  switch (provider) {
    case "ANTHROPIC":
      return <Badge variant="outline" className="text-amber-600 border-amber-600">Anthropic</Badge>;
    case "OPENAI":
      return <Badge variant="outline" className="text-emerald-600 border-emerald-600">OpenAI</Badge>;
    case "GOOGLE":
      return <Badge variant="outline" className="text-blue-600 border-blue-600">Google</Badge>;
    default:
      return <Badge variant="outline">{provider}</Badge>;
  }
}

export default function ModelsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          등록된 AI 모델의 상태와 성능을 모니터링합니다.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {mockModels.map((model) => (
          <Card key={model.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{model.modelAlias}</CardTitle>
                <div className="flex items-center gap-2">
                  {getProviderBadge(model.provider)}
                  {getStatusBadge(model.status)}
                </div>
              </div>
              <CardDescription>{model.modelName}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">평균 응답시간</p>
                  <p className="font-medium">{model.avgLatencyMs}ms</p>
                </div>
                <div>
                  <p className="text-muted-foreground">에러율</p>
                  <p className="font-medium">{(model.errorRate * 100).toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Circuit Breaker</p>
                  <p className="font-medium">{model.circuitBreakerState}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
