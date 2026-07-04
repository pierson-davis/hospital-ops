interface MasteryIndicatorProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
}

export function MasteryIndicator({ percent, size = 40, strokeWidth = 3 }: MasteryIndicatorProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (percent / 100) * circumference;

  const getColor = (p: number) => {
    if (p >= 80) return '#10b981';
    if (p >= 50) return '#f59e0b';
    if (p > 0) return '#3b82f6';
    return '#d1d5db';
  };

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#f3f4f6" strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={getColor(percent)} strokeWidth={strokeWidth}
          strokeDasharray={`${progress} ${circumference}`}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-medium text-gray-700">
        {Math.round(percent)}
      </span>
    </div>
  );
}
