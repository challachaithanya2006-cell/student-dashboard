import { ActivityCard } from "@/components/activity/activity-card";
import { MotionProvider, StaggerGrid } from "@/components/animations/motion";
import { CourseGrid } from "@/components/courses/course-grid";
import { HeroCard } from "@/components/dashboard/hero-card";
import { MobileNav } from "@/components/dashboard/mobile-nav";
import { SidebarNav } from "@/components/sidebar/sidebar-nav";
import type { Course } from "@/types/course";

type DashboardShellProps = {
  courses: Course[];
};

export function DashboardShell({ courses }: DashboardShellProps) {
  return (
    <MotionProvider>
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] gap-4 px-4 py-4 sm:px-6 lg:gap-6 lg:px-8 lg:py-6">
        <SidebarNav />

        <main className="flex-1 pb-24 md:pb-0">
          <StaggerGrid className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(240px,auto)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.25fr)_minmax(320px,0.85fr)] lg:gap-6">
            <HeroCard />
            <CourseGrid courses={courses} />
            <ActivityCard />
          </StaggerGrid>
        </main>

        <MobileNav />
      </div>
    </MotionProvider>
  );
}
