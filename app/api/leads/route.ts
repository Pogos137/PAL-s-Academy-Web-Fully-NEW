import { NextResponse } from "next/server";
import { z } from "zod";
import { newId } from "@/lib/store/db";
import { deliverEnquiry } from "@/lib/enquiries";
import { sendEmail, sendToOwner } from "@/lib/email/resend";
import { adminLeadHTML, leadConfirmationHTML } from "@/lib/email/templates";

export const runtime = "nodejs";

const schema = z.object({
  full_name: z.string({ required_error: "Please enter your name." }).trim().min(2, "Please enter your name.").max(120),
  email: z.string({ required_error: "Please enter your email." }).trim().email("Please check the email address.").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  student_grade: z.string().max(40).optional().default(""),
  subjects: z.array(z.string().max(60)).max(12).optional().default([]),
  goals: z.string().trim().max(4000).optional().default(""),
  source: z.string().max(40).optional().default("website"),
  // Hidden from people. Only spam bots fill it in.
  website: z.string().optional().default("")
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true });

  const subjects = data.subjects.join(", ");
  const delivered = await deliverEnquiry({
    label: "leads",
    save: (db) => {
      db.leads.unshift({
        id: newId("lead"),
        name: data.full_name,
        email: data.email,
        phone: data.phone || null,
        studentGrade: data.student_grade || null,
        subjects,
        goals: data.goals || null,
        source: data.source,
        createdAt: new Date().toISOString()
      });
    },
    notify: () =>
      sendToOwner({
        subject: `New enquiry: ${data.full_name}${subjects ? ` (${subjects})` : ""}`,
        html: adminLeadHTML(data),
        replyTo: data.email
      }),
    confirm: () =>
      sendEmail({
        to: data.email,
        subject: "We have your request | PAL's Academy",
        html: leadConfirmationHTML(data.full_name)
      })
  });

  return delivered
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "not_delivered" }, { status: 502 });
}
