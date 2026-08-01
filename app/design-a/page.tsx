import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Telescope,
} from "lucide-react";

import { ProjectFooter } from "@/app/components/project-footer";
import { SiteHeader } from "@/app/components/site-header";
import { siteContent } from "@/app/data/site-content";

export const metadata: Metadata = {
  title: "디자인 A — 몰입형 다크 히어로",
  description: "별궤적 사진을 화면 가득 사용하는 천문알리기 프로젝트 디자인 후보입니다.",
};

export default function DesignAPage() {
  const { site, navigation, about, activities, schedule, learning } = siteContent;
  const heroActions = siteContent.heroActions;

  const summaries = [
    {
      title: navigation[2].label,
      description: activities[0].summary,
      href: navigation[2].href,
      anchorId: "activities",
      icon: Telescope,
    },
    {
      title: navigation[3].label,
      description: schedule.description,
      href: navigation[3].href,
      anchorId: "schedule",
      icon: CalendarDays,
    },
    {
      title: navigation[4].label,
      description: learning[0].summary,
      href: navigation[4].href,
      anchorId: "learn",
      icon: BookOpen,
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070b] text-white selection:bg-sky-200 selection:text-slate-950">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] rounded-md bg-white px-4 py-3 font-semibold text-slate-950 shadow-xl focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-950"
      >
        본문으로 건너뛰기
      </a>

      <SiteHeader
        variant="overlay"
        currentPath="/design-a"
        className="absolute inset-x-0 top-0 z-40"
      />

      <main id="main-content" tabIndex={-1}>
        <section
          id="home"
          aria-labelledby="design-a-title"
          className="relative isolate flex min-h-[100svh] overflow-hidden"
        >
          <Image
            src={site.image.src}
            alt={site.image.alt}
            fill
            priority
            sizes="100vw"
            className="design-a-image object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,5,10,0.16)_0%,rgba(2,5,10,0.28)_28%,rgba(2,5,10,0.86)_78%,rgba(2,5,10,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(2,5,10,0.9)_0%,rgba(2,5,10,0.68)_38%,rgba(2,5,10,0.2)_72%,rgba(2,5,10,0.12)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,5,10,0.82)_0%,transparent_48%)]"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end px-5 pb-14 pt-36 sm:px-8 sm:pb-18 lg:items-center lg:px-12 lg:pb-12 lg:pt-40 xl:px-18">
            <div className="max-w-[760px]">
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-sky-100 sm:text-sm">
                <span aria-hidden="true" className="h-px w-9 bg-sky-200/80" />
                {site.subtitle}
              </p>

              <h1
                id="design-a-title"
                className="max-w-[12ch] text-balance text-[2.625rem] font-bold leading-[1.08] tracking-[-0.045em] text-white [word-break:keep-all] sm:text-[4rem] lg:text-[clamp(4.5rem,7vw,6.5rem)] lg:leading-[1.02]"
              >
                {site.heroTitle}
              </h1>

              <p className="mt-6 max-w-[29ch] text-balance text-xl font-medium leading-snug tracking-[-0.025em] text-white sm:text-2xl lg:text-[1.75rem]">
                {site.heroTagline}
              </p>
              <p className="mt-4 max-w-[610px] text-[0.98rem] leading-7 tracking-[-0.01em] text-slate-200 [word-break:keep-all] sm:text-lg sm:leading-8">
                {site.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={heroActions[0].href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <CalendarDays aria-hidden="true" className="size-[18px]" />
                  {heroActions[0].label}
                </Link>
                <Link
                  href={heroActions[1].href}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/55 bg-slate-950/30 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  {heroActions[1].label}
                  <ArrowRight aria-hidden="true" className="size-[18px]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          aria-labelledby="design-a-about-title"
          className="border-t border-white/10 bg-[#080c13] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-18"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.8fr] lg:gap-16">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] text-sky-300">
                  {about.eyebrow}
                </p>
                <h2
                  id="design-a-about-title"
                  className="mt-4 max-w-[12ch] text-balance text-3xl font-bold leading-tight tracking-[-0.035em] text-white [word-break:keep-all] sm:text-4xl"
                >
                  {about.title}
                </h2>
                <p className="mt-5 max-w-md text-[0.98rem] leading-7 text-slate-300 [word-break:keep-all]">
                  {about.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {summaries.map((summary) => {
                  const Icon = summary.icon;

                  return (
                    <article
                      key={summary.title}
                      id={summary.anchorId}
                      className="group flex min-h-64 flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-colors hover:border-sky-300/35 hover:bg-white/[0.07]"
                    >
                      <div className="flex size-11 items-center justify-center rounded-xl border border-sky-200/20 bg-sky-300/10 text-sky-200">
                        <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                      </div>
                      <h3 className="mt-8 text-xl font-bold tracking-[-0.025em] text-white">
                        {summary.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-6 text-slate-300 [word-break:keep-all]">
                        {summary.description}
                      </p>
                      <Link
                        href={summary.href}
                        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-200 underline-offset-4 hover:text-white hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                      >
                        {summary.title}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {siteContent.highlights.slice(4).map((item) => (
                <article
                  key={item.href}
                  id={item.href.slice(1)}
                  className="border-b border-white/10 py-6 sm:px-5 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                >
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                  <span className="mt-4 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs text-sky-200">
                    {siteContent.statusLabels.comingSoon}
                  </span>
                </article>
              ))}
            </div>

            <p className="mt-12 border-t border-white/10 pt-6 text-sm leading-6 text-slate-400">
              {site.contentNotice}
            </p>
          </div>
        </section>
      </main>

      <ProjectFooter tone="dark" />
    </div>
  );
}
