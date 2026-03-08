import { MaterialIcon } from "@/components/material-icon";

interface AlertCardProps {
  variant: "error" | "warning" | "info";
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

const config: Record<
  AlertCardProps["variant"],
  { border: string; icon: string; iconColor: string; bg: string; titleColor: string; descColor: string; actionColor: string }
> = {
  error: {
    border: "border-red-500",
    icon: "error",
    iconColor: "text-red-500",
    bg: "bg-red-500/5",
    titleColor: "text-red-900 dark:text-red-400",
    descColor: "text-red-800 dark:text-red-500/80",
    actionColor: "text-red-600 dark:text-red-400",
  },
  warning: {
    border: "border-amber-500",
    icon: "pending_actions",
    iconColor: "text-amber-500",
    bg: "bg-amber-500/5",
    titleColor: "text-amber-900 dark:text-amber-400",
    descColor: "text-amber-800 dark:text-amber-500/80",
    actionColor: "text-amber-600 dark:text-amber-400",
  },
  info: {
    border: "border-blue-500",
    icon: "info",
    iconColor: "text-blue-500",
    bg: "bg-blue-500/5",
    titleColor: "text-blue-900 dark:text-blue-400",
    descColor: "text-blue-800 dark:text-blue-500/80",
    actionColor: "text-blue-600 dark:text-blue-400",
  },
};

export function AlertCard({
  variant,
  title,
  description,
  actionLabel,
  onAction,
}: AlertCardProps) {
  const { border, icon, iconColor, bg, titleColor, descColor, actionColor } = config[variant];

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border-l-4 ${border} ${bg} p-4`}
    >
      <MaterialIcon icon={icon} className={`${iconColor} mt-0.5`} />
      <div>
        <p className={`font-bold ${titleColor}`}>{title}</p>
        <p className={`mt-1 text-xs ${descColor}`}>{description}</p>
        {actionLabel && (
          <button
            onClick={onAction}
            className={`mt-2 text-xs font-black uppercase ${actionColor} hover:underline`}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
