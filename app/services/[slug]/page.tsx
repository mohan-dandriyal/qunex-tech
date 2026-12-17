import { ServicesData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ServiceDetail } from "@/components/sections/Services";

export function generateStaticParams() {
  return ServicesData.services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = ServicesData.services.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/services/${slug}`, item.title, item.text, item.image, false) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
