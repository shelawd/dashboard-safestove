"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Radio, Activity, Signal, Zap } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

interface CameraFeedProps {
  overlays: string[];
  kitchenStatus: "safe" | "warning" | "danger";
  motionDetected: boolean;
  stoveOn: boolean;
}

const overlayColors: Record<string, string> = {
  "Stove ON":       "bg-[#F39D11] text-black",
  "Human Detected": "bg-[#1FBF62] text-white",
  "Smoke: NORMAL":  "bg-white/70 text-[#6B705C]",
  "Smoke: MEDIUM":  "bg-[#F39D11]/90 text-black",
  "Smoke: HIGH":    "bg-[#FF0000]/85 text-white",
};

const borderColors = {
  safe:    "border-[#C8D9B4]",
  warning: "border-[#F39D11]",
  danger:  "border-[#FF0000]/60",
};

export default function CameraFeed({ overlays, kitchenStatus, motionDetected, stoveOn }: CameraFeedProps) {
  const [latency, setLatency] = useState(120);

  // Fluctuating latency simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(110 + Math.floor(Math.random() * 30));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative rounded-2xl overflow-hidden border-2 ${borderColors[kitchenStatus]} shadow-[0_4px_24px_rgba(107,112,92,0.12)] transition-all duration-700`}
    >
      {/* Danger Pulse Glow */}
      {kitchenStatus === "danger" && (
        <motion.div
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute inset-0 border-2 border-[#FF0000]/50 rounded-2xl z-20 pointer-events-none"
        />
      )}

      {/* Camera Image */}
      <div className="relative w-full aspect-video bg-[#EDE9E1]">
        <Image
          src="/kitchen-bg.png"
          alt="Kitchen CCTV Feed"
          fill
          className="object-cover"
          priority
        />
        {/* Soft overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A2D24]/50 via-transparent to-[#2A2D24]/15" />

        {/* --- AI Bounding Boxes --- */}
        <AnimatePresence>
          {stoveOn && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute border-[1.5px] border-[#F39D11] bg-[#F39D11]/10 z-10"
              style={{ left: "38%", top: "50%", width: "24%", height: "35%", borderRadius: "8px" }}
            >
              <div className="absolute -top-5 left-0 bg-[#F39D11] text-black text-[9px] font-bold px-1.5 py-0.5 rounded-t-md">
                STOVE_ZONE [99%]
              </div>
            </motion.div>
          )}
          {motionDetected && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="absolute border-[1.5px] border-[#1FBF62] bg-[#1FBF62]/10 z-10"
              style={{ left: "65%", top: "35%", width: "15%", height: "55%", borderRadius: "8px" }}
            >
              <div className="absolute -top-5 left-0 bg-[#1FBF62] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-t-md">
                PERSON [98%]
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#1FBF62] rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- AI Status Text Overlay --- */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none opacity-40">
          {motionDetected ? (
            <div className="text-center">
              <Zap size={24} className="text-[#1FBF62] mx-auto mb-1 animate-pulse" />
              <p className="text-white text-xs font-mono font-bold tracking-[0.3em] uppercase drop-shadow-md bg-black/40 px-3 py-1 rounded-full">
                [ AI: HUMAN DETECTED ]
              </p>
            </div>
          ) : (
            <p className="text-white/60 text-[10px] font-mono tracking-[0.2em] uppercase bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
              [ AI: NO HUMAN PRESENCE ]
            </p>
          )}
        </div>

        {/* Scanning Line Animation */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#1FBF62]/40 to-transparent z-10 pointer-events-none"
        />
      </div>

      {/* Top Bar with Advanced Metadata */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-4 z-20 pointer-events-none">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="flex items-center gap-1.5 bg-[#FF0000] text-white text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-md shadow-sm"
            >
              <Radio size={10} />
              REC • LIVE
            </motion.div>
            <div className="bg-black/40 backdrop-blur-sm text-white/90 text-[10px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1.5 border border-white/10">
              <Signal size={10} className="text-[#1FBF62]" />
              CAM 01 — KITCHEN
            </div>
          </div>
          
          {/* Latency & Analytics */}
          <div className="flex items-center gap-2">
            <div className="bg-black/30 backdrop-blur-sm text-white/70 text-[9px] font-mono px-1.5 py-0.5 rounded flex items-center gap-1 border border-white/5">
              <Activity size={10} className={latency > 130 ? "text-[#F39D11]" : "text-[#1FBF62]"} />
              LATENCY: {latency}ms
            </div>
            <div className="bg-black/30 backdrop-blur-sm text-white/70 text-[9px] font-mono px-1.5 py-0.5 rounded border border-white/5">
              FPS: 24.1
            </div>
          </div>
        </div>
        <button className="p-1.5 bg-black/40 backdrop-blur-sm rounded-lg hover:bg-black/60 transition-all border border-white/10 pointer-events-auto">
          <Maximize2 size={14} className="text-white/80" />
        </button>
      </div>

      {/* AI Overlay Badges */}
      <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
        {overlays.map((label) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`text-xs font-bold px-2.5 py-1 rounded-lg backdrop-blur-sm ${
              overlayColors[label] ?? "bg-white/70 text-[#6B705C]"
            }`}
          >
            {label}
          </motion.div>
        ))}
      </div>

      {/* Timestamp */}
      <div className="absolute bottom-4 right-4 text-white/60 text-xs font-mono">
        {new Date().toLocaleTimeString("id-ID")}
      </div>
    </motion.div>
  );
}
