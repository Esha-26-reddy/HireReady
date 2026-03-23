import { ReactNode } from "react";

interface GradientButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const base = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300";

const variants: Record<string, string> = {
  primary: "gradient-bg text-primary-foreground hover:opacity-90 hover:shadow-lg",
  secondary: "bg-muted text-foreground hover:bg-muted/80",
  outline: "border border-border text-foreground hover:bg-muted",
};

const sizes: Record<string, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

const GradientButton = ({ children, variant = "primary", size = "md", className = "", onClick }: GradientButtonProps) => {
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};

export default GradientButton;
