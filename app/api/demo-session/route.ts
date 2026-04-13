import { NextRequest, NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { demoSessionSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const body = await request.json();
    const data = demoSessionSchema.parse(body);

    await prisma.demoSession.create({
      data: {
        fileName: data.fileName,
        fileType: data.fileType,
        rowCount: data.rowCount,
        columnCount: data.columnCount,
        schema: data.schema as Prisma.InputJsonValue,
        kpis: data.kpis as Prisma.InputJsonValue,
        chartData: data.chartData as Prisma.InputJsonValue,
        aiInsight: data.aiInsight,
        userId: session?.user.id ?? null
      }
    });

    return NextResponse.json({ message: "Demo session saved." }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? "Invalid demo session payload." }, { status: 400 });
    }

    console.error("Demo session route failed", error);
    return NextResponse.json({ error: "Unable to save demo session." }, { status: 500 });
  }
}
