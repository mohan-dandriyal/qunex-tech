import { HomeBlogData, SiteData, ArticlesData, ProcessData, FaqData, CtaData, UiData as copy } from "@/types/template.type";
import Image from "next/image";
import Link from "next/link";
import {
  LuAward, LuBookOpen, LuBriefcase, LuCalendar, LuChartColumn, LuCheck, LuCloud, LuCode, LuCoffee, LuEye,
  LuGraduationCap, LuHeadset, LuHeart, LuLaptop, LuLayers, LuMegaphone, LuPalette, LuRocket, LuSearch,
  LuSettings, LuShieldCheck, LuShoppingCart, LuSmartphone, LuSparkles, LuTarget, LuTruck, LuUsers, LuWallet,
} from "react-icons/lu";
import { formatCopy } from "@/components/common/copy";
import type { QA, TextItem } from "@/types/template.type";
import { Eyebrow, SplitTitle, reveal } from "./motion";

/** Icon names used in data/template.json. */
export const icons = {
  award: LuAward, book: LuBookOpen, briefcase: LuBriefcase, calendar: LuCalendar, chart: LuChartColumn,
  check: LuCheck, cloud: LuCloud, code: LuCode, coffee: LuCoffee, eye: LuEye, graduation: LuGraduationCap,
  headset: LuHeadset, heart: LuHeart, laptop: LuLaptop, layers: LuLayers, megaphone: LuMegaphone, design: LuPalette,
  rocket: LuRocket, search: LuSearch, settings: LuSettings, shield: LuShieldCheck, cart: LuShoppingCart,
  mobile: LuSmartphone, spark: LuSparkles, target: LuTarget, truck: LuTruck, users: LuUsers, wallet: LuWallet,
};

export function ItemIcon({ name }: { name?: string }) {
  const Icon = name ? icons[name as keyof typeof icons] : undefined;
  return Icon ? <Icon aria-hidden /> : null;
}

export const images = SiteData.images;

/** Codera accordion (style1 on light backgrounds, `dark` for style2). */
export function Faq({ items = FaqData.items, dark = false, name }: { items?: QA[]; dark?: boolean; name: string }) {
  return (
    <div className={`qt-accordion ${dark ? "is-dark" : ""}`}>
      {items.map((item, index) => (
        <details key={item.q} name={name} open={index === 0}>
          <summary><span className="qt-accordion-icon" aria-hidden="true" />{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Blog teaser cards (card-style02). */
export function BlogCards({ limit = 3 }: { limit?: number }) {
  return (
    <div className="qt-grid-3">
      {ArticlesData.posts.slice(0, limit).map((post, index) => (
        <article key={post.slug} className="qt-blog-card" {...reveal(100 * (index + 1))}>
          <Link href={`/blog/${post.slug}`} className="qt-image-hover qt-blog-image" tabIndex={-1} aria-hidden="true">
            <Image src={post.image} alt="" fill sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw" />
          </Link>
          <div className="qt-blog-meta"><span className="qt-blog-tag">{post.category}</span><span className="qt-blog-line">{post.readTime}</span></div>
          <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}

export function BlogSection({ eyebrow = HomeBlogData.eyebrow, title = HomeBlogData.title }: { eyebrow?: string; title?: string }) {
  return (
    <section className="qt-section qt-gradient">
      <div className="qt-container">
        <div className="qt-heading is-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <SplitTitle text={title} />
        </div>
        <BlogCards />
        <div className="qt-center-btn" {...reveal(200)}><Link href={copy.links.blog} className="qt-btn">{copy.shared.viewAllArticles}</Link></div>
      </div>
    </section>
  );
}

/** Dark closing call to action. */
export function CtaBanner({ title = CtaData.title, text = CtaData.text }: { title?: string; text?: string }) {
  return (
    <section className="qt-section qt-cta-banner">
      <div className="qt-container">
        <div className="qt-cta-box" {...reveal(100)}>
          <div>
            <Eyebrow light>{copy.shared.startProject}</Eyebrow>
            <SplitTitle text={title} />
            <p>{text}</p>
          </div>
          <div className="qt-cta-actions">
            <Link href={CtaData.button.url} className="qt-btn">{CtaData.button.label}</Link>
            <Link href={copy.links.contact} className="qt-btn qt-btn-outline-light">{copy.shared.contactUs}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Process steps (qt-steps), optionally with diamond images. */
export function Steps({ items = ProcessData.items, withImages = false }: { items?: (TextItem & { image?: string })[]; withImages?: boolean }) {
  return (
    <div className="qt-steps">
      {items.map((item, index) => (
        <div key={item.title} className={`qt-step ${index === 0 ? "is-active" : ""}`} tabIndex={0} {...reveal(100 * (index + 1))}>
          {withImages && item.image && <div className="qt-step-img qt-image-hover"><Image src={item.image} alt="" fill sizes="200px" /></div>}
          <span className="qt-step-pill">{formatCopy(copy.shared.stepLabel, { number: String(index + 1).padStart(2, "0") })}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <span className="qt-step-line" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

/** Icon card grid used across inner pages. */
export function IconCards({ items, dark = false }: { items: { title: string; text: string; icon: string }[]; dark?: boolean }) {
  return (
    <div className={`qt-icon-cards ${dark ? "is-dark" : ""}`}>
      {items.map((item, index) => (
        <div key={item.title} className="qt-icon-card" {...reveal(100 * ((index % 3) + 1))}>
          <span className="qt-icon-card-icon"><ItemIcon name={item.icon} /></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
