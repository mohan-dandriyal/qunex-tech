import type { Metadata } from "next";
import { PageBannerData, PageData, SeoData, SiteData } from "@/types/template.type";
import { formatCopy } from "./copy";

export const pagePaths = Object.keys(SeoData).map((key) => key === "home" ? "/" : `/${key}`);

function hasKey<T extends object>(object: T, key: PropertyKey): key is keyof T {
  return Object.hasOwn(object, key);
}

function getPageKey(path: string) {
  const key = path === "/" ? "home" : path.slice(1);
  if (!hasKey(PageData, key)) throw new Error(`Missing page configuration for ${path}`);
  return key;
}

export function pageMeta(path: string) {
  const page = PageData[getPageKey(path)];
  const banner = page.components.find(({ key }) => key === "PageBanner")?.component;
  if (!banner || !hasKey(PageBannerData, banner)) {
    throw new Error(`Missing page banner for ${path}`);
  }
  return PageBannerData[banner];
}

export function getTitleTemplate() {
  return formatCopy(SiteData.titleTemplate, { siteName: SiteData.siteName });
}

export function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  return url && URL.canParse(url) ? new URL(url).origin : "http://localhost:3000";
}

export function buildMetadata(path: string, title: string, description: string, image: string, article = false): Metadata {
  const canonical = new URL(path, getSiteUrl()).href;
  return {
    title: path === "/" ? { absolute: SiteData.title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: path === "/" ? SiteData.title : getTitleTemplate().replace("%s", () => title),
      description,
      url: canonical,
      images: [{ url: image }],
      type: article ? "article" : "website",
    },
  };
}

export function getMetadata(path: string): Metadata {
  const key = getPageKey(path);
  const banner = pageMeta(path);
  const seo = hasKey(SeoData, key) ? SeoData[key] : banner;
  return buildMetadata(path, seo.title, seo.description, banner.image);
}
