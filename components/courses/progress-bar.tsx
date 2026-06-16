"use client";

import { m } from "framer-motion";

type ProgressBarProps = {
  progress: number;
};

export function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div
      aria-label={`${progress}% course completion`}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={progress}
      className="h-3 overflow-hidden rounded-full bg-white/[0.08]"
      role="progressbar"
    >
      <m.div
        animate={{ width: `${progress}%` }}
        className="h-full rounded-full bg-[linear-gradient(90deg,rgba(53,240,179,0.95)_0%,rgba(104,225,253,0.92)_50%,rgba(167,139,250,0.95)_100%)] shadow-[0_0_18px_rgba(103,232,249,0.38)]"
        initial={{ width: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
