import type { Metadata } from "next";
import { siteUrl } from "@/lib/utils";

export const SITE_NAME = "PAL's Academy";

// The 1200×630 card shown when a page is shared. metadataBase makes the URL absolute.
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "PAL's Academy: online tutoring for Grade 9 to 12 and first-year university in the GTA"
} as const;

type PageMetaInput = {
  /** The page's own part of the title, e.g. "About". " | PAL's Academy" (16
   *  characters) is added to it, so keep this to about 44. */
  title: string;
  /** 120 to 155 characters. Say what the page offers and end with the phone number. */
  description: string;
  /** Absolute path for this route, e.g. "/about". Used for canonical + og:url. */
  path: string;
  /** Optional override for the social (og/twitter) description. When omitted,
   *  the meta `description` is reused. */
  ogDescription?: string;
};

/**
 * Per-page metadata with its own canonical, og:url, og:title and twitter:title.
 * Every page shares the card at /og.png.
 */
export function buildMetadata({ title, description, path, ogDescription = description }: PageMetaInput): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: socialTitle,
      description: ogDescription,
      url: siteUrl(path),
      siteName: SITE_NAME,
      locale: "en_CA",
      images: [OG_IMAGE]
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: ogDescription,
      images: [OG_IMAGE.url]
    }
  };
}
