import { ArticlesData } from "@/types/template.type";
import { buildMetadata } from "@/components/common/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogDetail } from "@/components/sections/Blog";

export function generateStaticParams() {
  return ArticlesData.posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = ArticlesData.posts.find((entry) => entry.slug === slug);
  return item ? buildMetadata(`/blog/${slug}`, item.title, item.excerpt, item.image, true) : {};
}

/** The slug is read inside Suspense so the route's shared shell stays instant. */
async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogDetail slug={slug} />;
}

export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="qt-page-title" aria-hidden="true" />}>
      <Content params={params} />
    </Suspense>
  );
}
