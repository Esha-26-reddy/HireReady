import { ReactNode } from "react";

interface SectionContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

const SectionContainer = ({ title, description, children, className = "" }: SectionContainerProps) => {
  return (
    <section className={`mb-12 ${className}`}>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      {children}
    </section>
  );
};

export default SectionContainer;
