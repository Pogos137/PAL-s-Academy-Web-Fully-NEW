export const LINKEDIN_PROBLEM = "Please check the LinkedIn address. It should look like linkedin.com/in/your-name.";

/**
 * The address of a LinkedIn profile, or null for anything else. It is rebuilt from the profile
 * name alone, so the link in the email to us can only ever open linkedin.com.
 */
export function linkedInProfile(value: string): string | null {
  const match = value
    .trim()
    .match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/in\/((?:[\p{L}\p{N}_-]|%[0-9a-f]{2}){3,100})(?:[/?#].*)?$/iu);
  return match ? `https://www.linkedin.com/in/${match[1]}` : null;
}
