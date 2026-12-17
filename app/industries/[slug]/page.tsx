import { IndustriesData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { IndustryDetail } from "@/components/sections/Industries";

export function generateStaticParams() {
  return IndustriesData.industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = IndustriesData.industries.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/industries/${slug}`, item.title, item.summary, item.image, false) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <IndustryDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
