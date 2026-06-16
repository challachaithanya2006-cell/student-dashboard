"use client";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import {
  BookOpen,
  ChartNoAxesColumn,
  Home,
  Settings,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { id: "home", label: "Home", icon: Home },

  { id: "courses", label: "Courses", icon: BookOpen },

  { id: "stats", label: "Stats", icon: ChartNoAxesColumn },

  { id: "settings", label: "Settings", icon: Settings },
];

export function SidebarNav() {
 const [activeItem, setActiveItem] = useState("home");

  return (
    <aside className="panel panel-strong hidden md:flex md:min-h-[calc(100vh-2rem)] md:w-24 md:flex-col md:justify-between md:rounded-[2rem] md:px-3 md:py-5 lg:w-72 lg:px-4 lg:py-6">
      <div>
        <div className="flex items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/[0.05] px-3 py-4 lg:justify-start lg:px-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-400 text-sm font-bold text-slate-950">
            SP
          </div>
          <div className="ml-0 hidden lg:block lg:pl-3">
            <p className="font-display text-lg font-semibold text-white">Student Portal</p>
            <p className="text-sm text-slate-400">Intern challenge build</p>
          </div>
        </div>

        <nav aria-label="Sidebar navigation" className="mt-8">
          <ul className="space-y-2">
            {navItems.map(({ id, label, icon: Icon }) => {
              const isActive = activeItem === id;

              return (
                <li key={id}>
                  <Link
  href={id === "home" ? "/" : `/${id}`}
  className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl px-3 py-3 text-sm font-medium text-slate-300 transition hover:text-white lg:justify-start lg:px-4"
  onClick={() => setActiveItem(id)}
>
                    <AnimatePresence>
                      {isActive ? (
                        <m.span
                          layoutId="active-sidebar-pill"
                          className="absolute inset-0 rounded-2xl border border-cyan-200/20 bg-gradient-to-r from-cyan-400/16 to-violet-400/14"
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        />
                      ) : null}
                    </AnimatePresence>
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon size={18} />
                      <span className="hidden lg:inline">{label}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
        <p className="hidden text-xs uppercase tracking-[0.28em] text-slate-400 lg:block">
          Study Health
        </p>
        <p className="mt-2 hidden font-display text-2xl font-semibold text-white lg:block">
          4.8 / 5
        </p>
        <div className="mt-2 h-2 rounded-full bg-white/[0.08]">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" />
        </div>
      </section>
    </aside>
  );
}
