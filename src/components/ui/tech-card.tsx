import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TechCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
  gradient?: boolean;
}

export function TechCard({ title, description, icon, className, gradient }: TechCardProps) {
  return (
    <div
      className={cn(
        "group relative p-6 md:p-8 rounded-xl bg-card border border-border transition-all duration-300",
        "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
        gradient && "gradient-border",
        className
      )}
    >
      {icon && (
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-foreground mb-3">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
