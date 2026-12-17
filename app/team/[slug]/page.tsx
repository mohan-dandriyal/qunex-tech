import { OurTeamData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { TeamDetail } from "@/components/sections/Company";

export function generateStaticParams() {
  return OurTeamData.members.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = OurTeamData.members.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/team/${slug}`, `${item.name}, ${item.role}`, item.bio, item.image) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TeamDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/team/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
