import { UiData as copy } from "@/types/template.type";
import Image from "next/image";
import Link from "next/link";
import { Particles } from "@/components/common/client";
import { reveal } from "@/components/common/motion";

export type Crumb = { label: string; url?: string };

/** Shared hero banner used across all inner pages. */
export default function InnerPageBanner({
  title,
  eyebrow,
  image,
  crumbs,
}: {
  title: string;
  eyebrow: string;
  image: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="qt-page-title">
      <Image className="qt-cover" src={image} alt="" fill sizes="100vw" preload />
      <Particles count={5} />
      <div className="qt-container">
        <p className="qt-page-title-eyebrow" {...reveal(0)}>{eyebrow}</p>
        <h1 {...reveal(100)}>{title}</h1>
        <nav aria-label={copy.labels.breadcrumb} {...reveal(200)}>
          <ol>
            <li><Link href={copy.links.home}>{copy.labels.home}</Link></li>
            {crumbs.map((entry) => (
              <li key={entry.label}>{entry.url ? <Link href={entry.url}>{entry.label}</Link> : <span aria-current="page">{entry.label}</span>}</li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
