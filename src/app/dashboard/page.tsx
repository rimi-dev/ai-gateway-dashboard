"use client";

import { Activity, DollarSign, Gauge, Zap } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RequestChart } from "@/components/dashboard/request-chart";
import { CostChart } from "@/components/dashboard/cost-chart";
import { ModelStatus } from "@/components/dashboard/model-status";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="총 요청 수"
          value="14,832"
          change={12.5}
          changeLabel="지난주 대비"
          icon={Zap}
        />
        <StatsCard
          title="성공률"
          value="96.8%"
          change={0.3}
          changeLabel="지난주 대비"
          icon={Activity}
        />
        <StatsCard
          title="평균 응답시간"
          value="423ms"
          change={-5.2}
          changeLabel="지난주 대비"
          icon={Gauge}
        />
        <StatsCard
          title="총 비용"
          value="$150.72"
          change={8.1}
          changeLabel="지난주 대비"
          icon={DollarSign}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <RequestChart />
        <CostChart />
      </div>

      {/* Model Status */}
      <ModelStatus />
    </div>
  );
}
