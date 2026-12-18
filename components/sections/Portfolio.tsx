import { ServicesData, ProjectsData, projectCategories, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowRight, LuQuote } from "react-icons/lu";
import { Eyebrow, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, Steps } from "@/components/common/parts";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { CheckList, SectionHead, Tags } from "@/components/common/shared";
import PortfolioFilter from "./PortfolioFilter";

export function PortfolioList() {
  return (
    <>
      <InnerPageBanner title={pageMeta("/portfolio").title} eyebrow={pageMeta("/portfolio").eyebrow} image={pageMeta("/portfolio").image} crumbs={[{ label: copy.shared.portfolio }]} />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-heading is-center">
            <Eyebrow>{copy.portfolio.ourWork}</Eyebrow>
            <SplitTitle text={copy.portfolio.examplesTitle} />
            <p {...reveal(200)}>{copy.portfolio.examplesDescription}</p>
          </div>
          <PortfolioFilter projects={ProjectsData.projects} categories={projectCategories} labels={copy.portfolioFilter} />
        </div>
      </section>
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.ourApproach} title={copy.portfolio.howEveryProjectTakesShape} />
          <Steps />
        </div>
      </section>
      <CtaBanner title={copy.portfolio.callToAction} />
    </>
  );
}

export function ProjectDetail({ slug }: { slug: string }) {
  const index = ProjectsData.projects.findIndex((entry) => entry.slug === slug);
  if (index < 0) notFound();
  const project = ProjectsData.projects[index];
  const service = ServicesData.services.find((entry) => entry.slug === project.service);
  const prev = ProjectsData.projects[(index - 1 + ProjectsData.projects.length) % ProjectsData.projects.length];
  const next = ProjectsData.projects[(index + 1) % ProjectsData.projects.length];
  const facts = [
    { label: copy.portfolio.type, value: project.type },
    { label: copy.portfolio.category, value: project.category },
    { label: copy.portfolio.service, value: service?.title ?? "—", url: service && `/services/${service.slug}` },
    { label: copy.portfolio.focus, value: project.tags[0] },
  ];
  return (
    <>
      <InnerPageBanner title={project.title} eyebrow={`${project.category} · ${project.type}`} image={project.image} crumbs={[{ label: copy.shared.portfolio, url: copy.links.portfolio }, { label: project.title }]} />

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-project">
          <div className="qt-project-head">
            <h2 {...reveal(100)}>{project.title}</h2>
            <p {...reveal(200)}>{project.overview[0]}</p>
          </div>
          <dl className="qt-project-facts">
            {facts.map((fact, i) => (
              <div key={fact.label} {...reveal(100 * (i + 1))}>
                <dt>{fact.label}</dt>
                <dd>{fact.url ? <Link href={fact.url}>{fact.value}</Link> : fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="qt-image-hover qt-project-hero" {...reveal(100)}>
            <Image src={project.image} alt="" fill sizes="(min-width: 1320px) 1290px, 100vw" preload />
          </div>

          <div className="qt-project-row">
            <h2 {...reveal(100)}>{copy.portfolio.overview}</h2>
            <div {...reveal(200)}>
              <p className="qt-drop-cap">{project.overview[0]}</p>
              <p>{project.overview[1]}</p>
            </div>
          </div>

          <div className="qt-gallery-3 is-wide">
            {project.gallery.map((image, i) => (
              <div key={image} className="qt-image-hover" {...reveal(100 * (i + 1))}><Image src={image} alt="" fill sizes="(min-width: 992px) 33vw, 100vw" /></div>
            ))}
          </div>

          <div className="qt-project-row">
            <h2 {...reveal(100)}>{copy.portfolio.challengeApproach}</h2>
            <div {...reveal(200)}>
              <p>{project.challenge}</p>
              <ol className="qt-approach">
                {project.approach.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>)}
              </ol>
              <blockquote className="qt-quote-line"><LuQuote aria-hidden />{project.quote}<cite>{copy.shared.teamAttribution}</cite></blockquote>
              <h3>{copy.portfolio.whatItDelivers}</h3>
              <CheckList items={project.outcome} columns={1} />
            </div>
          </div>

          <div className="qt-project-foot">
            <Tags label={copy.portfolio.tags} items={project.tags} />
            <Link href={copy.links.quote} className="qt-btn">{copy.portfolio.discussASimilarProject}</Link>
          </div>

          <nav className="qt-post-nav" aria-label={copy.portfolio.moreProjects}>
            <Link href={`/portfolio/${prev.slug}`}>
              <span className="qt-image-hover"><Image src={prev.image} alt="" fill sizes="90px" /></span>
              <span><small><LuArrowLeft aria-hidden />{" " + copy.portfolio.previousProject}</small><strong>{prev.title}</strong></span>
            </Link>
            <Link href={`/portfolio/${next.slug}`} className="is-next">
              <span><small>{copy.portfolio.nextProject + " "}<LuArrowRight aria-hidden /></small><strong>{next.title}</strong></span>
              <span className="qt-image-hover"><Image src={next.image} alt="" fill sizes="90px" /></span>
            </Link>
          </nav>
        </div>
      </section>
      <section className="qt-section qt-dark qt-portfolio-section">
        <div className="qt-container">
          <SectionHead eyebrow={copy.portfolio.moreWork} title={copy.portfolio.exploreOtherProjects} light />
        </div>
        <div className="qt-portfolio-gallery">
          {ProjectsData.projects.filter((entry) => entry.slug !== project.slug).slice(0, 3).map((entry) => (
            <Link key={entry.slug} href={`/portfolio/${entry.slug}`} className="qt-portfolio-box">
              <span className="qt-portfolio-bg"><Image src={entry.image} alt="" fill sizes="33vw" /></span>
              <span className="qt-portfolio-content">
                <span className="qt-portfolio-cat">{entry.category}</span>
                <strong>{entry.title}</strong>
                <span className="qt-portfolio-text">{entry.summary}</span>
                <LuArrowRight aria-hidden className="qt-portfolio-arrow" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
