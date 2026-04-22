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

  const [studentCount, enquiryCount, labCount, certificateCount, enquiries, submissions, trackHealth] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.enquiry.count(),
    prisma.labSubmission.count(),
    prisma.certificate.count(),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.labSubmission.findMany({ include: { track: true }, orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.track.findMany({
      orderBy: { displayOrder: "asc" },
      include: { _count: { select: { enrollments: true, certificates: true } } }
    })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-primary-700">Admin</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-slate-950">Academy operations overview</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <p className="text-sm text-slate-500">Students</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{studentCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Enquiries</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{enquiryCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Lab submissions</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{labCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Certificates</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{certificateCount}</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-slate-950">Program health</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {trackHealth.map((track) => (
            <div key={track.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-primary-700">{track.category}</p>
              <p className="mt-2 font-semibold text-slate-950">{track.title}</p>
              <p className="mt-3 text-sm text-slate-500">{track._count.enrollments} enrollments</p>
              <p className="mt-1 text-sm text-slate-500">{track._count.certificates} certificates</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Recent enquiries</h2>
          <div className="mt-5 space-y-4">
            {enquiries.map((enquiry) => (
              <div key={enquiry.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-slate-950">{enquiry.name}</p>
                    <p className="text-sm text-slate-500">{enquiry.email}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{enquiry.status}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{enquiry.message}</p>
                <p className="mt-3 text-xs text-slate-500">{formatDate(enquiry.createdAt)}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-slate-950">Recent lab submissions</h2>
          <div className="mt-5 space-y-4">
            {submissions.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-slate-950">{item.title}</p>
                    <p className="text-sm text-slate-500">
                      {(item.fileType ?? "file").toUpperCase()} · {item.track?.title ?? "General practice"} · {item.rowCount ?? 0} rows
                    </p>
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
