import type { Metadata, MetadataRoute } from "next";

import { engagements } from "@/content/engagements";
import { site } from "@/lib/site";

const googleVerification = "FwBV-RYHTG11eaF4wcYuY57b6EKKNgn0o_ImqJ94UKU";

export const indexablePaths = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/process", changeFrequency: "monthly", priority: 0.6 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/start", changeFrequency: "monthly", priority: 0.6 },
] as const satisfies ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}>;

export function absoluteUrl(path = "/") {
  if (path === "/") return site.url;
  return `${site.url}${path}`;
}

type IndexablePath = (typeof indexablePaths)[number]["path"];

const socialImageAlt = `${site.name} — ${site.tagline}`;

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: IndexablePath;
  title: string;
  description: string;
}): Metadata {
  const resolvedTitle =
    path === "/" ? { absolute: title } : { absolute: `${title} — ${site.name}` };
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: socialImageAlt,
  };

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      title: resolvedTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export function organizationJsonLd() {
  const organizationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": organizationId,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: absoluteUrl("/brand/miqode-mark-2048.png"),
        image: absoluteUrl("/opengraph-image"),
        email: site.email,
        telephone: site.phone,
        description: site.description,
        slogan: site.tagline,
        foundingDate: String(site.founder.foundedYear),
        founder: {
          "@type": "Person",
          name: site.founder.name,
          jobTitle: "Founder",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: site.address.city },
          { "@type": "Country", name: "India" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          telephone: site.phone,
          areaServed: "IN",
          availableLanguage: "English",
        },
        serviceType: [
          "AI engineering",
          "AI integration",
          "Workflow automation",
          "SaaS development",
          "Custom business software",
          "API and backend engineering",
          "Cloud applications",
          "Dedicated engineering support",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engagements",
          itemListElement: [
            ...engagements.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: item.title,
                description: item.problem,
              },
            })),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };
}
