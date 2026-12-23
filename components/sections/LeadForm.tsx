"use client";

import { useState } from "react";
import FormSent from "@/components/sections/FormSent";
import Choices from "@/components/ui/Choices";
import PhoneLink from "@/components/ui/PhoneLink";
import { EMAIL } from "@/lib/site";

const grades = ["Grade 9", "Grade 10", "Grade 11", "Grade 12", "First-year university"];
const subjects = ["Math", "Chemistry", "Physics", "Biology", "Statistics", "Computer science", "French"];

type Status = "idle" | "sending" | "sent" | "failed";

export default function LeadForm({ source = "contact" }: { source?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);
  const [emailLink, setEmailLink] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const payload = {
      full_name: get("full_name"),
      email: get("email"),
      phone: get("phone"),
      student_grade: get("student_grade"),
      subjects: fd.getAll("subjects").map(String),
      goals: get("goals"),
      website: get("website"),
      source
    };

    setStatus("sending");
    setProblem(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) return setStatus("sent");
      if (res.status === 400) {
        const { error } = await res.json().catch(() => ({ error: "" }));
        setProblem(error || "Please check the form and try again.");
        return setStatus("idle");
      }
    } catch {
      // Offline or the server is down. Handled the same way as a failed send.
    }
    // Nobody has been told about this enquiry, so hand the visitor a way to reach
    // us that doesn't depend on this website: their own email app, already filled in.
    const body = [
      `Name: ${payload.full_name}`,
      `Phone: ${payload.phone}`,
      `Grade: ${payload.student_grade}`,
      `Subjects: ${payload.subjects.join(", ")}`,
      "",
      payload.goals
    ].join("\n");
    setEmailLink(`mailto:${EMAIL}?subject=${encodeURIComponent("Tutoring request")}&body=${encodeURIComponent(body)}`);
    setStatus("failed");
  }

  if (status === "sent") {
    return (
      <FormSent title="Thanks. We have your request.">
        We will call or email you within 24 hours. If you would rather not wait, call{" "}
        <PhoneLink plain className="link whitespace-nowrap" />.
      </FormSent>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="field-label">Your name</label>
          <input id="lead-name" name="full_name" className="field" required minLength={2} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="lead-phone" className="field-label">
            Phone <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <input id="lead-phone" name="phone" type="tel" className="field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="lead-email" className="field-label">Email</label>
          <input id="lead-email" name="email" type="email" className="field" required autoComplete="email" />
        </div>
        <div>
          <label htmlFor="lead-grade" className="field-label">Student&rsquo;s grade</label>
          <select id="lead-grade" name="student_grade" className="field" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {grades.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Subjects</legend>
        <Choices name="subjects" options={subjects} />
      </fieldset>

      <div>
        <label htmlFor="lead-goals" className="field-label">
          What do you need help with? <span className="font-normal text-ink-500">(optional)</span>
        </label>
        <textarea
          id="lead-goals"
          name="goals"
          rows={4}
          className="field resize-y"
          placeholder="For example: SCH4U, equilibrium unit, test on the 14th"
        />
      </div>

      {/* Hidden from people and screen readers. Bots that fill it in are ignored. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">
        {problem && <p className="font-bold text-clay-700">{problem}</p>}
        {status === "failed" && (
          <div className="rounded-[3px] border-2 border-clay-600 p-4">
            <p className="font-bold">Your request did not go through.</p>
            <p className="mt-1 text-ink-700">
              Please call{" "}
              <PhoneLink plain className="link whitespace-nowrap" />, or{" "}
              <a href={emailLink} className="link">send the same details by email</a>.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send request"}
        </button>
        <p className="text-base text-ink-600">We reply within 24 hours.</p>
      </div>
    </form>
  );
}
