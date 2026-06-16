"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BookOpen,
  ChartNoAxesColumn,
  Home,
  Settings,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/dashboard", icon: Home },

  { label: "Courses", href: "/courses", icon: BookOpen },

  { label: "Stats", href: "/stats", icon: ChartNoAxesColumn },

  { label: "Settings", href: "/settings", icon: Settings },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="panel fixed inset-x-4 bottom-4 z-40 rounded-[1.75rem] px-3 py-2 md:hidden"
    >
      <ul className="flex items-center justify-between gap-2">
        {navItems.map(({ label, icon: Icon, href }) => {
          const active = pathname === href;

          return (
            <li key={label} className="flex-1">
              <Link
                href={href}
                className={`flex w-full flex-col items-center justify-center gap-1 rounded-2xl px-3 py-3 text-xs transition ${
                  active
                    ? "bg-white/10 text-white shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                    : "text-slate-400 hover:bg-white/6 hover:text-white"
                }`}
              >
                <Icon size={18} />

                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}