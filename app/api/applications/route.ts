import { NextResponse } from "next/server";
import { z } from "zod";
import { newId } from "@/lib/store/db";
import { deliverEnquiry } from "@/lib/enquiries";
import { sendEmail, sendToOwner } from "@/lib/email/resend";
import { adminApplicationHTML, applicationConfirmationHTML } from "@/lib/email/templates";
import { LINKEDIN_PROBLEM, linkedInProfile } from "@/lib/linkedin";
import { RESUME_PROBLEM, isSafePdf } from "@/lib/resume";

export const runtime = "nodejs";

const text = (max: number) => z.string().trim().max(max).optional().default("");

const schema = z.object({
  full_name: z.string({ required_error: "Please enter your name." }).trim().min(2, "Please enter your name.").max(120),
  email: z.string({ required_error: "Please enter your email." }).trim().email("Please check the email address.").max(200),
  phone: text(40),
  location: text(120),
  highest_education: text(80),
  university: text(160),
  program: text(160),
  subjects: z.array(z.string().max(60), { required_error: "Pick at least one subject." }).min(1, "Pick at least one subject.").max(12),
  grade_levels: z.array(z.string().max(60), { required_error: "Pick at least one grade level." }).min(1, "Pick at least one grade level.").max(6),
  // Arrives as text because the form is sent as form data.
  years_experience: z.coerce.number().catch(0).transform((n) => Math.min(70, Math.max(0, Math.round(n || 0)))),
  availability: text(500),
  linkedin: text(500).transform((value, ctx) => {
    if (!value) return "";
    const profile = linkedInProfile(value);
    if (!profile) ctx.addIssue({ code: z.ZodIssueCode.custom, message: LINKEDIN_PROBLEM });
    return profile ?? "";
  }),
  // Hidden from people. Only spam bots fill it in.
  website: z.string().optional().default("")
});

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "Please check the form." }, { status: 400 });

  const { resume, ...fields } = Object.fromEntries(form);
  const parsed = schema.safeParse({ ...fields, subjects: form.getAll("subjects"), grade_levels: form.getAll("grade_levels") });
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true });

  // Browsers send an empty file when nothing was chosen.
  let pdf: Buffer | null = null;
  if (resume instanceof File && resume.size > 0) {
    pdf = Buffer.from(await resume.arrayBuffer());
    if (!isSafePdf(pdf)) return NextResponse.json({ error: RESUME_PROBLEM }, { status: 400 });
  }

  const delivered = await deliverEnquiry({
    label: "applications",
    save: (db) => {
      db.applications.unshift({
        id: newId("app"),
        name: data.full_name,
        email: data.email,
        phone: data.phone || null,
        location: data.location || null,
        education: data.highest_education || null,
        university: data.university || null,
        program: data.program || null,
        subjects: data.subjects.join(", "),
        gradeLevels: data.grade_levels.join(", "),
        yearsExperience: data.years_experience,
        availability: data.availability || null,
        linkedin: data.linkedin || null,
        status: "new",
        createdAt: new Date().toISOString()
      });
    },
    notify: () =>
      sendToOwner({
        subject: `Tutor application: ${data.full_name} (${data.subjects.join(", ")})`,
        html: adminApplicationHTML({ ...data, resume: pdf ? "Attached" : "Not sent" }),
        replyTo: data.email,
        // Named by us, so nothing odd in the applicant's own file name reaches the inbox.
        attachments: pdf ? [{ filename: "resume.pdf", content: pdf.toString("base64") }] : undefined
      }),
    confirm: () =>
      sendEmail({
        to: data.email,
        subject: "We have your application | PAL's Academy",
        html: applicationConfirmationHTML(data.full_name)
      })
  });

  return delivered
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "not_delivered" }, { status: 502 });
}
