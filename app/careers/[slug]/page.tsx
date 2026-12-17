import { SiteData, CareersData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { JobDetail } from "@/components/sections/Company";

export function generateStaticParams() {
  return CareersData.jobs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = CareersData.jobs.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/careers/${slug}`, item.title, item.summary, SiteData.images.studio, false) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <JobDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/careers/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
