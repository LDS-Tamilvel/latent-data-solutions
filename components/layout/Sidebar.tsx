import Link from "next/link";
import { LayoutDashboard, Mail, ShieldCheck, Sparkles } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/sessions", label: "Saved sessions", icon: Sparkles },
  { href: "/dashboard/admin", label: "Admin", icon: ShieldCheck },
  { href: "/contact", label: "New enquiry", icon: Mail }
];

export function Sidebar() {
  return (
    <aside className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card">
      <h2 className="font-display text-lg font-bold text-slate-950">Client Portal</h2>
      <p className="mt-2 text-sm text-slate-500">Review contacts, demo sessions, and operational activity.</p>
      <div className="mt-6 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm text-slate-600 transition hover:border-slate-200 hover:bg-slate-50 hover:text-slate-950"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
