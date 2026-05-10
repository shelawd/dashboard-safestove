import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "danger" | "warning" | "safe";
  onClick?: () => void;
}

const variantStyles = {
  default: "border-white/20 bg-white/40",
  safe:    "border-white/20 bg-[#EEF4E8]/50",
  warning: "border-white/20 bg-[#FAF0E4]/50",
  danger:  "border-white/20 bg-[#FDECEA]/50",
};

export default function GlassCard({
  children,
  className,
  variant = "default",
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative rounded-2xl border backdrop-blur-2xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.04)]",
        variantStyles[variant],
        onClick &&
          "cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:shadow-[0_4px_20px_rgba(107,112,92,0.12)]",
        className
      )}
    >
      {children}
    </div>
  );
}
