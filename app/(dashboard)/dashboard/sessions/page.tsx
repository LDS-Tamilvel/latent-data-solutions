import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export default async function SessionsPage() {
  const session = await auth();
  const sessions = await prisma.labSubmission.findMany({
    where: { userId: session?.user.id },
    include: { track: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Practice labs</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Saved practical history</h1>
      </div>
      <div className="grid gap-4">
        {sessions.length === 0 ? (
          <Card>
            <p className="text-sm text-slate-600">Upload and save a lab file to build your practical history.</p>
          </Card>
        ) : (
          sessions.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-950">{item.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {(item.fileType ?? "file").toUpperCase()} · {item.track?.title ?? "General practice"} · {item.rowCount ?? 0} rows · {item.columnCount ?? 0} columns
                  </p>
                </div>
                <span className="text-sm text-slate-500">{formatDate(item.createdAt)}</span>
              </div>
              {item.aiSummary && <p className="mt-4 text-sm leading-7 text-slate-600">{item.aiSummary}</p>}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
