import { KitchenStatus } from "@/hooks/useDashboardSimulation";
import { motion, AnimatePresence } from "framer-motion";

interface StatusKitchenProps {
  status: KitchenStatus;
  riskFactors?: string[];
}

export default function StatusKitchen({ status, riskFactors = [] }: StatusKitchenProps) {
  const config = {
    safe: {
      title: "Kitchen is Safe",
      desc: "AI monitoring is actively analyzing stove activity, kitchen motion, smoke levels, and temperature in real-time.",
      score: "98%",
      scoreDesc: "Excellent condition. No dangerous activity detected.",
      glow1: "bg-[#1FBF62]/20",
      glow2: "bg-[#D4E0C4]/30",
      dot: "bg-[#1FBF62] shadow-[0_0_20px_rgba(163,177,138,0.6)]",
      progressStroke: "#1FBF62",
      dashOffset: 12, // 98%
    },
    warning: {
      title: "Warning: Needs Attention",
      desc: "Stove has been active for an extended period. Please verify if cooking is still in progress.",
      score: "75%",
      scoreDesc: "Potential risk detected. Review stove status.",
      glow1: "bg-[#F39D11]/20",
      glow2: "bg-[#FAF0E4]/30",
      dot: "bg-[#F39D11] shadow-[0_0_20px_rgba(196,154,116,0.6)]",
      progressStroke: "#F39D11",
      dashOffset: 81, // 75%
    },
    danger: {
      title: "Danger Detected!",
      desc: "Critical anomaly detected in the kitchen. Immediate action is required to ensure safety.",
      score: "12%",
      scoreDesc: "High risk! Execute emergency protocols immediately.",
      glow1: "bg-[#FF0000]/20",
      glow2: "bg-[#FDECEA]/30",
      dot: "bg-[#FF0000] shadow-[0_0_20px_rgba(192,57,43,0.6)]",
      progressStroke: "#FF0000",
      dashOffset: 286, // 12%
    },
  };

  const current = config[status];

  return (
    <section className="relative w-full overflow-hidden rounded-[32px] border border-white/20 bg-white/40 backdrop-blur-2xl px-8 py-7 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-500">
      
      {/* Soft background glow */}
      <div className={`absolute -top-20 right-0 h-60 w-60 rounded-full blur-3xl transition-colors duration-700 ${current.glow1}`} />
      <div className={`absolute bottom-0 left-10 h-40 w-40 rounded-full blur-3xl transition-colors duration-700 ${current.glow2}`} />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        
        {/* LEFT CONTENT */}
        <div className="flex items-start gap-5">
          
          {/* Status Dot */}
          <motion.div 
            layout
            className={`mt-2.5 flex h-4 w-4 shrink-0 rounded-full transition-colors duration-500 ${current.dot}`}
            animate={status === "danger" ? { scale: [1, 1.3, 1] } : {}}
            transition={{ repeat: status === "danger" ? Infinity : 0, duration: 1 }}
          />

          <div>
            {/* Small Label */}
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#9A9E8D]">
              Kitchen Safety Status
            </p>

            {/* Main Status */}
            <AnimatePresence mode="wait">
              <motion.h1 
                key={current.title}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight text-black"
              >
                {current.title}
              </motion.h1>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p 
                key={current.desc}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 max-w-2xl text-[13px] md:text-[15px] leading-relaxed text-[#6B705C] font-medium"
              >
                {current.desc}
              </motion.p>
            </AnimatePresence>

            {/* Risk Factors Mini Tags */}
            <AnimatePresence>
              {riskFactors.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {riskFactors.slice(0, 3).map((factor, idx) => (
                    <div 
                      key={idx} 
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wide border ${
                        status === 'danger' ? 'bg-[#FF0000]/10 text-[#FF0000] border-[#FF0000]/20' : 
                        status === 'warning' ? 'bg-[#F39D11]/20 text-[#8B6914] border-[#F39D11]/40' : 
                        'bg-white/60 text-black border-white/50 shadow-sm'
                      }`}
                    >
                      • {factor}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT SCORE */}
        <div className="flex items-center gap-5 shrink-0">
          
          {/* Circular Progress */}
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg className="absolute inset-0 rotate-[-90deg]" viewBox="0 0 120 120">
              {/* Background */}
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="#E2DDD5"
                strokeWidth="10"
                fill="none"
              />

              {/* Progress */}
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                stroke={current.progressStroke}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={326}
                initial={{ strokeDashoffset: 326 }}
                animate={{ strokeDashoffset: current.dashOffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                fill="none"
              />
            </svg>

            <div className="flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.span 
                  key={current.score}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="text-2xl font-extrabold tracking-tight text-black"
                >
                  {current.score}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Text */}
          <div className="hidden sm:block max-w-[180px]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A9E8D] font-bold">
              Safety Score
            </p>

            <AnimatePresence mode="wait">
              <motion.p 
                key={current.scoreDesc}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-2 text-xs text-[#6B705C] leading-relaxed font-medium"
              >
                {current.scoreDesc}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}