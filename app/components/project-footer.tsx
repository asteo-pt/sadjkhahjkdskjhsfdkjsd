import Link from "next/link";
import { ArrowUpRight, Telescope } from "lucide-react";

import { siteContent } from "@/app/data/site-content";

export type ProjectFooterProps = {
  tone?: "dark" | "light";
  className?: string;
};

const toneStyles = {
  dark: {
    footer: "border-white/10 bg-[#050a12] text-slate-100",
    muted: "text-slate-400",
    link: "text-slate-300 hover:text-white focus-visible:text-white",
    icon: "border-sky-100/20 bg-sky-100/5 text-sky-100",
    compare:
      "border-sky-100/20 bg-sky-100/5 text-sky-50 hover:border-sky-100/40 hover:bg-sky-100/10 focus-visible:ring-sky-200",
    divider: "border-white/10",
  },
  light: {
    footer: "border-slate-200 bg-[#f7f7f4] text-slate-950",
    muted: "text-slate-600",
    link: "text-slate-600 hover:text-blue-800 focus-visible:text-blue-800",
    icon: "border-blue-200 bg-blue-50 text-blue-700",
    compare:
      "border-slate-300 bg-white text-slate-900 hover:border-blue-300 hover:text-blue-800 focus-visible:ring-blue-700",
    divider: "border-slate-200",
  },
} as const;

function classes(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(" ");
}

export function ProjectFooter({
  tone = "dark",
  className,
}: ProjectFooterProps) {
  const styles = toneStyles[tone];

  return (
    <footer className={classes("border-t", styles.footer, className)}>
      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:gap-14">
          <div>
            <a
              href={siteContent.navigation[0].href}
              className="inline-flex items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
              aria-label={`${siteContent.site.name} 처음으로 이동`}
            >
              <span
                className={classes(
                  "grid size-10 shrink-0 place-items-center rounded-full border",
                  styles.icon,
                )}
              >
                <Telescope aria-hidden="true" size={20} strokeWidth={1.7} />
              </span>
              <span>
                <span className="block text-base font-bold tracking-[-0.025em]">
                  {siteContent.site.name}
                </span>
                <span
                  className={classes(
                    "mt-1 block text-[10px] font-medium tracking-[0.14em]",
                    styles.muted,
                  )}
                >
                  {siteContent.site.subtitle}
                </span>
              </span>
            </a>
            <p
              className={classes(
                "mt-5 max-w-md text-sm leading-7 tracking-[-0.015em]",
                styles.muted,
              )}
            >
              {siteContent.site.description}
            </p>
          </div>

          <nav aria-label="하단 메뉴">
            <p className="text-xs font-bold tracking-[0.14em]">EXPLORE</p>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
              {siteContent.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={classes(
                    "w-fit rounded-sm text-sm tracking-[-0.015em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                    styles.link,
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="lg:text-right">
            <p className={classes("text-sm leading-6", styles.muted)}>
              네 가지 홈페이지 시안을
              <br className="hidden lg:block" /> 한 화면에서 비교해 보세요.
            </p>
            <Link
              href="/designs"
              className={classes(
                "mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-bold tracking-[-0.015em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                styles.compare,
              )}
            >
              디자인 후보 비교
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>

        <div
          className={classes(
            "mt-10 flex flex-col gap-3 border-t pt-6 text-xs leading-5 sm:flex-row sm:items-center sm:justify-between",
            styles.divider,
            styles.muted,
          )}
        >
          <p>{siteContent.site.contentNotice}</p>
          <p className="shrink-0">{siteContent.contact.contactValue}</p>
        </div>
      </div>
    </footer>
  );
}
