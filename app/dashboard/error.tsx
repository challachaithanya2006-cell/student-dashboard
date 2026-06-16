"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({ error, reset }: ErrorProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-6 py-10">
      <section className="panel panel-strong mesh-bg w-full max-w-2xl rounded-[2rem] p-8">
        <div className="content-layer space-y-4">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-200/70">
            Dashboard Error
          </p>
          <h1 className="font-display text-3xl font-semibold text-white">
            The dashboard could not load course data.
          </h1>
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            {error.message ||
              "Please verify your Supabase credentials, table schema, and row-level security policy."}
          </p>
          <button
            className="rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-200/40 hover:bg-white/12"
            onClick={reset}
            type="button"
          >
            Try Again
          </button>
        </div>
      </section>
    </main>
  );
}
