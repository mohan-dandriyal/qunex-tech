import { getSiteUrl } from "@/components/common/metadata";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/"}, sitemap: getSiteUrl() + "/sitemap.xml" };
}
