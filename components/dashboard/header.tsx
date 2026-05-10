"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bell, Settings, Wifi, X } from "lucide-react";

interface HeaderProps {
  activeTab: "dashboard" | "history" | "settings";
  onTabChange: (tab: "dashboard" | "history" | "settings") => void;
  hasAlert: boolean;
}

const tabs = [
  { id: "dashboard" as const, label: "Dashboard" },
  { id: "history" as const, label: "History" },
  { id: "settings" as const, label: "Settings" },
];

export default function Header({ activeTab, onTabChange, hasAlert }: HeaderProps) {
  const now = new Date();
  const greeting = (() => {
    const hour = now.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  })();

  const dateString = now.toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex items-start justify-between mb-8">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-extrabold text-black tracking-tight"
        >
          {greeting}, Shela! 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-[#9A9E8D] text-sm mt-1 font-medium"
        >
          {dateString}
        </motion.p>

        {/* Navigation Tabs */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-1 mt-5 bg-[#EDE9E1]/80 backdrop-blur-sm border border-[#E2DDD5] rounded-2xl p-1.5"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-black"
                  : "text-[#9A9E8D] hover:text-[#6B705C]"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white rounded-xl border border-[#E2DDD5] shadow-sm"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </motion.nav>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-3 mt-1">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-white/80 border border-[#E2DDD5] rounded-xl backdrop-blur-sm shadow-sm">
          <Wifi size={14} className="text-[#1FBF62]" />
          <span className="text-[#9A9E8D] text-xs font-semibold">Connected</span>
        </div>
        <button className="relative p-2.5 bg-white/80 border border-[#E2DDD5] rounded-xl backdrop-blur-sm shadow-sm hover:bg-[#F5F2ED] transition-all">
          <Bell size={18} className="text-[#6B705C]" />
          <AnimatePresence>
            {hasAlert && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF0000] rounded-full"
              />
            )}
          </AnimatePresence>
        </button>
        <button className="p-2.5 bg-white/80 border border-[#E2DDD5] rounded-xl backdrop-blur-sm shadow-sm hover:bg-[#F5F2ED] transition-all">
          <Settings size={18} className="text-[#6B705C]" />
        </button>
      </div>
    </header>
  );
}
