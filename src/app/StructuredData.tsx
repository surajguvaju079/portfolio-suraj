import { profile, projects, skillGroups } from "@/lib/portfolio";
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${profile.website}/#person`,
        name: profile.name,
        url: profile.website,
        jobTitle: profile.role,
        email: `mailto:${profile.email}`,
        sameAs: [profile.github, profile.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kathmandu",
          addressCountry: "NP",
        },
        knowsAbout: skillGroups.flatMap((g) => g.items.split(", ")),
      },
      {
        "@type": "WebSite",
        "@id": `${profile.website}/#website`,
        name: "Suraj Guvaju · Software Engineer",
        url: profile.website,
        author: { "@id": `${profile.website}/#person` },
      },
      {
        "@type": "ItemList",
        name: "Engineering projects",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: `${profile.website}/work/${p.slug}`,
        })),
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
