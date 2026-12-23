import { siteUrl, socialProfiles } from "@/data/site";

// Site-wide Organization + WebSite structured data, rendered once in the <head> of the root layout.
// The WebSite `name` is what Google Search can show as the site name, so it is "OrmiTech" (no ".com").
export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "OrmiTech",
        alternateName: ["OrmiTech IT", "OrmiTechIT"],
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/ormitech-logo.webp`,
        },
        sameAs: [
          ...socialProfiles,
          "https://www.g2.com/products/ormitech/reviews",
          "https://www.crunchbase.com/organization/ormitech",
          "https://launchpad.scienceofapps.com/p/ormitech",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "OrmiTech",
        alternateName: "OrmiTech IT",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#software`,
        name: "OrmiTech",
        alternateName: "OrmiTech IT",
        url: `${siteUrl}/`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "AI-powered customer communication platform that brings Facebook, Instagram, WhatsApp and website chat into one shared inbox, answers routine questions with AI and hands conversations to a team.",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
