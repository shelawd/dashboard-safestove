"use client";

import { Activity, Flame, Thermometer, BellRing } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { DailyMetrics } from "@/hooks/useDashboardSimulation";

interface DailyReportProps {
  metrics: DailyMetrics;
}

export default function DailyReport({ metrics }: DailyReportProps) {
  const hours = Math.floor(metrics.stoveUsageMins / 60);
  const mins = metrics.stoveUsageMins % 60;
  const usageString = `${hours}h ${mins}m`;

  const stats = [
    {
      label: "Stove Usage",
      value: usageString,
      icon: Flame,
      color: "text-[#F39D11]",
      bg: "bg-[#FAF0E4]",
    },
    {
      label: "High Risk Events",
      value: metrics.highRiskEvents.toString(),
      icon: Activity,
      color: "text-[#FF0000]",
      bg: "bg-[#FDECEA]",
    },
    {
      label: "Average Temp",
      value: `${metrics.avgTemp}°C`,
      icon: Thermometer,
      color: "text-[#6B705C]",
      bg: "bg-[#EEF4E8]",
    },
    {
      label: "Alerts Sent",
      value: metrics.alertsSent.toString(),
      icon: BellRing,
      color: "text-[#F39D11]",
      bg: "bg-[#F5F2ED]",
    },
  ];

  return (
    <GlassCard className="p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 justify-between w-full">
      <div className="shrink-0">
        <p className="text-black font-bold text-xs uppercase tracking-wider">Daily Summary</p>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-3 shrink-0">
            <div className={`p-2 rounded-xl ${stat.bg}`}>
              <stat.icon size={16} className={stat.color} />
            </div>
            <div>
              <p className="text-black text-sm font-extrabold leading-none mb-1">
                {stat.value}
              </p>
              <p className="text-[#9A9E8D] text-[10px] font-bold uppercase tracking-wider leading-none">
                {stat.label}
              </p>
            </div>
            {i !== stats.length - 1 && (
              <div className="hidden sm:block w-[1px] h-8 bg-[#E2DDD5]/60 ml-2 md:ml-3" />
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
