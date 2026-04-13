import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user.id ?? "";

  const [contactCount, sessionCount, latestSessions] = await Promise.all([
    prisma.contact.count({ where: { userId } }),
    prisma.demoSession.count({ where: { userId } }),
    prisma.demoSession.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5
    })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Dashboard</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Welcome back, {session?.user.name ?? "there"}.</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Saved sessions</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{sessionCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Contact records</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{contactCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Role</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{session?.user.role}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-slate-950">Recent sessions</h2>
        <div className="mt-5 space-y-3">
          {latestSessions.length === 0 ? (
            <p className="text-sm text-slate-500">No saved sessions yet.</p>
          ) : (
            latestSessions.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-950">{item.fileName}</p>
                    <p className="text-sm text-slate-500">
                      {item.rowCount} rows · {item.columnCount} columns
                    </p>
                  </div>
                  <span className="text-sm text-slate-500">{formatDate(item.createdAt)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
