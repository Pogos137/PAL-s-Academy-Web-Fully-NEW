const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

const wrap = (inner: string) => `
<div style="font-family:${FONT};background:#ECE5D6;padding:32px 16px;color:#262620;">
  <div style="max-width:560px;margin:0 auto;background:#FFFDF9;border-radius:3px;overflow:hidden;">
    <div style="background:#262620;color:#F7F4ED;font-size:18px;font-weight:700;padding:18px 28px;">PAL's Academy</div>
    <div style="padding:28px;">${inner}</div>
    <div style="border-top:1px solid #D8CEB9;padding:18px 28px;font-size:14px;color:#575043;">
      (437) 777-4828 &nbsp;|&nbsp; palseduacademy@gmail.com
    </div>
  </div>
</div>`;

const h = (text: string) => `<h1 style="font-size:22px;line-height:1.3;margin:0 0 14px;">${text}</h1>`;
const p = (text: string) => `<p style="font-size:16px;line-height:1.6;margin:0 0 14px;">${text}</p>`;

/** A two-column table of whatever the sender filled in. Blank answers are left out. */
function details(rows: [label: string, value: unknown][]) {
  const body = rows
    .map(([label, value]) => [label, Array.isArray(value) ? value.join(", ") : String(value ?? "").trim()] as const)
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;font-weight:700;vertical-align:top;white-space:nowrap;">${label}</td>` +
        `<td style="padding:8px 0;vertical-align:top;white-space:pre-wrap;">${escapeHtml(value)}</td></tr>`
    )
    .join("");
  return `<table style="border-collapse:collapse;font-size:16px;line-height:1.5;">${body}</table>`;
}

export function leadConfirmationHTML(name: string) {
  return wrap(
    h(`Thanks, ${escapeHtml(name)}. We have your request.`) +
      p("We will call or email you within 24 hours to talk about the course and arrange a tutor.") +
      p("If you would rather not wait, call us at (437) 777-4828 or reply to this email.")
  );
}

export function adminLeadHTML(data: Record<string, unknown>) {
  return wrap(
    h("New enquiry from the website") +
      details([
        ["Name", data.full_name],
        ["Phone", data.phone],
        ["Email", data.email],
        ["Grade", data.student_grade],
        ["Subjects", data.subjects],
        ["Message", data.goals],
        ["Sent from", data.source]
      ]) +
      `<p style="font-size:14px;color:#575043;margin:18px 0 0;">Reply to this email to write to them directly.</p>`
  );
}

export function applicationConfirmationHTML(name: string) {
  return wrap(
    h(`Thanks, ${escapeHtml(name)}. We have your application.`) +
      p("If your subjects match what our students need, we will contact you within 7 business days to arrange an interview.")
  );
}

export function adminApplicationHTML(data: Record<string, unknown>) {
  return wrap(
    h("New tutor application") +
      details([
        ["Name", data.full_name],
        ["Phone", data.phone],
        ["Email", data.email],
        ["Location", data.location],
        ["Subjects", data.subjects],
        ["Grades", data.grade_levels],
        ["Education", data.highest_education],
        ["University", data.university],
        ["Program", data.program],
        ["Years teaching", data.years_experience],
        ["Availability", data.availability],
        ["Resume", data.resume],
        ["LinkedIn", data.linkedin]
      ])
  );
}

export function accountApprovedHTML(name: string) {
  return wrap(
    h(`Your account is ready, ${escapeHtml(name)}.`) +
      p("You can now sign in to the student portal to see your classes, assignments and messages.")
  );
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
