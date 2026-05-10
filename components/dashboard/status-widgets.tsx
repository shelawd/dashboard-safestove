"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Flame,
  Timer,
  Thermometer,
  PersonStanding,
  Wind,
  Droplet,
} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import TemperatureChart from "@/components/dashboard/temperature-chart";
import { KitchenStatus, SmokeLevel, ChartDataPoint } from "@/hooks/useDashboardSimulation";

interface StatusWidgetsProps {
  kitchenStatus: KitchenStatus;
  stoveOn: boolean;
  stoveActiveMinutes: number;
  temperature: number;
  smokeLevel: SmokeLevel;
  smokeValue: number;
  gasValue: number;
  tempHistory: ChartDataPoint[];
  isActionLoading: boolean;
  onToggleStove: () => void;
}

// Kitchen Status Widget
function KitchenStatusWidget({ status }: { status: KitchenStatus }) {
  const config = {
    safe: {
      icon: ShieldCheck,
      label: "Kitchen is Safe",
      sub: "All systems normal",
      color: "text-[#6B705C]",
      iconColor: "text-[#1FBF62]",
      bg: "bg-[#EEF4E8]",
      ring: "ring-[#C8D9B4]",
      badge: "bg-[#EEF4E8] text-[#6B705C]",
    },
    warning: {
      icon: ShieldAlert,
      label: "Warning",
      sub: "Stove Active Too Long",
      color: "text-[#8B6914]",
      iconColor: "text-[#F39D11]",
      bg: "bg-[#FAF0E4]",
      ring: "ring-[#E8CFA8]",
      badge: "bg-[#FAF0E4] text-[#8B6914]",
    },
    danger: {
      icon: ShieldX,
      label: "Danger!",
      sub: "Smoke Detected",
      color: "text-[#FF0000]",
      iconColor: "text-[#FF0000]",
      bg: "bg-[#FDECEA]",
      ring: "ring-[#EDBBBB]",
      badge: "bg-[#FDECEA] text-[#FF0000]",
    },
  };

  const { icon: Icon, label, sub, color, iconColor, bg, ring, badge } = config[status];

  return (
    <GlassCard variant={status} className="p-5">
      <div className="flex items-center gap-4">
        <motion.div
          key={status}
          animate={status === "danger" ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={{ repeat: status === "danger" ? Infinity : 0, duration: 1 }}
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ring-1 ${ring}`}
        >
          <Icon size={24} className={iconColor} />
        </motion.div>
        <div>
          <AnimatePresence mode="wait">
            <motion.p
              key={label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className={`text-base font-bold ${color}`}
            >
              {label}
            </motion.p>
          </AnimatePresence>
          <p className="text-[#9A9E8D] text-xs font-medium mt-0.5">{sub}</p>
        </div>
        <div className="ml-auto">
          <div className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide ${badge}`}>
            {status}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// Stove Status Widget
function StoveWidget({
  stoveOn,
  stoveActiveMinutes,
  isActionLoading,
  onToggle,
}: {
  stoveOn: boolean;
  stoveActiveMinutes: number;
  isActionLoading: boolean;
  onToggle: () => void;
}) {
  const isWarning = stoveOn && stoveActiveMinutes > 15;
  return (
    <GlassCard variant={isWarning ? "warning" : "default"} className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${
              stoveOn ? "bg-[#FAF0E4] ring-1 ring-[#E8CFA8]" : "bg-[#F5F2ED]"
            }`}
          >
            <Flame size={22} className={stoveOn ? "text-[#F39D11]" : "text-[#C8C4BE]"} />
          </div>
          <div>
            <p className="text-black font-bold text-sm">Stove Status</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={`${stoveOn}-${stoveActiveMinutes}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#9A9E8D] text-xs mt-0.5"
              >
                {stoveOn ? `${stoveActiveMinutes} min active` : "Inactive"}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {stoveOn && (
            <div className="text-right hidden sm:block">
              <div className="flex items-center gap-1 text-[#F39D11]">
                <Timer size={12} />
                <span className="text-xs font-mono font-bold">
                  {String(Math.floor(stoveActiveMinutes / 60)).padStart(2, "0")}:
                  {String(stoveActiveMinutes % 60).padStart(2, "0")}
                </span>
              </div>
            </div>
          )}
          {/* Toggle Switch */}
          <button
            onClick={onToggle}
            disabled={isActionLoading}
            className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
              isActionLoading ? "opacity-50 cursor-not-allowed" : ""
            } ${stoveOn ? "bg-[#F39D11]" : "bg-[#E2DDD5]"}`}
          >
            <motion.div
              animate={{ x: stoveOn ? 24 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm flex items-center justify-center"
            >
              {isActionLoading && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-3 h-3 border-[1.5px] border-[#F39D11] border-t-transparent rounded-full"
                />
              )}
            </motion.div>
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

// Temperature Widget
function TemperatureWidget({ temperature, tempHistory }: { temperature: number, tempHistory: ChartDataPoint[] }) {
  const isHigh = temperature > 85;
  const isVeryHigh = temperature > 95;

  const colors = isVeryHigh
    ? { text: "text-[#FF0000]", bar: "bg-[#FF0000]", badge: "bg-[#FDECEA] text-[#FF0000]", icon: "text-[#FF0000]", hex: "#FF0000" }
    : isHigh
    ? { text: "text-[#8B6914]", bar: "bg-[#F39D11]", badge: "bg-[#FAF0E4] text-[#8B6914]", icon: "text-[#F39D11]", hex: "#F39D11" }
    : { text: "text-[#6B705C]", bar: "bg-[#1FBF62]", badge: "bg-[#EEF4E8] text-[#6B705C]", icon: "text-[#1FBF62]", hex: "#1FBF62" };

  return (
    <GlassCard variant={isVeryHigh ? "danger" : isHigh ? "warning" : "default"} className="p-5 flex flex-col justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isVeryHigh ? "bg-[#FDECEA]" : isHigh ? "bg-[#FAF0E4]" : "bg-[#EEF4E8]"}`}>
          <Thermometer size={20} className={colors.icon} />
        </div>
        <div>
          <p className="text-[#9A9E8D] text-xs font-medium">Temperature</p>
          <motion.p key={temperature.toFixed(1)} initial={{ scale: 1.05 }} animate={{ scale: 1 }}
            className={`font-bold text-lg leading-none ${colors.text}`}>
            {temperature.toFixed(1)}°C
          </motion.p>
        </div>
        <div className="ml-auto">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${colors.badge}`}>
            {isVeryHigh ? "Critical" : isHigh ? "High" : "Normal"}
          </span>
        </div>
      </div>
      
      <TemperatureChart data={tempHistory} color={colors.hex} />
    </GlassCard>
  );
}



// Smoke Detection Widget
function SmokeWidget({ smokeLevel, smokeValue }: { smokeLevel: SmokeLevel; smokeValue: number }) {
  const config = {
    normal: { color: "text-[#6B705C]", iconColor: "text-[#1FBF62]", bar: "bg-[#1FBF62]", bg: "bg-[#EEF4E8]" },
    medium: { color: "text-[#8B6914]", iconColor: "text-[#F39D11]", bar: "bg-[#F39D11]", bg: "bg-[#FAF0E4]" },
    high:   { color: "text-[#FF0000]", iconColor: "text-[#FF0000]", bar: "bg-[#FF0000]", bg: "bg-[#FDECEA]" },
  };
  const { color, iconColor, bar, bg } = config[smokeLevel];

  return (
    <GlassCard
      variant={smokeLevel === "high" ? "danger" : smokeLevel === "medium" ? "warning" : "safe"}
      className="p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg}`}>
          <Wind size={20} className={iconColor} />
        </div>
        <div>
          <p className="text-[#9A9E8D] text-xs font-medium">Smoke Detection</p>
          <p className={`text-sm font-bold ${color}`}>
            {smokeLevel.charAt(0).toUpperCase() + smokeLevel.slice(1)}
          </p>
        </div>
        <div className="ml-auto text-right">
          <span className={`text-lg font-bold font-mono ${color}`}>{smokeValue.toFixed(1)}</span>
          <span className="text-[#9A9E8D] text-xs"> ppm</span>
        </div>
      </div>
      <div className="h-1.5 bg-[#E2DDD5] rounded-full overflow-hidden">
        <motion.div
          animate={{ width: `${smokeValue}%` }}
          transition={{ duration: 0.5 }}
          className={`h-full rounded-full ${bar}`}
        />
      </div>
    </GlassCard>
  );
}

// Gas Leakage Widget
function GasWidget({ gasValue }: { gasValue: number }) {
  const isCritical = gasValue > 100;
  const isWarning = gasValue > 20;
  
  const statusStr = isCritical ? "Critical Leak" : isWarning ? "Leak Detected" : "Normal";
  
  const colors = isCritical
    ? { text: "text-[#FF0000]", bar: "bg-[#FF0000]", badge: "bg-[#FDECEA] text-[#FF0000]", icon: "text-[#FF0000]", bg: "bg-[#FDECEA]" }
    : isWarning
    ? { text: "text-[#8B6914]", bar: "bg-[#F39D11]", badge: "bg-[#FAF0E4] text-[#8B6914]", icon: "text-[#F39D11]", bg: "bg-[#FAF0E4]" }
    : { text: "text-[#6B705C]", bar: "bg-[#1FBF62]", badge: "bg-[#EEF4E8] text-[#6B705C]", icon: "text-[#1FBF62]", bg: "bg-[#EEF4E8]" };

  const percentage = Math.min(100, (gasValue / 300) * 100);

  return (
    <GlassCard variant={isCritical ? "danger" : isWarning ? "warning" : "default"} className="p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.bg}`}>
          <Droplet size={20} className={colors.icon} />
        </div>
        <div>
          <p className="text-[#9A9E8D] text-xs font-medium">Gas Leakage</p>
          <p className={`text-sm font-bold ${colors.text}`}>
            {statusStr}
          </p>
        </div>
        <div className="ml-auto text-right">
          <span className={`text-lg font-bold font-mono ${colors.text}`}>{gasValue.toFixed(1)}</span>
          <span className="text-[#9A9E8D] text-xs"> ppm</span>
        </div>
      </div>
      <div className="h-1.5 bg-[#E2DDD5] rounded-full overflow-hidden">
        <motion.div
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5 }}
          className={`h-full rounded-full ${colors.bar}`}
        />
      </div>
    </GlassCard>
  );
}

export default function StatusWidgets({
  stoveOn,
  stoveActiveMinutes,
  temperature,
  smokeLevel,
  smokeValue,
  gasValue,
  tempHistory,
  isActionLoading,
  onToggleStove,
}: StatusWidgetsProps) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <StoveWidget stoveOn={stoveOn} stoveActiveMinutes={stoveActiveMinutes} onToggle={onToggleStove} isActionLoading={isActionLoading} />
      <TemperatureWidget temperature={temperature} tempHistory={tempHistory} />
      <div className="grid grid-cols-2 gap-4">
        <SmokeWidget smokeLevel={smokeLevel} smokeValue={smokeValue} />
        <GasWidget gasValue={gasValue} />
      </div>
    </div>
  );
}
