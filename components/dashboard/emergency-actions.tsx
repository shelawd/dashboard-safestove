"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PhoneCall, Volume2, Power, AlertCircle, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { useState } from "react";

interface EmergencyActionsProps {
  isActionLoading?: boolean;
  onTriggerAction?: (id: string) => void;
}

const actions = [
  {
    id: "notify",
    icon: PhoneCall,
    label: "Notify Family",
    sub: "Send alert message",
    color: "text-black",
    bg: "bg-[#F7F0F0]",
    ring: "ring-[#C8D9B4]",
    activeBg: "bg-[#D4E0C4]",
  },
  {
    id: "alarm",
    icon: Volume2,
    label: "Trigger Alarm",
    sub: "Sound kitchen alarm",
    color: "text-black",
    bg: "bg-[#F7F0F0]",
    ring: "ring-[#E8CFA8]",
    activeBg: "bg-[#F0DFC0]",
  },
  {
    id: "shutdown",
    icon: Power,
    label: "Emergency Off",
    sub: "Shutdown stove power",
    color: "text-black",
    bg: "bg-[#F7F0F0]",
    ring: "ring-[#EDBBBB]",
    activeBg: "bg-[#F5C6C6]",
  },
];

export default function EmergencyActions({ isActionLoading, onTriggerAction }: EmergencyActionsProps) {
  const [successNotify, setSuccessNotify] = useState(false);

  const handleTrigger = async (id: string) => {
    if (onTriggerAction) {
      await onTriggerAction(id);
      if (id === "notify") {
        setSuccessNotify(true);
        setTimeout(() => setSuccessNotify(false), 5000); // Clear after 5 seconds
      }
    }
  };

  return (
    <GlassCard className="p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-2 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-[#FDECEA] flex items-center justify-center shrink-0">
          <AlertCircle size={16} className="text-[#FF0000]" />
        </div>
        <div>
          <p className="text-black font-bold text-sm">Emergency Actions</p>
          <p className="text-[#9A9E8D] text-[10px] uppercase tracking-wider font-bold">Manual Overrides</p>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3 w-full md:w-auto">
        {actions.map(({ id, icon: Icon, label, sub, color, bg, ring, activeBg }) => {
          const isNotifySuccess = id === "notify" && successNotify;
          
          if (isNotifySuccess) {
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border ${activeBg} ring-1 ${ring} border-transparent shrink-0`}
              >
                <CheckCircle2 size={16} className={color} />
                <div className="flex flex-col">
                  <p className={`text-[11px] font-bold leading-none ${color}`}>Alert sent to:</p>
                  <p className={`text-[10px] mt-1 ${color} font-semibold opacity-80 leading-none`}>Daughter, Group</p>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.button
              key={id}
              disabled={isActionLoading}
              onClick={() => handleTrigger(id)}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border transition-all duration-200 ${bg} ring-1 ${ring} border-transparent hover:ring-2 shrink-0 ${isActionLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isActionLoading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className={`w-4 h-4 border-[1.5px] ${color.replace('text-', 'border-')} border-t-transparent rounded-full`} />
              ) : (
                <Icon size={16} className={color} />
              )}
              <p className={`text-[12px] font-bold whitespace-nowrap ${color}`}>{label}</p>
            </motion.button>
          );
        })}
      </div>
    </GlassCard>
  );
}
