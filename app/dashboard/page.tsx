import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getCourses } from "@/lib/supabase/queries";

export default async function DashboardPage() {
  const courses = await getCourses();

  return <DashboardShell courses={courses} />;
}
