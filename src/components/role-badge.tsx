interface RoleBadgeProps {
  role: "parent" | "volunteer";
}

const config: Record<
  RoleBadgeProps["role"],
  { label: string; bg: string; text: string }
> = {
  parent: {
    label: "Rodzic",
    bg: "bg-blue-100 dark:bg-blue-900/30",
    text: "text-blue-700 dark:text-blue-300",
  },
  volunteer: {
    label: "Wolontariusz",
    bg: "bg-purple-100 dark:bg-purple-900/30",
    text: "text-purple-700 dark:text-purple-300",
  },
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const { label, bg, text } = config[role];

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold ${bg} ${text}`}
    >
      {label}
    </span>
  );
}
