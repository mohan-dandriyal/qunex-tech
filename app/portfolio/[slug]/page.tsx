import { ProjectsData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectDetail } from "@/components/sections/Portfolio";

export function generateStaticParams() {
  return ProjectsData.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = ProjectsData.projects.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/portfolio/${slug}`, item.title, item.summary, item.image, false) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
