"use client";

import { motion } from "framer-motion";
import { Bell, Shield, Clock, ChevronRight, Smartphone } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { useState } from "react";

interface ToggleProps {
  value: boolean;
  onToggle: () => void;
}

function Toggle({ value, onToggle }: ToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
        value ? "bg-[#1FBF62]" : "bg-[#E2DDD5]"
      }`}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
      />
    </button>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    alertNotifications: true,
    smokeAlerts: true,
    motionAlerts: false,
    autoShutdown: true,
    familyNotify: false,
    warningThreshold: 15,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((s) => ({ ...s, [key]: !s[key as keyof typeof settings] }));
  };

  const settingSections = [
    {
      title: "Alert Settings",
      icon: Bell,
      color: "text-[#F39D11]",
      items: [
        { key: "alertNotifications", label: "Push Notifications", sub: "Receive alerts on your device" },
        { key: "smokeAlerts",        label: "Smoke Alerts",       sub: "Alert when smoke is detected" },
        { key: "motionAlerts",       label: "Motion Alerts",      sub: "Alert on motion detection" },
      ],
    },
    {
      title: "Safety Settings",
      icon: Shield,
      color: "text-[#1FBF62]",
      items: [
        { key: "autoShutdown", label: "Auto Shutdown",   sub: "Automatically disable stove on danger" },
        { key: "familyNotify", label: "Notify Family",   sub: "Send WhatsApp message to family" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 max-w-2xl"
    >
      {/* Profile Card */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1FBF62] to-[#6B705C] flex items-center justify-center text-white text-xl font-extrabold">
            S
          </div>
          <div>
            <p className="text-black font-extrabold">Shela</p>
            <p className="text-[#9A9E8D] text-sm">Kitchen Owner</p>
          </div>
          <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF4E8] hover:bg-[#D4E0C4] text-[#6B705C] text-xs rounded-lg border border-[#C8D9B4] transition-all font-semibold">
            Edit Profile
            <ChevronRight size={12} />
          </button>
        </div>
      </GlassCard>

      {/* Settings Sections */}
      {settingSections.map((section) => (
        <GlassCard key={section.title} className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <section.icon size={15} className={section.color} />
            <p className="text-black font-bold text-sm">{section.title}</p>
          </div>
          <div className="space-y-0">
            {section.items.map((item, i) => (
              <div
                key={item.key}
                className={`flex items-center justify-between py-3.5 ${
                  i < section.items.length - 1 ? "border-b border-[#E2DDD5]" : ""
                }`}
              >
                <div>
                  <p className="text-black text-sm font-semibold">{item.label}</p>
                  <p className="text-[#9A9E8D] text-xs mt-0.5">{item.sub}</p>
                </div>
                <Toggle
                  value={settings[item.key as keyof typeof settings] as boolean}
                  onToggle={() => toggle(item.key as keyof typeof settings)}
                />
              </div>
            ))}
          </div>
        </GlassCard>
      ))}

      {/* Warning Threshold */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={15} className="text-[#6B705C]" />
          <p className="text-black font-bold text-sm">Warning Threshold</p>
        </div>
        <div>
          <p className="text-[#9A9E8D] text-xs mb-3">
            Alert when stove is active without motion for:{" "}
            <span className="text-black font-bold">{settings.warningThreshold} minutes</span>
          </p>
          <input
            type="range"
            min={5}
            max={30}
            step={5}
            value={settings.warningThreshold}
            onChange={(e) =>
              setSettings((s) => ({ ...s, warningThreshold: Number(e.target.value) }))
            }
            className="w-full"
          />
          <div className="flex justify-between text-[#9A9E8D] text-xs mt-1">
            <span>5 min</span>
            <span>30 min</span>
          </div>
        </div>
      </GlassCard>

      {/* App Info */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <Smartphone size={15} className="text-[#9A9E8D]" />
          <p className="text-black font-bold text-sm">About SafeStove</p>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#9A9E8D]">Version</span>
            <span className="text-[#6B705C] font-semibold">1.0.0 MVP</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9A9E8D]">Device</span>
            <span className="text-[#6B705C] font-semibold">SafeStove Hub v1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9A9E8D]">Status</span>
            <span className="text-[#1FBF62] font-bold">Connected</span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
