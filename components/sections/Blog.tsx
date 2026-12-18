import { ArticlesData, postCategories, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowRight, LuClock, LuFolder, LuQuote } from "react-icons/lu";

const { posts } = ArticlesData;
import { reveal } from "@/components/common/motion";
import { CtaBanner, images } from "@/components/common/parts";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { CheckList, HelpBox, SectionHead, Tags, Widget } from "@/components/common/shared";
import BlogBrowser from "./BlogBrowser";

export function BlogList() {
  return (
    <>
      <InnerPageBanner title={pageMeta("/blog").title} eyebrow={pageMeta("/blog").eyebrow} image={pageMeta("/blog").image} crumbs={[{ label: copy.shared.blog }]} />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <BlogBrowser posts={posts} categories={postCategories} labels={{
            ...copy.blogSearch, categories: copy.shared.categories, recentPosts: copy.shared.recentPosts,
          }} />
        </div>
      </section>
      <section className="qt-section qt-dark">
        <div className="qt-container">
          <SectionHead eyebrow={copy.blog.topicsWeCover} title={copy.blog.exploreByCategory} light />
          <div className="qt-service-chips is-dark">
            {postCategories.map((name) => {
              const first = posts.find((entry) => entry.category === name)!;
              return <Link key={name} href={`/blog/${first.slug}`}>{name} <small>({posts.filter((entry) => entry.category === name).length})</small></Link>;
            })}
          </div>
        </div>
      </section>
      <CtaBanner title={copy.blog.questionsCallToAction} />
    </>
  );
}

export function BlogDetail({ slug }: { slug: string }) {
  const index = posts.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();
  const post = posts[index];
  const prev = posts[(index - 1 + posts.length) % posts.length];
  const next = posts[(index + 1) % posts.length];
  const related = posts.filter((entry) => entry.slug !== slug).slice(0, 3);
  return (
    <>
      <InnerPageBanner title={copy.blog.blogDetails} eyebrow={post.category} image={post.image} crumbs={[{ label: copy.shared.blog, url: copy.links.blog }, { label: post.category }]} />

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout is-right">
          <article className="qt-detail-body qt-post">
            <div className="qt-image-hover qt-detail-hero" {...reveal(100)}>
              <Image src={post.image} alt="" fill sizes="(min-width: 992px) 60vw, 100vw" preload />
            </div>
            <ul className="qt-post-meta">
              <li><LuFolder aria-hidden />{post.category}</li>
              <li><LuClock aria-hidden />{post.readTime}</li>
            </ul>
            <h2 className="qt-post-title">{post.title}</h2>
            {post.intro.map((text) => <p key={text}>{text}</p>)}

            {post.sections.map((section, i) => (
              <section key={section.heading} {...reveal(100)}>
                <h3><span>0{i + 1}.</span> {section.heading}</h3>
                <p>{section.text}</p>
              </section>
            ))}

            <div className="qt-post-split" {...reveal(100)}>
              <div className="qt-image-hover"><Image src={post.supportingImage} alt="" fill sizes="(min-width: 992px) 30vw, 100vw" /></div>
              <div>
                <h3>{copy.blog.quickChecklist}</h3>
                <CheckList items={post.checklist} columns={1} />
              </div>
            </div>

            <blockquote className="qt-quote-box" {...reveal(100)}>
              <LuQuote aria-hidden />
              <p>{post.quote}</p>
              <cite>{copy.shared.teamAttribution}</cite>
            </blockquote>

            <p>{post.closing}</p>

            <div className="qt-project-foot">
              <Tags label={copy.blog.relatedTags} items={post.tags} />
              <Link href={copy.links.contact} className="qt-btn qt-btn-sm">{copy.blog.talkToUs}</Link>
            </div>

            <nav className="qt-post-nav" aria-label={copy.blog.moreArticles}>
              <Link href={`/blog/${prev.slug}`}>
                <span className="qt-image-hover"><Image src={prev.image} alt="" fill sizes="90px" /></span>
                <span><small><LuArrowLeft aria-hidden />{" " + copy.blog.previous}</small><strong>{prev.title}</strong></span>
              </Link>
              <Link href={`/blog/${next.slug}`} className="is-next">
                <span><small>{copy.blog.next + " "}<LuArrowRight aria-hidden /></small><strong>{next.title}</strong></span>
                <span className="qt-image-hover"><Image src={next.image} alt="" fill sizes="90px" /></span>
              </Link>
            </nav>
          </article>

          <aside className="qt-sidebar">
            <Widget title={copy.shared.recentPosts}>
              <ul className="qt-recent">
                {related.map((entry) => (
                  <li key={entry.slug}>
                    <span className="qt-image-hover"><Image src={entry.image} alt="" fill sizes="80px" /></span>
                    <span><Link href={`/blog/${entry.slug}`}>{entry.title}</Link><small>{entry.category} · {entry.readTime}</small></span>
                  </li>
                ))}
              </ul>
            </Widget>
            <Widget title={copy.shared.categories}>
              <ul className="qt-category-list">
                {postCategories.map((name) => {
                  const first = posts.find((entry) => entry.category === name)!;
                  return (
                    <li key={name} className={name === post.category ? "is-active" : ""}>
                      <Link href={`/blog/${first.slug}`}><span>{name}</span><span>({posts.filter((entry) => entry.category === name).length})</span></Link>
                    </li>
                  );
                })}
              </ul>
            </Widget>
            <HelpBox image={images.studio} />
          </aside>
        </div>
      </section>
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.blog.keepReading} title={copy.blog.relatedArticles} />
          <div className="qt-grid-3">
            {related.map((entry) => (
              <article key={entry.slug} className="qt-blog-card">
                <Link href={`/blog/${entry.slug}`} className="qt-image-hover qt-blog-image" tabIndex={-1} aria-hidden="true"><Image src={entry.image} alt="" fill sizes="(min-width: 992px) 33vw, 100vw" /></Link>
                <div className="qt-blog-meta"><span className="qt-blog-tag">{entry.category}</span><span className="qt-blog-line">{entry.readTime}</span></div>
                <h3><Link href={`/blog/${entry.slug}`}>{entry.title}</Link></h3>
                <p>{entry.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
