import { MaterialIcon } from "../../components/MaterialIcon";

interface AlertCardProps {
  variant: "error" | "warning" | "info" | "attendance";
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

const config: Record<
  AlertCardProps["variant"],
  { 
    bg: string; 
    border: string;
    iconBg: string; 
    icon: string; 
    shadow: string;
    textColor: string;
    btnPrimary: string;
    emoji: string;
  }
> = {
  error: {
    bg: "bg-rose-100",
    border: "border-rose-300",
    iconBg: "bg-rose-500",
    icon: "sentiment_very_dissatisfied",
    shadow: "shadow-[0_8px_0_0_rgba(244,63,94,0.2)]", // Cień typu "blokowego"
    textColor: "text-rose-900",
    btnPrimary: "bg-rose-500 text-white hover:bg-rose-600",
    emoji: "🎈",
  },
  warning: {
    bg: "bg-amber-100", // Słoneczny żółty
    border: "border-amber-300",
    iconBg: "bg-amber-500",
    icon: "lightbulb",
    shadow: "shadow-[0_8px_0_0_rgba(245,158,11,0.2)]",
    textColor: "text-amber-900",
    btnPrimary: "bg-amber-500 text-white hover:bg-amber-600",
    emoji: "☀️",
  },
  info: {
    bg: "bg-sky-100", // Błękitny
    border: "border-sky-300",
    iconBg: "bg-sky-500",
    icon: "notifications",
    shadow: "shadow-[0_8px_0_0_rgba(14,165,233,0.2)]",
    textColor: "text-sky-900",
    btnPrimary: "bg-sky-500 text-white hover:bg-sky-600",
    emoji: "📣",
  },
  attendance: {
    bg: "bg-emerald-100", // Żywa zieleń
    border: "border-emerald-300",
    iconBg: "bg-emerald-500",
    icon: "child_care",
    shadow: "shadow-[0_8px_0_0_rgba(16,185,129,0.2)]",
    textColor: "text-emerald-900",
    btnPrimary: "bg-emerald-500 text-white hover:bg-emerald-600",
    emoji: "🐸",
  },
};

export function AlertCard({
  variant,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: AlertCardProps) {
  const { bg, border, iconBg, icon, shadow, textColor, btnPrimary, emoji } = config[variant];

  return (
    <div className={`relative overflow-hidden rounded-[2.5rem] border-4 ${border} ${bg} ${shadow} p-6 transition-all duration-200 hover:-translate-y-1 active:translate-y-0.5`}>
      
      {/* Pływające Emoji w tle */}
      <span className="absolute -right-2 -top-2 text-6xl opacity-10 select-none pointer-events-none rotate-12">
        {emoji}
      </span>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        
        {/* Ikona w "bąbelku" */}
        <div className={`flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-[1.8rem] ${iconBg} text-white shadow-inner rotate-3`}>
          <MaterialIcon icon={icon} className="text-[36px]" />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h3 className={`text-2xl font-black tracking-tight ${textColor} mb-2 flex items-center justify-center sm:justify-start gap-2`}>
            {title} <span>{emoji}</span>
          </h3>
          <p className={`text-base font-bold ${textColor} opacity-80 leading-snug mb-6`}>
            {description}
          </p>

          <div className="flex flex-wrap justify-center sm:justify-start gap-4">
            {actionLabel && (
              <button
                onClick={onAction}
                className={`px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all shadow-[0_4px_0_0_rgba(0,0,0,0.1)] active:shadow-none active:translate-y-1 ${btnPrimary}`}
              >
                {actionLabel}
              </button>
            )}
            {secondaryActionLabel && (
              <button
                onClick={onSecondaryAction}
                className="px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-widest bg-white text-gray-400 border-2 border-gray-200 hover:bg-gray-50 transition-all active:translate-y-1"
              >
                {secondaryActionLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}