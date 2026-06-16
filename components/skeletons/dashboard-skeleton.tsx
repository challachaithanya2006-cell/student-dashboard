export function DashboardSkeleton() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1440px] gap-4 px-4 py-4 sm:px-6 lg:gap-6 lg:px-8 lg:py-6">
      <aside className="panel panel-strong hidden min-h-[calc(100vh-2rem)] w-24 animate-pulse rounded-[2rem] md:block lg:w-72" />
      <section className="grid flex-1 animate-pulse gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.25fr)_minmax(320px,0.85fr)] lg:gap-6">
        <div className="panel h-72 rounded-[2rem] lg:col-span-2" />
        <div className="panel h-72 rounded-[1.75rem]" />
        <div className="panel h-72 rounded-[1.75rem]" />
        <div className="panel h-72 rounded-[1.75rem]" />
        <div className="panel h-72 rounded-[1.75rem] lg:row-span-2 lg:h-auto" />
      </section>
    </main>
  );
}
