import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ enquiries });
}
