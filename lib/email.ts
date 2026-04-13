import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

interface EmailInput {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(input: EmailInput) {
  if (!resend || !process.env.FROM_EMAIL) return;

  await resend.emails.send({
    from: process.env.FROM_EMAIL,
    to: input.to,
    subject: input.subject,
    html: input.html
  });
}
