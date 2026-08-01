import Link from "next/link";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<typeof Link> & { variant?: "primary" | "secondary" };
export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const style = variant === "primary" ? "bg-sky-500 text-slate-950 hover:bg-sky-300" : "border border-white/40 text-white hover:bg-white/10";
  return <Link {...props} className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold transition ${style} ${className}`} />;
}
