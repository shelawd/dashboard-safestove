"use client";

import { motion } from "framer-motion";
import { History, ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { ActivityEvent, KitchenStatus } from "@/hooks/useDashboardSimulation";

interface ActivityHistoryProps {
  events: ActivityEvent[];
}

const statusConfig: Record<
  KitchenStatus,
  { icon: typeof ShieldCheck; color: string; dot: string }
> = {
  safe:    { icon: ShieldCheck, color: "text-[#1FBF62]", dot: "bg-[#1FBF62]" },
  warning: { icon: ShieldAlert,  color: "text-[#F39D11]", dot: "bg-[#F39D11]" },
  danger:  { icon: ShieldX,      color: "text-[#FF0000]", dot: "bg-[#FF0000]" },
};

export default function ActivityHistory({ events }: ActivityHistoryProps) {
  return (
    <GlassCard className="p-5 h-full">
      <div className="flex items-center gap-2 mb-4">
        <History size={16} className="text-[#9A9E8D]" />
        <p className="text-black font-bold text-sm">Activity History</p>
        <span className="ml-auto text-[#C8C4BE] text-xs">Today</span>
      </div>

      <div className="space-y-0 max-h-64 overflow-y-auto pr-1 custom-scroll">
        {events.map((event, index) => {
          const { icon: StatusIcon, color, dot } = statusConfig[event.status];
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-3 py-2.5 border-b border-[#E2DDD5] last:border-0"
            >
              <div className="relative flex flex-col items-center">
                <div className={`w-2 h-2 rounded-full ${dot}`} />
                {index < events.length - 1 && (
                  <div className="w-px h-full min-h-[20px] bg-[#E2DDD5] absolute top-3" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-black text-xs font-semibold truncate">{event.event}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <StatusIcon size={12} className={color} />
                <span className="text-[#9A9E8D] text-xs font-mono">{event.time}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
