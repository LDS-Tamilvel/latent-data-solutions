import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user.id ?? "";

  const [enquiriesCount, labCount, enrollments, certificates, latestLabs] = await Promise.all([
    prisma.enquiry.count({ where: { userId } }),
    prisma.labSubmission.count({ where: { userId } }),
    prisma.enrollment.findMany({
      where: { userId },
      include: { track: true },
      orderBy: { startedAt: "asc" }
    }),
    prisma.certificate.findMany({
      where: { userId },
      include: { track: true },
      orderBy: { issuedAt: "desc" }
    }),
    prisma.labSubmission.findMany({
      where: { userId },
      include: { track: true },
      orderBy: { createdAt: "desc" },
      take: 5
    })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Dashboard</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">
          Welcome back, {session?.user.name ?? "there"}.
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Active tracks</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{enrollments.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Practice labs</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{labCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Certificates / Enquiries</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">
            {certificates.length} / {enquiriesCount}
          </p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Learning roadmap</h2>
          <div className="mt-5 space-y-4">
            {enrollments.length === 0 ? (
              <p className="text-sm text-slate-500">
                No active tracks yet. New learners are automatically seeded into a starter pathway after sign-up.
              </p>
            ) : (
              enrollments.map((enrollment) => (
                <div key={enrollment.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-950">{enrollment.track.title}</p>
                      <p className="text-sm text-slate-500">
                        {enrollment.track.category} · {enrollment.track.duration} · {enrollment.status}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-primary-700">{enrollment.progress}%</span>
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-200">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${Math.max(enrollment.progress, 8)}%` }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Credentials</h2>
          <div className="mt-5 space-y-4">
            {certificates.length === 0 ? (
              <p className="text-sm text-slate-500">
                Certificates will appear here after practical validation and capstone completion.
              </p>
            ) : (
              certificates.map((certificate) => (
                <div key={certificate.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-medium text-slate-950">{certificate.track.certification}</p>
                  <p className="mt-2 text-sm text-slate-500">{certificate.credentialId}</p>
                  <p className="mt-2 text-sm text-slate-500">Issued {formatDate(certificate.issuedAt)}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-slate-950">Recent lab activity</h2>
        <div className="mt-5 space-y-3">
          {latestLabs.length === 0 ? (
            <p className="text-sm text-slate-500">No saved practice labs yet.</p>
          ) : (
            latestLabs.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-950">{item.title}</p>
                    <p className="text-sm text-slate-500">
                      {item.track?.title ?? "General practice"} · {item.rowCount ?? 0} rows · {item.columnCount ?? 0} columns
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
