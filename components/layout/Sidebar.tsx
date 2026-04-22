"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { BookOpen, LayoutDashboard, LogOut, Mail, ShieldCheck, Sparkles } from "lucide-react";
import type { AppRole } from "@/types/auth";
import { cn } from "@/lib/utils";

interface SidebarProps {
  userName: string;
  role: AppRole;
}

export function Sidebar({ userName, role }: SidebarProps) {
  const pathname = usePathname();

  const items = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/sessions", label: "Practice labs", icon: Sparkles },
    { href: "/programs", label: "Programs", icon: BookOpen },
    { href: "/contact", label: "Admissions", icon: Mail },
    ...(role === "ADMIN" ? [{ href: "/dashboard/admin", label: "Admin", icon: ShieldCheck }] : [])
  ];

  return (
    <aside className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card">
      <h2 className="font-display text-lg font-bold text-slate-950">Learning Console</h2>
      <p className="mt-2 text-sm text-slate-500">Signed in as {userName}. Track progress, labs, and credentials.</p>
      <div className="mt-6 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm text-slate-600 transition hover:border-slate-200 hover:bg-slate-50 hover:text-slate-950",
                pathname === item.href && "border-slate-200 bg-slate-50 text-slate-950"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
      >
        <LogOut className="h-4 w-4" />
        Sign out
      </button>
    </aside>
  );
}
