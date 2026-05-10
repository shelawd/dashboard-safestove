"use client";

import { motion } from "framer-motion";
import { Brain, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { SmartAiInsight } from "@/hooks/useDashboardSimulation";

interface AIAnalysisProps {
  insight: SmartAiInsight;
}

export default function AIAnalysis({ insight }: AIAnalysisProps) {
  const isHighRisk = insight.probability > 75;
  const isMediumRisk = insight.probability > 30 && insight.probability <= 75;
  const isLowRisk = insight.probability <= 30;

  const colorConfig = isHighRisk
    ? { text: "text-[#FF0000]", bg: "bg-[#FDECEA]", border: "border-[#EDBBBB]", bar: "bg-[#FF0000]" }
    : isMediumRisk
    ? { text: "text-[#8B6914]", bg: "bg-[#FAF0E4]", border: "border-[#E8CFA8]", bar: "bg-[#F39D11]" }
    : { text: "text-[#6B705C]", bg: "bg-[#EEF4E8]", border: "border-[#C8D9B4]", bar: "bg-[#1FBF62]" };

  return (
    <GlassCard
      variant={isHighRisk ? "danger" : isMediumRisk ? "warning" : "default"}
      className="p-5 md:p-6"
    >
      <div className="flex flex-col md:flex-row md:items-stretch gap-6">
        
        {/* Left: Header & Dial */}
        <div className="flex flex-col justify-between md:w-48 shrink-0 border-b md:border-b-0 md:border-r border-[#E2DDD5]/50 pb-5 md:pb-0 md:pr-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#EDE9E1] flex items-center justify-center">
              <Brain size={16} className="text-[#6B705C]" />
            </div>
            <div>
              <p className="text-black font-bold text-sm leading-tight">AI Prediction</p>
              <p className="text-[#9A9E8D] text-[10px] uppercase tracking-wider font-bold">Real-time Risk</p>
            </div>
          </div>

          {/* Probability Dial */}
          <div className="relative flex items-center gap-4">
            <div className="relative flex h-14 w-14 items-center justify-center shrink-0">
              <svg className="absolute inset-0 rotate-[-90deg]" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" stroke="#E2DDD5" strokeWidth="8" fill="none" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke={isHighRisk ? "#FF0000" : isMediumRisk ? "#F39D11" : "#1FBF62"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={326}
                  initial={{ strokeDashoffset: 326 }}
                  animate={{ strokeDashoffset: 326 - (326 * insight.probability) / 100 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  fill="none"
                />
              </svg>
              <div className="flex flex-col items-center">
                <span className={`text-base font-extrabold tracking-tight ${colorConfig.text}`}>
                  {insight.probability}%
                </span>
              </div>
            </div>
            <p className="text-[#9A9E8D] text-[11px] font-semibold max-w-[80px] leading-snug">
              Probability Score
            </p>
          </div>
        </div>

        {/* Middle: Factors */}
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-black text-xs font-bold mb-2 flex items-center gap-1 uppercase tracking-wider">
            Identified Factors
          </p>
          <ul className="space-y-1.5">
            {insight.factors.map((factor, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-2 text-[#6B705C] text-xs leading-tight font-medium"
              >
                <ChevronRight size={14} className="shrink-0 mt-[1px] text-[#9A9E8D]" />
                {factor}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right: Recommendation Box */}
        <div className="md:w-64 shrink-0 flex items-center">
          <motion.div
            key={insight.recommendation}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full p-4 rounded-xl border ${colorConfig.bg} ${colorConfig.border} flex flex-col items-start gap-2 h-full justify-center`}
          >
            <div className="flex items-center gap-2 mb-1">
              {isHighRisk ? (
                <AlertCircle size={16} className={`shrink-0 ${colorConfig.text}`} />
              ) : (
                <CheckCircle2 size={16} className={`shrink-0 ${colorConfig.text}`} />
              )}
              <p className={`text-[10px] font-bold uppercase tracking-widest ${colorConfig.text}`}>
                Recommendation
              </p>
            </div>
            <p className={`text-[13px] font-semibold leading-relaxed ${colorConfig.text}`}>
              {insight.recommendation}
            </p>
          </motion.div>
        </div>
      </div>
    </GlassCard>
  );
}
