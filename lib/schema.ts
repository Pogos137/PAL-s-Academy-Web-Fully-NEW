import { siteUrl } from "@/lib/utils";

// Structured data shared by the subject and city pages. City pages describe
// a Service with an area served. They are deliberately not LocalBusiness: lessons
// are online, so there is no address in those cities for anyone to visit.

type Node = Record<string, unknown>;

const provider = {
  "@type": "EducationalOrganization",
  "@id": siteUrl("/#organization"),
  name: "PAL's Academy",
  url: siteUrl("/")
};

/** Puts several nodes in one script tag. */
export function graph(...nodes: Node[]): Node {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map((n) => {
      const copy = { ...n };
      delete copy["@context"];
      return copy;
    })
  };
}

export function serviceNode(input: { name: string; serviceType: string; description: string; path: string; city?: string }): Node {
  return {
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: siteUrl(input.path),
    areaServed: input.city ? { "@type": "City", name: input.city } : "Greater Toronto Area",
    provider
  };
}

/** Pass the trail after "Home", ending with the current page. */
export function breadcrumbNode(trail: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: siteUrl(t.path)
    }))
  };
}
