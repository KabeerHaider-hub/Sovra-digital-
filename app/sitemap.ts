import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", "/services", ...services.map((s) => `/services/${s.slug}`), "/about", "/portfolio", "/contact", "/audit", "/privacy", "/terms"];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/services") ? 0.8 : 0.6 }));
}
