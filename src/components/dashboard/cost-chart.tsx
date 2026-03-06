"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockData = [
  { date: "02/28", anthropic: 12.5, openai: 8.3, google: 3.2 },
  { date: "03/01", anthropic: 18.2, openai: 12.1, google: 4.5 },
  { date: "03/02", anthropic: 22.8, openai: 15.4, google: 5.8 },
  { date: "03/03", anthropic: 19.1, openai: 11.7, google: 4.1 },
  { date: "03/04", anthropic: 25.3, openai: 17.2, google: 6.4 },
  { date: "03/05", anthropic: 28.7, openai: 19.8, google: 7.2 },
  { date: "03/06", anthropic: 24.1, openai: 16.5, google: 5.9 },
];

export function CostChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>비용 추이</CardTitle>
        <CardDescription>최근 7일간 프로바이더별 비용 (USD)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis className="text-xs" tickFormatter={(v) => `$${v}`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`$${value.toFixed(2)}`, undefined]}
              />
              <Bar dataKey="anthropic" name="Anthropic" fill="#D97706" radius={[2, 2, 0, 0]} />
              <Bar dataKey="openai" name="OpenAI" fill="#10B981" radius={[2, 2, 0, 0]} />
              <Bar dataKey="google" name="Google" fill="#3B82F6" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
