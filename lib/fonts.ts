import localFont from "next/font/local";
import { STIX_Two_Text } from "next/font/google";

// PAL's own typeface. Two weights carry the whole site: regular for text, bold for
// headings, labels and buttons. The licence is in fonts/OFL.txt and has to stay
// next to the font files.
export const sans = localFont({
  src: [
    { path: "../fonts/PALsAcademySans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/PALsAcademySans-Bold.woff2", weight: "500 900", style: "normal" }
  ],
  variable: "--font-sans",
  display: "swap"
});

// Only for equations in the worked questions, so it is never preloaded.
export const math = STIX_Two_Text({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-math",
  display: "swap",
  preload: false
});
