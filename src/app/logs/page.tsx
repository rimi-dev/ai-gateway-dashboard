"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const mockLogs = [
  {
    id: "1",
    requestId: "req-abc123",
    model: "claude-3.5-sonnet",
    status: "SUCCESS",
    inputTokens: 1250,
    outputTokens: 580,
    latencyMs: 420,
    costUsd: 0.0234,
    createdAt: "2026-03-06 14:32:15",
  },
  {
    id: "2",
    requestId: "req-def456",
    model: "gpt-4o",
    status: "SUCCESS",
    inputTokens: 890,
    outputTokens: 320,
    latencyMs: 380,
    costUsd: 0.0156,
    createdAt: "2026-03-06 14:31:42",
  },
  {
    id: "3",
    requestId: "req-ghi789",
    model: "gemini-2.0-flash",
    status: "FALLBACK",
    inputTokens: 2100,
    outputTokens: 0,
    latencyMs: 5200,
    costUsd: 0.0,
    createdAt: "2026-03-06 14:30:58",
  },
  {
    id: "4",
    requestId: "req-jkl012",
    model: "claude-3-haiku",
    status: "CACHED",
    inputTokens: 450,
    outputTokens: 210,
    latencyMs: 12,
    costUsd: 0.0,
    createdAt: "2026-03-06 14:30:20",
  },
  {
    id: "5",
    requestId: "req-mno345",
    model: "gpt-4o",
    status: "RATE_LIMITED",
    inputTokens: 0,
    outputTokens: 0,
    latencyMs: 2,
    costUsd: 0.0,
    createdAt: "2026-03-06 14:29:55",
  },
  {
    id: "6",
    requestId: "req-pqr678",
    model: "claude-3.5-sonnet",
    status: "FAILED",
    inputTokens: 3200,
    outputTokens: 0,
    latencyMs: 30000,
    costUsd: 0.0,
    createdAt: "2026-03-06 14:28:30",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "SUCCESS":
      return <Badge className="bg-green-500 hover:bg-green-600">Success</Badge>;
    case "CACHED":
      return <Badge className="bg-blue-500 hover:bg-blue-600">Cached</Badge>;
    case "FALLBACK":
      return <Badge className="bg-yellow-500 hover:bg-yellow-600">Fallback</Badge>;
    case "FAILED":
      return <Badge variant="destructive">Failed</Badge>;
    case "RATE_LIMITED":
      return <Badge className="bg-orange-500 hover:bg-orange-600">Rate Limited</Badge>;
    case "TIMEOUT":
      return <Badge className="bg-red-400 hover:bg-red-500">Timeout</Badge>;
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export default function LogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          API 요청 로그를 실시간으로 확인하고 상세 내역을 분석합니다.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>최근 요청 로그</CardTitle>
          <CardDescription>
            필터링 및 검색 기능이 추가될 예정입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request ID</TableHead>
                <TableHead>모델</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="text-right">Input</TableHead>
                <TableHead className="text-right">Output</TableHead>
                <TableHead className="text-right">Latency</TableHead>
                <TableHead className="text-right">비용</TableHead>
                <TableHead>시간</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs">{log.requestId}</TableCell>
                  <TableCell>{log.model}</TableCell>
                  <TableCell>{getStatusBadge(log.status)}</TableCell>
                  <TableCell className="text-right">{log.inputTokens.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{log.outputTokens.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    {log.latencyMs >= 1000
                      ? `${(log.latencyMs / 1000).toFixed(1)}s`
                      : `${log.latencyMs}ms`}
                  </TableCell>
                  <TableCell className="text-right">
                    {log.costUsd > 0 ? `$${log.costUsd.toFixed(4)}` : "-"}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{log.createdAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
