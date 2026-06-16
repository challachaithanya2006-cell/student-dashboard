import { ArrowUpRight } from "lucide-react";

import { MotionArticle } from "@/components/animations/motion";
import { ProgressBar } from "@/components/courses/progress-bar";
import { getCourseIcon } from "@/lib/icon-map";
import type { Course } from "@/types/course";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const Icon = getCourseIcon(course.icon_name);

  return (
    <MotionArticle className="panel mesh-bg rounded-[1.75rem] p-5 sm:p-6">
      <div className="content-layer flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/10 text-cyan-200 shadow-[0_0_24px_rgba(56,189,248,0.18)]">
            <Icon size={22} />
          </span>
          <span className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-slate-300">
            Active
          </span>
        </div>

        <div className="mt-8 space-y-3">
          <h3 className="font-display text-xl font-semibold text-white">
            {course.title}
          </h3>
          <p className="text-sm leading-6 text-slate-300">
            Keep momentum with a measured, concept-first learning sprint.
          </p>
        </div>

        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
            <span>Progress</span>
            <span className="font-semibold text-white">{course.progress}%</span>
          </div>
          <ProgressBar progress={course.progress} />
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-4 text-sm text-slate-300">
          <span>Next checkpoint unlocked</span>
          <ArrowUpRight size={16} className="text-cyan-200" />
        </div>
      </div>
    </MotionArticle>
  );
}
