interface BadgeProps {
  label: string;
  variant?: "easy" | "medium" | "hard" | "default";
}

const variantClasses: Record<string, string> = {
  easy: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  hard: "bg-red-500/15 text-red-400 border-red-500/20",
  default: "bg-primary/15 text-primary border-primary/20",
};

const DifficultyBadge = ({ label, variant = "default" }: BadgeProps) => {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantClasses[variant]}`}>
      {label}
    </span>
  );
};

export default DifficultyBadge;
