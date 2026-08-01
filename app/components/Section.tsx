import type { ReactNode } from "react";
export function Section({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`mx-auto max-w-7xl px-5 py-14 sm:py-20 ${className}`}>{children}</section>; }
