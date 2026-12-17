import { ServicesData, FooterData, UiData as copy } from "@/types/template.type";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuCheck, LuHeadset, LuMail, LuPhone } from "react-icons/lu";
import type { Intro, QA } from "@/types/template.type";
import { Particles } from "@/components/common/client";
import { Eyebrow, SplitTitle, reveal } from "@/components/common/motion";

export type Crumb = { label: string; url?: string };

/** Page title banner with breadcrumb (page-title-section). */
export function Banner({ title, eyebrow, image, crumbs }: { title: string; eyebrow: string; image: string; crumbs: Crumb[] }) {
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

export function Widget({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="qt-widget" {...reveal(100)}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

/** Dark sidebar list of all services, current one highlighted. */
export function ServiceMenu({ current }: { current?: string }) {
  return (
    <Widget title={copy.shared.ourServices}>
      <ul className="qt-category-list">
        {ServicesData.services.map((service) => (
          <li key={service.slug} className={service.slug === current ? "is-active" : ""}>
            <Link href={`/services/${service.slug}`} aria-current={service.slug === current ? "page" : undefined}>
              <span>{service.title}</span><LuArrowRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

/** "How can we help?" contact box with background image. */
export function HelpBox({ image }: { image: string }) {
  return (
    <div className="qt-help-box" {...reveal(200)}>
      <Image className="qt-cover" src={image} alt="" fill sizes="(min-width: 992px) 30vw, 100vw" />
      <div className="qt-help-inner">
        <span className="qt-help-icon"><LuHeadset aria-hidden /></span>
        <h2>{copy.shared.howCanWeHelp}</h2>
        <p>{copy.shared.helpDescription}</p>
        <ul>
          <li><LuPhone aria-hidden /><a href={FooterData.contact.phoneHref}>{FooterData.contact.phone}</a></li>
          <li><LuMail aria-hidden /><a href={`mailto:${FooterData.contact.email}`}>{FooterData.contact.email}</a></li>
        </ul>
      </div>
    </div>
  );
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`qt-ticks ${columns === 1 ? "is-single" : ""}`}>
      {items.map((item) => <li key={item}><LuCheck aria-hidden />{item}</li>)}
    </ul>
  );
}

export function QaList({ items, name }: { items: QA[]; name: string }) {
  return (
    <div className="qt-accordion">
      {items.map((item, index) => (
        <details key={item.q} name={name} open={index === 0}>
          <summary><span className="qt-accordion-icon" aria-hidden="true" />{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Tags({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="qt-tags">
      <h3>{label}</h3>
      <ul>{items.map((tag) => <li key={tag}>{tag}</li>)}</ul>
    </div>
  );
}

/** Two-column intro: heading, text and checklist beside an image. */
export function IntroFeature({ intro, image, reverse = false, children }: { intro: Intro; image: string; reverse?: boolean; children?: ReactNode }) {
  return (
    <section className="qt-section qt-gradient">
      <div className={`qt-container qt-feature ${reverse ? "is-reverse" : ""}`}>
        <div>
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <SplitTitle text={intro.title} />
          <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
          {intro.points && <div {...reveal(250)}><CheckList items={intro.points} columns={intro.points.length > 3 ? 2 : 1} /></div>}
          {children}
        </div>
        <div className="qt-image-hover qt-feature-img" {...reveal(200)}>
          <Image src={image} alt="" fill sizes="(min-width: 992px) 48vw, 100vw" />
        </div>
      </div>
    </section>
  );
}

/** Centered section heading. */
export function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="qt-heading is-center">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <SplitTitle text={title} />
      {text && <p {...reveal(200)}>{text}</p>}
    </div>
  );
}
