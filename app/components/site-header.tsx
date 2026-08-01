"use client";

import Link from "next/link";
import { Menu, Telescope, X, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { siteContent } from "@/app/data/site-content";

export type SiteHeaderVariant = "overlay" | "light" | "editorial" | "archive";

export type SiteHeaderProps = {
  variant?: SiteHeaderVariant;
  currentPath?: string;
  className?: string;
};

const variantStyles: Record<
  SiteHeaderVariant,
  {
    header: string;
    frame: string;
    brand: string;
    icon: string;
    link: string;
    button: string;
    panel: string;
    mobileLink: string;
  }
> = {
  overlay: {
    header: "absolute inset-x-0 top-0 text-white",
    frame:
      "border-white/15 bg-gradient-to-b from-black/80 via-black/55 to-black/30",
    brand: "text-white",
    icon: "border-white/35 bg-black/20 text-white",
    link: "text-white/80 hover:text-white focus-visible:text-white",
    button:
      "border-white/30 bg-black/20 text-white hover:bg-white/10 focus-visible:ring-white",
    panel: "border-white/15 bg-[#080d15]/98 text-white shadow-2xl shadow-black/40",
    mobileLink:
      "border-white/10 text-white/85 hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white",
  },
  light: {
    header: "relative bg-white text-slate-950",
    frame: "border-slate-200 bg-white",
    brand: "text-slate-950",
    icon: "border-blue-200 bg-blue-50 text-blue-700",
    link: "text-slate-600 hover:text-blue-700 focus-visible:text-blue-700",
    button:
      "border-slate-300 bg-white text-slate-900 hover:bg-slate-100 focus-visible:ring-blue-700",
    panel: "border-slate-200 bg-white text-slate-950 shadow-xl shadow-slate-950/10",
    mobileLink:
      "border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-800 focus-visible:bg-blue-50 focus-visible:text-blue-800",
  },
  editorial: {
    header: "relative bg-[#f4f0e7] text-[#171714]",
    frame: "border-[#171714]/25 bg-[#f4f0e7]",
    brand: "text-[#171714]",
    icon: "border-[#171714]/35 bg-[#ebe4d5] text-[#171714]",
    link: "text-[#171714]/70 hover:text-[#171714] focus-visible:text-[#171714]",
    button:
      "border-[#171714]/35 bg-transparent text-[#171714] hover:bg-[#171714]/5 focus-visible:ring-[#171714]",
    panel:
      "border-[#171714]/20 bg-[#f4f0e7] text-[#171714] shadow-xl shadow-[#171714]/10",
    mobileLink:
      "border-[#171714]/15 text-[#171714]/80 hover:bg-[#171714]/5 hover:text-[#171714] focus-visible:bg-[#171714]/5 focus-visible:text-[#171714]",
  },
  archive: {
    header: "relative bg-[#07101d] text-slate-100",
    frame: "border-sky-100/10 bg-[#07101d]",
    brand: "text-slate-100",
    icon: "border-sky-200/25 bg-sky-300/5 text-sky-100",
    link: "text-slate-300 hover:text-white focus-visible:text-white",
    button:
      "border-sky-100/20 bg-sky-100/5 text-slate-100 hover:bg-sky-100/10 focus-visible:ring-sky-200",
    panel:
      "border-sky-100/10 bg-[#0a1424] text-slate-100 shadow-2xl shadow-black/40",
    mobileLink:
      "border-sky-100/10 text-slate-300 hover:bg-sky-100/10 hover:text-white focus-visible:bg-sky-100/10 focus-visible:text-white",
  },
};

function classes(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(" ");
}

export function SiteHeader({
  variant = "overlay",
  currentPath,
  className,
}: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const generatedId = useId();
  const menuId = `site-menu-${generatedId.replace(/:/g, "")}`;
  const styles = variantStyles[variant];
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const focusFrame = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    };

    const handleResize = () => {
      if (window.innerWidth < 1280) return;
      setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((open) => !open);
  };

   const closeMenu = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <header
      className={classes("z-50 w-full", styles.header, className)}
      data-current-path={currentPath}
    >
      <div className={classes("border-b", styles.frame)}>
        <div className="mx-auto flex h-[76px] w-full max-w-[1540px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <a
            href={siteContent.navigation[0].href}
            className={classes(
              "group inline-flex min-w-0 items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
              styles.brand,
            )}
            aria-label={`${siteContent.site.name} ${siteContent.site.subtitle}`}
          >
            <span
              className={classes(
                "grid size-10 shrink-0 place-items-center rounded-full border",
                styles.icon,
              )}
            >
              <Telescope aria-hidden="true" size={21} strokeWidth={1.7} />
            </span>

            <span className="min-w-0 leading-none">
              <span className="block truncate text-[15px] font-bold tracking-[-0.025em] sm:text-base">
                {siteContent.site.name}
              </span>
              <span className="mt-1.5 block text-[10px] font-medium tracking-[0.13em] opacity-70">
                {siteContent.site.subtitle}
              </span>
            </span>
          </a>

          <nav
            className="hidden min-[1280px]:flex min-[1280px]:items-center min-[1280px]:gap-5 min-[1440px]:gap-7"
            aria-label="주요 메뉴"
          >
            {siteContent.navigation.map((item) => (
  <div
    key={item.href}
    className="relative"
    onMouseEnter={() => setActiveMenu(item.label)}
    onMouseLeave={() => setActiveMenu(null)}
  >
    <Link
      href={item.href}
      aria-current={item.href === "/" ? "page" : undefined}
      className={classes(
        "flex items-center gap-1 rounded-sm py-2 text-[13px] font-medium tracking-[-0.015em] outline-none transition-colors",
        styles.link,
      )}
    >
      {item.label}

      {item.children && (
        <ChevronDown size={14} />
      )}
    </Link>

    {item.children && activeMenu === item.label && (
      <div
        className="
        absolute
        left-0
        top-full
        mt-2
        w-60
        rounded-lg
        border
        border-slate-200
        bg-white
        p-2
        shadow-xl
        "
      >
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={child.href}
            className="
            block
            rounded-md
            px-4
            py-3
            text-sm
            text-slate-700
            hover:bg-slate-100
            "
          >
            {child.label}
          </Link>
        ))}
      </div>
    )}
  </div>
))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className={classes(
              "inline-grid size-11 shrink-0 place-items-center rounded-full border outline-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent min-[1280px]:hidden",
              styles.button,
            )}
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={toggleMenu}
          >
            {isOpen ? (
              <X aria-hidden="true" size={21} />
            ) : (
              <Menu aria-hidden="true" size={22} />
            )}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav
          id={menuId}
          className={classes(
            "absolute inset-x-0 top-full border-b px-5 py-4 sm:px-8 min-[1280px]:hidden",
            styles.panel,
          )}
          aria-label="모바일 주요 메뉴"
        >
          <div className="mx-auto grid w-full max-w-[1540px] gap-1 sm:grid-cols-2">
            {siteContent.navigation.map((item, index) => (
              <Link
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                aria-current={item.href === "/" ? "page" : undefined}
                className={classes(
                  "rounded-lg border-b px-4 py-3.5 text-[15px] font-semibold tracking-[-0.02em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-current",
                  styles.mobileLink,
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
