"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockUsageData = [
  { model: "claude-3.5-sonnet", requests: 5820, tokens: 2450000, cost: 52.30 },
  { model: "gpt-4o", requests: 4210, tokens: 1890000, cost: 38.50 },
  { model: "gemini-2.0-flash", requests: 2350, tokens: 980000, cost: 12.40 },
  { model: "claude-3-haiku", requests: 2452, tokens: 1200000, cost: 8.20 },
];

export default function UsagePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          모델별, 팀별 API 사용량을 분석합니다.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {mockUsageData.map((item) => (
          <Card key={item.model}>
            <CardHeader className="pb-2">
              <CardDescription>{item.model}</CardDescription>
              <CardTitle className="text-xl">{item.requests.toLocaleString()} 요청</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>토큰: {(item.tokens / 1000).toFixed(0)}K</p>
                <p>비용: ${item.cost.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>사용량 상세</CardTitle>
          <CardDescription>
            기간별, 팀별 상세 사용량 차트가 추가될 예정입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            총 토큰 사용량: {mockUsageData.reduce((acc, d) => acc + d.tokens, 0).toLocaleString()} tokens
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
