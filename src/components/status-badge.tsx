interface StatusBadgeProps {
  status: "active" | "pending" | "blocked";
}

const config: Record<
  StatusBadgeProps["status"],
  { dot: string; label: string; text: string }
> = {
  active: {
    dot: "bg-primary",
    label: "Aktywny",
    text: "",
  },
  pending: {
    dot: "bg-slate-300",
    label: "Oczekujacy",
    text: "text-slate-400",
  },
  blocked: {
    dot: "bg-red-500",
    label: "Zablokowany",
    text: "text-red-500",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { dot, label, text } = config[status];

  return (
    <div className={`flex items-center gap-2 ${text}`}>
      <span className={`size-2 rounded-full ${dot}`} />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
