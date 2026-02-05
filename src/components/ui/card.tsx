import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
};

export function Card({ children, className, title, description }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur",
        className,
      )}
    >
      {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
      {description && (
        <p className="mt-1 text-sm text-white/70">{description}</p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

