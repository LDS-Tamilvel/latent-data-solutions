import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { auth } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    const body = await request.json();
    const data = contactSchema.parse(body);
    const forwarded = request.headers.get("x-forwarded-for");

    await prisma.enquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        interest: data.interest || null,
        goal: data.goal || null,
        message: data.message,
        userId: session?.user.id ?? null,
        ipAddress: forwarded?.split(",")[0]?.trim() ?? null
      }
    });

    if (process.env.ADMIN_EMAIL) {
      await sendEmail({
        to: process.env.ADMIN_EMAIL,
        subject: `New academy enquiry from ${data.name}`,
        html: `<p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p><p><strong>Interest:</strong> ${data.interest || "Not specified"}</p><p><strong>Goal:</strong> ${data.goal || "Not specified"}</p><p><strong>Message:</strong><br/>${data.message}</p>`
      });
    }

    return NextResponse.json({ message: "Thanks, your academy enquiry has been captured." }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message ?? "Invalid contact request." }, { status: 400 });
    }

    console.error("Contact route failed", error);
    return NextResponse.json({ error: "Unable to submit enquiry." }, { status: 500 });
  }
}
