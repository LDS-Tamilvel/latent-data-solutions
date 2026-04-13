import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export default async function AdminPage() {
  const session = await auth();

  if (session?.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const [contacts, sessions] = await Promise.all([
    prisma.contact.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.demoSession.findMany({ orderBy: { createdAt: "desc" }, take: 8 })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Admin</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Operational overview</h1>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Recent contacts</h2>
          <div className="mt-5 space-y-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-slate-950">{contact.name}</p>
                    <p className="text-sm text-slate-500">{contact.email}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{contact.status}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{contact.message}</p>
                <p className="mt-3 text-xs text-slate-500">{formatDate(contact.createdAt)}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Recent demo sessions</h2>
          <div className="mt-5 space-y-4">
            {sessions.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-slate-950">{item.fileName}</p>
                    <p className="text-sm text-slate-500">{item.fileType.toUpperCase()} · {item.rowCount} rows</p>
                  </div>
                  <span className="text-xs text-slate-500">{formatDate(item.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
