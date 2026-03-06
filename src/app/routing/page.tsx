"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockRules = [
  {
    id: "1",
    name: "Budget Mode Routing",
    description: "예산 모드 요청을 저비용 모델로 라우팅",
    priority: 1,
    targetModel: "claude-3-haiku",
    condition: "budgetMode = true",
    enabled: true,
  },
  {
    id: "2",
    name: "Quality Mode Routing",
    description: "품질 모드 요청을 고성능 모델로 라우팅",
    priority: 2,
    targetModel: "claude-3.5-sonnet",
    condition: "qualityMode = true",
    enabled: true,
  },
  {
    id: "3",
    name: "Long Context Routing",
    description: "긴 컨텍스트 요청을 대용량 모델로 라우팅",
    priority: 3,
    targetModel: "gpt-4o",
    condition: "inputTokens > 50000",
    enabled: true,
  },
  {
    id: "4",
    name: "Team Beta Routing",
    description: "Team Beta 전용 모델 라우팅",
    priority: 4,
    targetModel: "gemini-2.0-flash",
    condition: "teamId = team-beta",
    enabled: false,
  },
];

export default function RoutingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          요청 조건에 따른 모델 라우팅 규칙을 설정합니다. 우선순위가 높은 규칙이 먼저 적용됩니다.
        </p>
      </div>
      <div className="space-y-4">
        {mockRules.map((rule) => (
          <Card key={rule.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                    {rule.priority}
                  </span>
                  <div>
                    <CardTitle className="text-base">{rule.name}</CardTitle>
                    <CardDescription>{rule.description}</CardDescription>
                  </div>
                </div>
                <Badge variant={rule.enabled ? "default" : "secondary"}>
                  {rule.enabled ? "활성" : "비활성"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">조건: </span>
                  <code className="rounded bg-muted px-2 py-0.5">{rule.condition}</code>
                </div>
                <div>
                  <span className="text-muted-foreground">대상 모델: </span>
                  <Badge variant="outline">{rule.targetModel}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
