import { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Ensures every section renders immediately visible (opacity: 1) in SSR/static HTML
 * and without JavaScript, preventing hidden-content LCP/crawlability traps.
 */
export function SectionReveal({ children, className = "" }: SectionRevealProps) {
  return (
    <div className={`relative overflow-x-clip ${className}`}>
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 pointer-events-none z-10 h-px opacity-40"
        style={{
          background: "linear-gradient(90deg, transparent, #00d4ff, #d4a017, transparent)",
        }}
      />
      {children}
    </div>
  );
}
