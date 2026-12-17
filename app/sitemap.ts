import { OurTeamData, IndustriesData, ServicesData, ProjectsData, ArticlesData, CareersData } from "@/types/template.type";
import { pagePaths, getSiteUrl } from "@/components/common/metadata";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pagePaths,
    ...ServicesData.services.map((item) => `/services/${item.slug}`),
    ...IndustriesData.industries.map((item) => `/industries/${item.slug}`),
    ...ProjectsData.projects.map((item) => `/portfolio/${item.slug}`),
    ...ArticlesData.posts.map((item) => `/blog/${item.slug}`),
    ...CareersData.jobs.map((item) => `/careers/${item.slug}`),
    ...OurTeamData.members.map((item) => `/team/${item.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, getSiteUrl()).href }));
}
