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

const mockApiKeys = [
  {
    id: "1",
    name: "Production API Key",
    key: "sk-gw-****...abcd",
    teamId: "team-alpha",
    enabled: true,
    rateLimitRpm: 1000,
    createdAt: "2025-01-15",
  },
  {
    id: "2",
    name: "Staging API Key",
    key: "sk-gw-****...efgh",
    teamId: "team-alpha",
    enabled: true,
    rateLimitRpm: 500,
    createdAt: "2025-02-01",
  },
  {
    id: "3",
    name: "Development Key",
    key: "sk-gw-****...ijkl",
    teamId: "team-beta",
    enabled: false,
    rateLimitRpm: 100,
    createdAt: "2025-02-20",
  },
  {
    id: "4",
    name: "Analytics Service",
    key: "sk-gw-****...mnop",
    teamId: "team-data",
    enabled: true,
    rateLimitRpm: 200,
    createdAt: "2025-03-01",
  },
];

export default function ApiKeysPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-muted-foreground">
          API 키를 생성하고 관리합니다. 팀별 접근 권한과 Rate Limit을 설정할 수 있습니다.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>API Keys</CardTitle>
          <CardDescription>
            총 {mockApiKeys.length}개의 API 키가 등록되어 있습니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>키</TableHead>
                <TableHead>팀</TableHead>
                <TableHead>Rate Limit</TableHead>
                <TableHead>생성일</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockApiKeys.map((apiKey) => (
                <TableRow key={apiKey.id}>
                  <TableCell className="font-medium">{apiKey.name}</TableCell>
                  <TableCell className="font-mono text-sm">{apiKey.key}</TableCell>
                  <TableCell>{apiKey.teamId}</TableCell>
                  <TableCell>{apiKey.rateLimitRpm} RPM</TableCell>
                  <TableCell>{apiKey.createdAt}</TableCell>
                  <TableCell>
                    <Badge variant={apiKey.enabled ? "default" : "secondary"}>
                      {apiKey.enabled ? "활성" : "비활성"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
