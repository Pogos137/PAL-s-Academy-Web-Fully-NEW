/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "ui-avatars.com" }
    ]
  },
  async redirects() {
    return [
      // Shorter addresses for three city pages.
      { source: "/chemistry-tutoring-toronto", destination: "/tutoring/toronto/chemistry", permanent: true },
      { source: "/physics-tutoring-toronto", destination: "/tutoring/toronto/physics", permanent: true },
      { source: "/math-tutoring-mississauga", destination: "/tutoring/mississauga/math", permanent: true },
      // North York, Scarborough and Etobicoke are part of Toronto, so the Toronto page covers them.
      { source: "/tutoring/north-york", destination: "/tutoring/toronto", permanent: true },
      { source: "/tutoring/scarborough", destination: "/tutoring/toronto", permanent: true },
      { source: "/tutoring/etobicoke", destination: "/tutoring/toronto", permanent: true },
      // Pages removed in December 2026. Each address goes straight to the closest page
      // we still have, never to another redirect. Pages about things we don't offer (English,
      // university admissions) are left out on purpose: they answer 404, so search engines
      // drop them instead of keeping the old text.
      { source: "/tutoring", destination: "/", permanent: true },
      { source: "/booking", destination: "/contact", permanent: true },
      { source: "/how-it-works", destination: "/about", permanent: true },
      { source: "/testimonials", destination: "/about", permanent: true },
      { source: "/blog", destination: "/subjects", permanent: true },
      { source: "/blog/how-to-study-for-sch4u-chemistry", destination: "/subjects/sch4u-chemistry-tutoring", permanent: true },
      { source: "/blog/sch4u-vs-sph4u-which-is-harder", destination: "/subjects/sch4u-chemistry-tutoring", permanent: true },
      { source: "/blog/sph4u-physics-study-guide", destination: "/subjects/sph4u-physics-tutoring", permanent: true },
      { source: "/blog/sbi4u-biology-study-guide", destination: "/subjects/sbi4u-biology-tutoring", permanent: true },
      { source: "/blog/mhf4u-advanced-functions-study-guide", destination: "/subjects/advanced-functions-tutoring", permanent: true },
      { source: "/blog/mhf4u-vs-mcv4u-which-is-harder", destination: "/subjects/advanced-functions-tutoring", permanent: true },
      { source: "/blog/first-year-university-science-is-different", destination: "/subjects/university-chemistry-tutoring", permanent: true },
      { source: "/blog/online-tutoring-setup", destination: "/faq", permanent: true },
      { source: "/blog/does-online-tutoring-actually-work", destination: "/faq", permanent: true },
      { source: "/blog/why-grade-12-marks-drop", destination: "/subjects", permanent: true },
      // The share image used to be drawn on request at /og.
      { source: "/og", destination: "/og.png", permanent: true }
    ];
  },
  experimental: {
    // The admin console + portal must always show live data. By default Next's
    // in-browser Router Cache reuses a previously-rendered page for up to 30s on
    // client-side <Link> navigation — which made the Approvals page show a stale
    // "Nothing pending" view even though a new account was waiting. Setting the
    // dynamic stale time to 0 forces dynamically-rendered routes to refetch on
    // every navigation, so admin pages reflect the database immediately.
    staleTimes: {
      dynamic: 0
    }
  }
};

export default nextConfig;
