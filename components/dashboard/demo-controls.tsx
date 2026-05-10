"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Flame, PowerOff, X } from "lucide-react";
import { useState } from "react";

interface DemoControlsProps {
  onTriggerFire: () => void;
  onTriggerIdle: () => void;
}

export default function DemoControls({ onTriggerFire, onTriggerIdle }: DemoControlsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-14 left-0 bg-white border border-[#E2DDD5] shadow-xl rounded-2xl p-4 w-64 mb-2"
          >
            <div className="flex items-center justify-between mb-3 border-b border-[#E2DDD5] pb-2">
              <p className="text-black font-bold text-xs uppercase tracking-wider">Dev Controls</p>
              <button onClick={() => setIsOpen(false)} className="text-[#9A9E8D] hover:text-black">
                <X size={14} />
              </button>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => {
                  onTriggerFire();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between bg-[#FDECEA] hover:bg-[#F5C6C6] border border-[#EDBBBB] p-2.5 rounded-xl transition-colors"
              >
                <div className="flex flex-col items-start">
                  <span className="text-[#FF0000] text-xs font-bold">Simulate Danger</span>
                  <span className="text-[#FF0000]/60 text-[9px]">Trigger high temp & smoke</span>
                </div>
                <Flame size={16} className="text-[#FF0000]" />
              </button>
              
              <button
                onClick={() => {
                  onTriggerIdle();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-between bg-[#EEF4E8] hover:bg-[#D4E0C4] border border-[#C8D9B4] p-2.5 rounded-xl transition-colors"
              >
                <div className="flex flex-col items-start">
                  <span className="text-[#6B705C] text-xs font-bold">Reset to Safe</span>
                  <span className="text-[#6B705C]/60 text-[9px]">Turn off stove & cool down</span>
                </div>
                <PowerOff size={16} className="text-[#6B705C]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 bg-black text-white rounded-full shadow-lg border-2 border-white"
      >
        <Wrench size={20} />
      </motion.button>
    </div>
  );
}
