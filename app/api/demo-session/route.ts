import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { demoSessionSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const body = await request.json();
    const data = demoSessionSchema.parse(body);
    const primaryEnrollment = session?.user.id
      ? await prisma.enrollment.findFirst({
          where: { userId: session.user.id },
          orderBy: { startedAt: "asc" }
        })
      : null;
    const track =
      data.trackSlug
        ? await prisma.track.findUnique({ where: { slug: data.trackSlug } })
        : primaryEnrollment
          ? await prisma.track.findUnique({ where: { id: primaryEnrollment.trackId } })
          : null;

    await prisma.labSubmission.create({
      data: {
        title: data.fileName,
        fileType: data.fileType,
        rowCount: data.rowCount,
        columnCount: data.columnCount,
        snapshot: JSON.stringify({
          schema: data.schema,
          kpis: data.kpis,
          chartData: data.chartData
        }),
        aiSummary: data.aiInsight,
        userId: session?.user.id ?? null,
        trackId: track?.id ?? null
      }
    });

    return NextResponse.json({ message: "Practice lab saved." }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? "Invalid practice lab payload." }, { status: 400 });
    }

    console.error("Practice lab route failed", error);
    return NextResponse.json({ error: "Unable to save practice lab." }, { status: 500 });
  }
}
