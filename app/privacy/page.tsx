import LegalPage, { type LegalSection } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How PAL's Academy collects, uses, stores and protects the personal information of students, parents and tutors under Canadian privacy law (PIPEDA).",
  path: "/privacy"
});

const sections: LegalSection[] = [
  {
    h: "Who we are",
    p: [
      "PAL's Academy (“we,” “us” or “our”) is a private tutoring service in the Greater Toronto Area. This policy explains how we handle personal information collected through our website, our student portal and our tutoring services.",
      "You can write to us at any time at palseduacademy@gmail.com with questions about this policy or your information."
    ]
  },
  {
    h: "Information we collect",
    p: ["We only collect what we need to provide tutoring and run the business. This includes:"],
    list: [
      "Contact details you give us: name, email address and phone number.",
      "Tutoring details: the student's grade, subjects, and anything you tell us about what they need help with.",
      "Portal account data, if you have an account: your name, email, hashed password, role (student, parent, tutor or admin) and approval status.",
      "Learning activity: classes, assignments, submissions and messages created inside the student portal.",
      "Tutor applications: education, experience, availability, and your resume if you attach one. A resume sent through the website is emailed to us. The website does not keep a copy.",
      "Basic technical data: standard server logs needed to keep the site secure and working."
    ]
  },
  {
    h: "How we use it",
    p: ["We use personal information to:"],
    list: [
      "Reply to your request, and schedule and deliver lessons.",
      "Match students with tutors, and review tutor applications.",
      "Run the student portal, including classes, assignments, deadlines and messages.",
      "Send service messages such as confirmations, reminders and progress notes.",
      "Process payments and keep accurate billing records.",
      "Protect the security of our service."
    ]
  },
  {
    h: "Children and student privacy",
    p: [
      "Many of our students are minors. Where a student is a minor, a parent or guardian arranges the tutoring and consents to the student taking part. Parents may ask to see, correct or delete their child's information at any time by contacting us.",
      "We never sell student information, and we do not use student data for advertising."
    ]
  },
  {
    h: "How we share information",
    p: ["We do not sell personal information. We share it only as needed to run the service:"],
    list: [
      "With the tutor assigned to a student, limited to what is needed to teach.",
      "With service providers who process data for us, for example video lessons, email delivery, website hosting and data storage. Some of them may store information outside Canada.",
      "When required by law, or to protect the rights, safety and property of our students, our tutors or PAL's Academy."
    ]
  },
  {
    h: "How we protect it",
    p: [
      "Portal passwords are stored only as salted hashes, never in plain text. Access to student records is limited to the assigned tutor and our administrators. We use administrative and technical safeguards that suit the sensitivity of the information.",
      "No system is perfectly secure, but we limit what we collect and who can see it."
    ]
  },
  {
    h: "How long we keep it",
    p: [
      "We keep personal information for as long as you have an active relationship with us, and afterward only as long as needed for legitimate business or legal purposes. You may ask us to delete your information at any time."
    ]
  },
  {
    h: "Your choices and rights",
    p: [
      "Under Canadian privacy law, including PIPEDA, you may ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. You can also unsubscribe from non-essential emails at any time. To make a request, email palseduacademy@gmail.com and we will respond within a reasonable time."
    ]
  },
  {
    h: "Changes to this policy",
    p: [
      "We may update this policy from time to time. When we do, we will change the effective date above. We will tell you about important changes by email where appropriate. You can also read our [terms of service](/terms)."
    ]
  }
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we collect, why we need it, and who can see it. We never sell personal information."
      effective={{ iso: "2026-12-23", label: "December 23, 2026" }}
      sections={sections}
    />
  );
}
