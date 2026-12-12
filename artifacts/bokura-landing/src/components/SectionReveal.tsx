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
        className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>
      {children}
    </div>
  );
}
