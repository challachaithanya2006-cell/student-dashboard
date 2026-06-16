import { Bolt, CalendarRange, Flame } from "lucide-react";

import { MotionArticle } from "@/components/animations/motion";

export function HeroCard() {
  return (
    <MotionArticle className="panel mesh-bg rounded-[2rem] p-6 sm:p-8 lg:col-span-2">
      <div className="content-layer flex h-full flex-col justify-between gap-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.34em] text-cyan-200/70">
              Student Command Center
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Welcome back, Aisha. Your next breakthrough is already in motion.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Review your active tracks, protect your streak, and keep every study
              block intentional with a dashboard that feels fast and focused.
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-cyan-300/20 bg-black/25 p-5 shadow-[0_0_40px_rgba(56,189,248,0.12)]">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/12 text-cyan-200">
                <Flame size={18} />
              </span>
              Current streak
            </div>
            <p className="mt-4 font-display text-4xl font-semibold text-white">18</p>
            <p className="mt-1 text-sm text-slate-400">days in a row</p>
          </div>
        </div>

        <section
          aria-label="Dashboard highlights"
          className="grid gap-4 sm:grid-cols-3"
        >
          <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Bolt size={16} className="text-emerald-300" />
              Focus mode
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-white">
              2.5h
            </p>
            <p className="mt-1 text-sm text-slate-400">deep work logged today</p>
          </article>
          <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <CalendarRange size={16} className="text-violet-300" />
              Next session
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-white">
              7:30 PM
            </p>
            <p className="mt-1 text-sm text-slate-400">System Design live recap</p>
          </article>
          <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Flame size={16} className="text-cyan-300" />
              Weekly target
            </div>
            <p className="mt-3 font-display text-2xl font-semibold text-white">
              86%
            </p>
            <p className="mt-1 text-sm text-slate-400">goal completion rate</p>
          </article>
        </section>
      </div>
    </MotionArticle>
  );
}
