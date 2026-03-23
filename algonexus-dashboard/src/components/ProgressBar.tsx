interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  size?: "sm" | "md";
}

const ProgressBar = ({ value, max = 100, className = "", size = "md" }: ProgressBarProps) => {
  const percentage = Math.min((value / max) * 100, 100);
  const height = size === "sm" ? "h-1.5" : "h-2.5";

  return (
    <div className={`w-full bg-muted rounded-full ${height} overflow-hidden ${className}`}>
      <div
        className={`${height} gradient-bg rounded-full animate-progress`}
        style={{ "--progress-width": `${percentage}%`, width: `${percentage}%` } as React.CSSProperties}
      />
    </div>
  );
};

export default ProgressBar;
