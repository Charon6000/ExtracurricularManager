interface Props {
  value: number;
  showLabel?: boolean;
}

export function AttendanceBar({ value, showLabel = false }: Props) {
  const color =
    value >= 85 ? 'bg-[#13ec37]' :
    value >= 70 ? 'bg-amber-400' :
                  'bg-red-400';

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
        <div className={`${color} h-full rounded-full`} style={{ width: `${value}%` }} />
      </div>
      {showLabel && (
        <span className={`text-xs font-bold ${value >= 85 ? 'text-green-600' : value >= 70 ? 'text-amber-600' : 'text-red-500'}`}>
          {value}%
        </span>
      )}
    </div>
  );
}
