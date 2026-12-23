import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms for PAL's Academy tutoring: packages and payment, scheduling, rescheduling with 48 hours' notice, and use of the student portal.",
  path: "/terms"
});

const sections: LegalSection[] = [
  {
    h: "Agreement to these terms",
    p: [
      "These Terms of Service (“Terms”) govern your use of the PAL's Academy website and student portal, and the tutoring services we provide. By requesting tutoring, creating a portal account or using our services, you agree to these Terms. If you are arranging tutoring for a student who is a minor, you do so as their parent or guardian and accept these Terms on their behalf."
    ]
  },
  {
    h: "Our services",
    p: [
      "PAL's Academy provides private tutoring for students in Grade 9 to 12 and first-year university. Lessons are live and online, one-on-one or in a small group. We match each student with a tutor.",
      "We do not guarantee any specific grade or score. Results depend on many things, including the student's effort and attendance."
    ]
  },
  {
    h: "Getting started",
    p: [
      "Contacting us is free and carries no obligation. Tutoring begins once you have chosen a package and the first payment is confirmed. We aim to match a tutor within 48 hours of enrolment."
    ]
  },
  {
    h: "Fees and payment",
    p: [
      "Packages are quoted individually, in Canadian dollars, so the plan can fit the student. We confirm your quote in writing before you commit to anything.",
      "Tutoring packages are billed in full before the first session, by Interac e-Transfer. That is the only payment method we accept. No sessions are scheduled until payment is confirmed.",
      "Optional PAL's Plus add-ons are billed month to month and may be paused or removed at any time. Fees may change with reasonable notice. Changes never affect a package or period you have already paid for."
    ]
  },
  {
    h: "Scheduling, rescheduling and cancellation",
    list: [
      "Sessions follow a weekly schedule agreed with your tutor.",
      "Rescheduling is free with at least 48 hours' notice. With less than 48 hours' notice, that week's session is forfeited.",
      "Families with the Flex Reschedule add-on may reschedule with as little as 12 hours' notice, up to twice per month.",
      "Tutoring packages do not renew automatically. Once your sessions are used, you choose whether to start another package. PAL's Plus add-ons can be cancelled before their next monthly charge."
    ]
  },
  {
    h: "Student portal accounts",
    p: [
      "Where the student portal is offered, access is granted after approval by an administrator. You are responsible for keeping your login details confidential and for all activity under your account. Tell us right away if you suspect unauthorized use.",
      "We may suspend or remove accounts that are shared improperly, used for abusive or unlawful purposes, or used in a way that breaks these Terms."
    ]
  },
  {
    h: "Acceptable use and conduct",
    p: [
      "We expect a respectful learning environment. You agree not to harass tutors or other members, share another member's private information, disrupt sessions, or use the portal or messaging tools for anything unlawful, abusive or unrelated to tutoring. Content you submit to the portal must be your own work or properly attributed."
    ]
  },
  {
    h: "Intellectual property",
    p: [
      "Lesson materials, worksheets and resources we create remain the property of PAL's Academy or the relevant tutor, and are provided for the personal, educational use of enrolled students. They may not be resold or redistributed. Work a student submits remains the student's own."
    ]
  },
  {
    h: "Tutors",
    p: [
      "Tutors agree to act professionally and to keep student information confidential. Applying to tutor does not guarantee placement."
    ]
  },
  {
    h: "Limitation of liability",
    p: [
      "To the fullest extent permitted by law, PAL's Academy is not liable for indirect, incidental or consequential damages arising from the use of our services. Our total liability for any claim is limited to the amount you paid us for services in the month the claim arose."
    ]
  },
  {
    h: "Changes and governing law",
    p: [
      "We may update these Terms from time to time. The effective date above shows the current version, and continued use after a change means you accept it. These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there. You can also read our [privacy policy](/privacy)."
    ]
  }
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="The agreement that covers tutoring, scheduling, fees and use of the student portal."
      effective={{ iso: "2026-12-23", label: "December 23, 2026" }}
      sections={sections}
    />
  );
}
