// The rules for a resume attached to a tutor application. The form uses them to warn
// people before they send, and the API checks again because a form can be bypassed.

/** Vercel turns away requests over 4.5 MB, so this leaves room for the rest of the form. */
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;

export const RESUME_HELP = "PDF, up to 4 MB";
export const RESUME_PROBLEM = "Please attach your resume as a PDF under 4 MB, or email it to us.";

/**
 * True for a plain PDF. The file name proves nothing, so this looks at the contents:
 * they have to start the way a PDF does. Files that would run a script, start a program
 * or carry another file inside are refused, since no resume needs to.
 */
export function isSafePdf(bytes: Uint8Array): boolean {
  if (bytes.length === 0 || bytes.length > RESUME_MAX_BYTES) return false;
  const text = new TextDecoder("latin1").decode(bytes);
  return text.startsWith("%PDF-") && !/\/(JavaScript|Launch|EmbeddedFiles?)\b/.test(text);
}
