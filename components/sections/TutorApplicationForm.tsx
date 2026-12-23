"use client";

import { useState } from "react";
import FormSent from "@/components/sections/FormSent";
import Choices from "@/components/ui/Choices";
import PhoneLink from "@/components/ui/PhoneLink";
import { RESUME_HELP, RESUME_MAX_BYTES, RESUME_PROBLEM } from "@/lib/resume";
import { EMAIL } from "@/lib/site";

const subjects = [
  "Math", "Calculus", "Statistics", "Chemistry", "Physics", "Biology", "French", "Computer science"
];
const grades = ["Grade 9 and 10", "Grade 11 and 12", "First-year university"];
const educations = [
  "Bachelor’s, in progress", "Bachelor’s degree", "Master’s, in progress", "Master’s degree", "PhD, in progress", "PhD"
];

type Status = "idle" | "sending" | "sent" | "failed";

const optional = <span className="font-normal text-ink-600">(optional)</span>;
const emailHref = `mailto:${EMAIL}?subject=Tutor%20application`;

export default function TutorApplicationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    const resume = body.get("resume");
    // Go by the name as well, because some computers don't say what type a PDF is.
    if (resume instanceof File && resume.size > 0) {
      const isPdf = resume.type === "application/pdf" || /\.pdf$/i.test(resume.name);
      if (!isPdf || resume.size > RESUME_MAX_BYTES) return setProblem(RESUME_PROBLEM);
    }

    setStatus("sending");
    setProblem(null);
    try {
      const res = await fetch("/api/applications", { method: "POST", body });
      if (res.ok) return setStatus("sent");
      if (res.status === 400) {
        const { error } = await res.json().catch(() => ({ error: "" }));
        setProblem(error || "Please check the form and try again.");
        return setStatus("idle");
      }
    } catch {
      // Offline or the server is down. Handled the same way as a failed send.
    }
    setStatus("failed");
  }

  if (status === "sent") {
    return (
      <FormSent title="Thanks. We have your application.">
        If your subjects match what our students need, we&rsquo;ll contact you within 7 business days.
      </FormSent>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ta-name" className="field-label">Your name</label>
          <input id="ta-name" name="full_name" className="field" required minLength={2} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="ta-email" className="field-label">Email</label>
          <input id="ta-email" name="email" type="email" className="field" required autoComplete="email" />
        </div>
        <div>
          <label htmlFor="ta-phone" className="field-label">Phone {optional}</label>
          <input id="ta-phone" name="phone" type="tel" className="field" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="ta-location" className="field-label">City {optional}</label>
          <input id="ta-location" name="location" className="field" autoComplete="address-level2" />
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Subjects you can teach</legend>
        <Choices name="subjects" options={subjects} />
      </fieldset>
      <fieldset>
        <legend className="field-label">Grades you can teach</legend>
        <Choices name="grade_levels" options={grades} />
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ta-education" className="field-label">Education</label>
          <select id="ta-education" name="highest_education" className="field" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {educations.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ta-university" className="field-label">University {optional}</label>
          <input id="ta-university" name="university" className="field" />
        </div>
        <div>
          <label htmlFor="ta-program" className="field-label">Program {optional}</label>
          <input id="ta-program" name="program" className="field" />
        </div>
        <div>
          <label htmlFor="ta-years" className="field-label">Years of tutoring {optional}</label>
          <input id="ta-years" name="years_experience" type="number" min={0} max={70} inputMode="numeric" className="field" />
        </div>
      </div>

      <div>
        <label htmlFor="ta-availability" className="field-label">When can you teach?</label>
        <input
          id="ta-availability"
          name="availability"
          className="field"
          required
          placeholder="Weekdays after 5, Sundays"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ta-resume" className="field-label">Resume {optional}</label>
          <input
            id="ta-resume"
            name="resume"
            type="file"
            accept="application/pdf,.pdf"
            aria-describedby="ta-resume-help"
            className="field py-[0.45rem] pl-2 text-base file:mr-3 file:min-h-[2.2rem] file:cursor-pointer file:rounded-[2px] file:border-0 file:bg-ink-800 file:px-3.5 file:font-bold file:text-paper hover:file:bg-ink-700"
          />
          <p id="ta-resume-help" className="mt-1.5 text-base text-ink-600">
            {RESUME_HELP}. You can also{" "}
            <a href={emailHref} className="underline decoration-clay-600 underline-offset-4 hover:text-clay-700">
              email it to us
            </a>
            .
          </p>
        </div>
        <div>
          <label htmlFor="ta-linkedin" className="field-label">LinkedIn {optional}</label>
          <input id="ta-linkedin" name="linkedin" inputMode="url" className="field" placeholder="linkedin.com/in/your-name" />
        </div>
      </div>

      {/* Hidden from people and screen readers. Bots that fill it in are ignored. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ta-website">Website</label>
        <input id="ta-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">
        {problem && <p className="font-bold text-clay-700">{problem}</p>}
        {status === "failed" && (
          <div className="rounded-[3px] border-2 border-clay-600 p-4">
            <p className="font-bold">Your application did not go through.</p>
            <p className="mt-1 text-ink-700">
              Nothing you typed has been lost. Try again in a minute, email it to{" "}
              <a href={emailHref} className="link break-words">{EMAIL}</a>, or call{" "}
              <PhoneLink plain className="link whitespace-nowrap" />.
            </p>
          </div>
        )}
      </div>

      <div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send application"}
        </button>
      </div>
    </form>
  );
}
