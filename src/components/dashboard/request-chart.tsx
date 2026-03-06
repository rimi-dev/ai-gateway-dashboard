"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockData = [
  { date: "02/28", requests: 1200, success: 1150 },
  { date: "03/01", requests: 1800, success: 1720 },
  { date: "03/02", requests: 2200, success: 2100 },
  { date: "03/03", requests: 1900, success: 1830 },
  { date: "03/04", requests: 2500, success: 2400 },
  { date: "03/05", requests: 2800, success: 2700 },
  { date: "03/06", requests: 2400, success: 2320 },
];

export function RequestChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>요청 추이</CardTitle>
        <CardDescription>최근 7일간 API 요청 수</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="requests"
                stroke="hsl(var(--chart-1))"
                fill="url(#colorRequests)"
                name="전체 요청"
              />
              <Area
                type="monotone"
                dataKey="success"
                stroke="hsl(var(--chart-2))"
                fill="url(#colorSuccess)"
                name="성공"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
