import type { Page } from "./types";

export const SITE = "https://schriftgenerato.io";

export function canonicalFor(slug: string): string {
  return slug ? `${SITE}/${slug}/` : `${SITE}/`;
}

export function buildGraph(page: Page, canonical: string): { "@context": string; "@graph": Record<string, unknown>[] } {
  const crumbs = [{ name: "Start", item: `${SITE}/` }];
  if (page.slug) crumbs.push({ name: page.crumb, item: canonical });

  const graph: Record<string, unknown>[] = [];
  if (page.kind === "generator") {
    graph.push({
      "@type": "WebApplication",
      name: page.h1,
      url: canonical,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      inLanguage: "de-DE",
      description: page.description,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    });
  } else {
    graph.push({
      "@type": "WebPage",
      name: page.h1,
      url: canonical,
      inLanguage: "de-DE",
      description: page.description,
    });
  }

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  });

  if (page.faqs && page.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
