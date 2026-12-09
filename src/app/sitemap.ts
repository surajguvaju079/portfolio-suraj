import { MetadataRoute } from "next";
import { profile, projects } from "@/lib/portfolio";
import { resumeRoles } from "@/lib/resumes";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/cv",
    ...resumeRoles.map((r) => `/cv/${r}`),
    ...projects.map((p) => `/work/${p.slug}`),
    "/ghosttag",
    "/ghosttag/privacy-policy",
    "/ghosttag/child-safety-standards",
    "/ghosttag/terms-of-service",
    "/ghosttag/community-guidelines",
    "/pocket-workshop/privacy-policy",
  ];
  return paths.map((path) => ({
    url: `${profile.website}${path}`,
    changeFrequency:
      path.includes("policy") ||
      path.includes("standards") ||
      path.includes("terms")
        ? "yearly"
        : "monthly",
    priority: path === "" ? 1 : path.startsWith("/work") ? 0.8 : 0.6,
  }));
}
