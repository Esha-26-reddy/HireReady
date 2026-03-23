import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

const GlassCard = ({ children, className = "", hover = false, glow = false, onClick }: GlassCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card p-6 ${hover ? "hover-lift cursor-pointer" : ""} ${glow ? "glow-effect" : ""} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
