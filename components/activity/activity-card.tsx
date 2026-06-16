"use client";

import { BarChart3, Flame, Sparkles } from "lucide-react";

import { MotionArticle } from "@/components/animations/motion";

const activityData = [4, 7, 5, 8, 9, 6, 10, 12, 8, 11, 13, 9];

export function ActivityCard() {
  return (
    <MotionArticle className="panel mesh-bg rounded-[1.75rem] p-6 lg:row-span-2">
      <div className="content-layer flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">
              Activity
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              Consistency beats intensity.
            </h2>
          </div>
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/8 text-cyan-200">
            <BarChart3 size={20} />
          </span>
        </div>

        <div className="mt-8 flex flex-1 items-end gap-2.5">
          {activityData.map((value, index) => (
            <div key={index} className="flex flex-1 flex-col items-center gap-3">
              <div className="relative flex h-44 w-full items-end overflow-hidden rounded-full bg-white/[0.04]">
                <div
                  className="w-full rounded-full bg-gradient-to-t from-cyan-400 via-sky-300 to-violet-400 shadow-[0_0_28px_rgba(103,232,249,0.28)] transition-transform duration-500"
                  style={{ height: `${value * 7}%` }}
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-slate-400">
                W{index + 1}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Flame size={16} className="text-emerald-300" />
              Daily streak
            </div>
            <p className="mt-3 font-display text-3xl font-semibold text-white">
              18 days
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Sparkles size={16} className="text-fuchsia-300" />
              Focus score
            </div>
            <p className="mt-3 font-display text-3xl font-semibold text-white">
              92%
            </p>
          </div>
        </div>
      </div>
    </MotionArticle>
  );
}
