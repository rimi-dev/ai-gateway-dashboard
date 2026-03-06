"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockCostData = [
  { provider: "Anthropic", cost: 85.42, percentage: 56.6 },
  { provider: "OpenAI", cost: 48.30, percentage: 32.0 },
  { provider: "Google", cost: 17.00, percentage: 11.4 },
];

export default function CostsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          프로바이더별 비용을 추적하고 예산을 관리합니다.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {mockCostData.map((item) => (
          <Card key={item.provider}>
            <CardHeader className="pb-2">
              <CardDescription>{item.provider}</CardDescription>
              <CardTitle className="text-2xl">${item.cost.toFixed(2)}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground">{item.percentage}%</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>월별 비용 요약</CardTitle>
          <CardDescription>이번 달 총 비용: $150.72</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            상세 비용 차트와 예산 설정 기능이 추가될 예정입니다.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
