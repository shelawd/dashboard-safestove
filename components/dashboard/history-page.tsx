"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ShieldAlert, ShieldX, Filter, Download } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { ActivityEvent, KitchenStatus } from "@/hooks/useDashboardSimulation";

interface HistoryPageProps {
  events: ActivityEvent[];
}

const ALL_EVENTS: ActivityEvent[] = [
  { id: "h1",  time: "08:05", event: "System Started",          status: "safe" },
  { id: "h2",  time: "08:10", event: "Stove Activated",         status: "safe" },
  { id: "h3",  time: "08:22", event: "Motion Detected",         status: "safe" },
  { id: "h4",  time: "08:35", event: "No Activity Detected",    status: "warning" },
  { id: "h5",  time: "08:42", event: "Smoke Detected",          status: "danger" },
  { id: "h6",  time: "08:45", event: "Stove Deactivated",       status: "safe" },
  { id: "h7",  time: "12:00", event: "Stove Activated",         status: "safe" },
  { id: "h8",  time: "12:18", event: "Motion Detected",         status: "safe" },
  { id: "h9",  time: "12:35", event: "Stove Active Too Long",   status: "warning" },
  { id: "h10", time: "12:38", event: "Motion Detected",         status: "safe" },
  { id: "h11", time: "12:50", event: "Stove Deactivated",       status: "safe" },
  { id: "h12", time: "18:05", event: "Stove Activated",         status: "safe" },
  { id: "h13", time: "18:22", event: "Motion Detected",         status: "safe" },
  { id: "h14", time: "18:35", event: "No Activity Detected",    status: "warning" },
  { id: "h15", time: "18:40", event: "Stove Deactivated",       status: "safe" },
];

const statusIcon = {
  safe:    ShieldCheck,
  warning: ShieldAlert,
  danger:  ShieldX,
};

const statusStyle = {
  safe:    "bg-[#EEF4E8] text-[#6B705C]",
  warning: "bg-[#FAF0E4] text-[#8B6914]",
  danger:  "bg-[#FDECEA] text-[#FF0000]",
};

const statItems = [
  { label: "Total Events", value: ALL_EVENTS.length,                                       color: "text-[#6B705C]",  bg: "bg-[#F5F2ED]" },
  { label: "Safe",         value: ALL_EVENTS.filter((e) => e.status === "safe").length,    color: "text-[#1FBF62]",  bg: "bg-[#EEF4E8]" },
  { label: "Warnings",     value: ALL_EVENTS.filter((e) => e.status === "warning").length, color: "text-[#F39D11]",  bg: "bg-[#FAF0E4]" },
  { label: "Dangers",      value: ALL_EVENTS.filter((e) => e.status === "danger").length,  color: "text-[#FF0000]",  bg: "bg-[#FDECEA]" },
];

export default function HistoryPage({ events }: HistoryPageProps) {
  const combinedEvents = [...events.slice(0, 5), ...ALL_EVENTS.slice(5)].slice(0, 20);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statItems.map((stat) => (
          <GlassCard key={stat.label} className={`p-4 text-center ${stat.bg}/60`}>
            <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
            <p className="text-[#9A9E8D] text-xs mt-1 font-medium">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Table */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-black font-bold text-sm">Full Activity Log</p>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F5F2ED] hover:bg-[#EDE9E1] text-[#6B705C] text-xs rounded-lg border border-[#E2DDD5] transition-all font-semibold">
              <Filter size={12} />
              Filter
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF4E8] hover:bg-[#D4E0C4] text-[#6B705C] text-xs rounded-lg border border-[#C8D9B4] transition-all font-semibold">
              <Download size={12} />
              Export
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="grid grid-cols-3 pb-2 border-b border-[#E2DDD5] mb-1">
          <span className="text-[#9A9E8D] text-xs font-bold uppercase tracking-wide">Time</span>
          <span className="text-[#9A9E8D] text-xs font-bold uppercase tracking-wide">Event</span>
          <span className="text-[#9A9E8D] text-xs font-bold uppercase tracking-wide text-right">Status</span>
        </div>

        <div className="space-y-0 max-h-96 overflow-y-auto custom-scroll">
          {combinedEvents.map((event, i) => {
            const StatusIcon = statusIcon[event.status];
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="grid grid-cols-3 py-2.5 border-b border-[#E2DDD5]/60 last:border-0 items-center"
              >
                <span className="text-[#9A9E8D] text-xs font-mono">{event.time}</span>
                <span className="text-black text-xs font-semibold">{event.event}</span>
                <div className="flex items-center justify-end gap-1.5">
                  <span className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md capitalize ${statusStyle[event.status]}`}>
                    <StatusIcon size={10} />
                    {event.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
