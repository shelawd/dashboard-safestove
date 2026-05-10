"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";

interface AlertToastProps {
  visible: boolean;
  message: string;
  onDismiss: () => void;
}

export default function AlertToast({ visible, message, onDismiss }: AlertToastProps) {
  const isDanger = message.includes("Danger") || message.includes("🚨");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -80, scale: 0.9 }}
          transition={{ type: "spring", bounce: 0.3 }}
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4"
        >
          <div
            className={`flex items-start gap-3 p-4 rounded-2xl border shadow-lg backdrop-blur-sm ${
              isDanger
                ? "bg-[#FDECEA] border-[#EDBBBB] text-[#FF0000]"
                : "bg-[#FAF0E4] border-[#E8CFA8] text-[#8B6914]"
            }`}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ repeat: 3, duration: 0.4 }}
            >
              <AlertTriangle
                size={20}
                className={isDanger ? "text-[#FF0000]" : "text-[#F39D11]"}
              />
            </motion.div>
            <p className="flex-1 text-sm font-semibold leading-snug">{message}</p>
            <button
              onClick={onDismiss}
              className="shrink-0 opacity-60 hover:opacity-100 transition-opacity"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
