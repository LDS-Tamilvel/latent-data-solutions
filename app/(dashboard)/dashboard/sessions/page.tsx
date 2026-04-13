import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export default async function SessionsPage() {
  const session = await auth();
  const sessions = await prisma.demoSession.findMany({
    where: { userId: session?.user.id },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Saved sessions</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Analysis history</h1>
      </div>
      <div className="grid gap-4">
        {sessions.length === 0 ? (
          <Card>
            <p className="text-sm text-slate-600">Upload and save a demo file to build your session history.</p>
          </Card>
        ) : (
          sessions.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-950">{item.fileName}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {item.fileType.toUpperCase()} · {item.rowCount} rows · {item.columnCount} columns
                  </p>
                </div>
                <span className="text-sm text-slate-500">{formatDate(item.createdAt)}</span>
              </div>
              {item.aiInsight && <p className="mt-4 text-sm leading-7 text-slate-600">{item.aiInsight}</p>}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
