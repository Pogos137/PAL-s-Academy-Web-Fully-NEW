import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { sans } from "@/lib/fonts";
import { OG_IMAGE } from "@/lib/seo";
import { SITE_URL, siteUrl } from "@/lib/utils";

// The homepage targets our own name first, and the GTA as a whole. "<Subject> tutoring"
// belongs to /subjects/<subject>, and "<subject> tutoring in <city>" belongs to
// /tutoring/<city>/<subject>. When this title chased those terms too, it competed
// with its own pages and none of them ranked.
const TITLE = "PAL's Academy | High School & University Tutoring in the GTA";
const DESCRIPTION =
  "PAL's Academy is a tutoring agency for Toronto and GTA students, Grade 9 to first-year university. Math, science, French and more. (437) 777-4828.";

export const viewport: Viewport = {
  themeColor: "#F7F4ED",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | PAL's Academy" },
  description: DESCRIPTION,
  authors: [{ name: "PAL's Academy" }],
  applicationName: "PAL's Academy",
  // These files live in public/ so their addresses never change. Google Search can't read
  // SVG icons and asks for one larger than 48x48, so it gets icon-192.png: the square logo,
  // which still looks right cut to a circle. Browser tabs use the SVG or the .ico.
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" }
    ],
    apple: { url: "/apple-icon.png", type: "image/png", sizes: "180x180" }
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: siteUrl("/"),
    siteName: "PAL's Academy",
    locale: "en_CA",
    images: [OG_IMAGE]
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
  // The token from Search Console's "HTML tag" method. Left out when unset.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined
};

const service = (name: string, description: string) => ({
  "@type": "Offer",
  url: siteUrl("/contact"),
  itemOffered: { "@type": "Service", name, description }
});

// Facts only. No founding date, ratings or student counts until they can be backed up.
const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl("/#website"),
      name: "PAL's Academy",
      alternateName: ["PALs Academy", "PAL Academy"],
      url: siteUrl("/"),
      publisher: { "@id": siteUrl("/#organization") }
    },
    {
      "@type": "EducationalOrganization",
      "@id": siteUrl("/#organization"),
      name: "PAL's Academy",
      alternateName: "PALs Academy",
      url: siteUrl("/"),
      logo: siteUrl("/logo-mark-500.png"),
      image: siteUrl("/og.png"),
      email: "palseduacademy@gmail.com",
      telephone: "+14377774828",
      description:
        "Online tutoring agency for Grade 9 to 12 and first-year university students in the Greater Toronto Area.",
      address: { "@type": "PostalAddress", addressLocality: "Toronto", addressRegion: "ON", addressCountry: "CA" },
      areaServed: ["Toronto", "Mississauga", "Vaughan", "Markham", "Brampton"].map((name) => ({ "@type": "City", name })),
      knowsAbout: [
        "Mathematics", "Science", "Chemistry", "Physics", "Biology", "Statistics", "French", "Computer science",
        "MTH1W", "SNC1W", "SNC2D", "MHF4U", "MCV4U", "MDM4U", "SCH4U", "SPH4U", "SBI4U",
        "First-year university math", "First-year university chemistry", "First-year university physics"
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+14377774828",
        email: "palseduacademy@gmail.com",
        areaServed: "CA",
        availableLanguage: "English"
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tutoring",
        itemListElement: [
          service("One-on-one tutoring", "Weekly 60-minute online lessons with one tutor, following the student's own course."),
          service("PAL's Circle small-group tutoring", "Weekly online lessons for three or four students in the same grade and subject.")
        ]
      }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={sans.variable}>
      <body className="min-h-screen bg-paper text-ink-800 antialiased">
        <SiteChrome>{children}</SiteChrome>
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
