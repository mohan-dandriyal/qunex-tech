import { HeaderData, OurTeamData, EngagementsData, ServicesData, ProjectsData, ProcessData, HeroData, HomeAboutData, HomeServicesData, HomeProcessData, HomeTeamData, HomeProjectsData, UiData as copy } from "@/types/template.type";
import { formatCopy } from "@/components/common/copy";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { Particles } from "@/components/common/client";
import { Eyebrow, Odometer, RotatingBadge, SplitTitle, reveal } from "@/components/common/motion";
import { BlogSection, ItemIcon, Steps } from "@/components/common/parts";
import TeamCard from "@/components/common/TeamCard";
import Technologies from "./Technologies";

function Title2({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className={`qt-title2 ${light ? "is-light" : ""}`}>
      <span className="qt-sub-underline">{eyebrow}</span>
      <SplitTitle text={title} />
    </div>
  );
}

export default function Home() {
  const { services } = ServicesData;
  const { items: process } = ProcessData;
  const { items: engagements } = EngagementsData;
  const { projects } = ProjectsData;
  const title = HeroData.title;
  return (
    <>
      {/* HERO */}
      <section className="qt-hero-one">
        <div className="qt-hero-slides" aria-hidden="true">
          {HeroData.slides.map((src, index) => (
            <Image key={src} className="qt-cover qt-hero-slide" src={src} alt="" fill sizes="100vw"
              preload={index === 0} loading={index === 0 ? undefined : "eager"} />
          ))}
        </div>
        <Particles />
        <div className="qt-container-fluid qt-hero-one-inner">
          <input className="qt-sr qt-hero-pause" id="pause-hero-photos" type="checkbox" />
          <label className="qt-hero-pause-label" htmlFor="pause-hero-photos">{copy.home.pauseHeroPhotos}</label>
          <h1 className="qt-hero-one-title" {...reveal(0)}>{title.replace(/\.$/, "")}<span className="qt-dot">.</span></h1>
          <div className="qt-hero-one-bottom">
            <RotatingBadge text={HeroData.badge} className="qt-hero-badge">
              <Image src={HeaderData.logo} alt="" width={90} height={30} className="qt-hero-badge-logo" />
            </RotatingBadge>
            <div className="qt-hero-count" {...reveal(200)}>
              <Odometer value={services.length} className="qt-outline-num" />
              <p>{HeroData.countText}</p>
            </div>
            <div className="qt-hero-one-side" {...reveal(300)}>
              <p>{HeroData.subtitle}</p>
              <Link href={HeroData.button.url} className="qt-btn">{HeroData.button.label}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="qt-section qt-gradient">
        <Particles count={4} />
        <div className="qt-container">
          <div className="qt-about-head">
            <div {...reveal(100)}><Eyebrow plain>{HomeAboutData.eyebrow}</Eyebrow></div>
            <div>
              <SplitTitle text={HomeAboutData.title} className="qt-h-lg" />
              <p className="qt-lead" {...reveal(200)}>{HomeAboutData.text}</p>
              <div {...reveal(300)}><Link href={HomeAboutData.button.url} className="qt-text-link">{HomeAboutData.button.label}</Link></div>
            </div>
          </div>
          <div className="qt-stat-row">
            {[
              { value: services.length, label: copy.home.serviceCount },
              { value: process.length, label: copy.home.stageCount },
              { value: engagements.length, label: copy.home.engagementCount },
            ].map((stat, index) => (
              <div key={stat.label} className="qt-stat" {...reveal(100 * (index + 1))}>
                <Odometer value={stat.value} className="qt-dark-num" />
                <h3>{stat.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="qt-section qt-dark">
        <div className="qt-container">
          <div className="qt-heading is-center">
            <Eyebrow plain>{HomeServicesData.eyebrow}</Eyebrow>
            <SplitTitle text={HomeServicesData.title} />
          </div>
        </div>
        <div className="qt-container-fluid qt-grid-services">
          {services.map((service, index) => (
            <article key={service.slug} className={`qt-hover-card ${index === 0 ? "is-active" : ""}`} {...reveal(100 * ((index % 3) + 1))}>
              <span className="qt-hover-card-bg"><Image src={service.image} alt="" fill sizes="(min-width: 1200px) 33vw, 100vw" /></span>
              <div className="qt-hover-card-body">
                <div>
                  <span className="qt-diamond-icon"><ItemIcon name={service.icon} /></span>
                  <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                </div>
                <div>
                  <p>{service.text}</p>
                  <Link href={`/services/${service.slug}`} className="qt-find-more" aria-label={formatCopy(copy.home.learnMoreAbout, { service: service.title })}>{copy.home.findOutMore + " "}<span><LuArrowRight aria-hidden /></span></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-heading is-center">
            <Eyebrow plain>{HomeProcessData.eyebrow}</Eyebrow>
            <SplitTitle text={HomeProcessData.title} />
          </div>
          <Steps withImages />
          <p className="qt-trusted-line" {...reveal(200)}>{copy.home.deliverySummaryBefore}<span className="qt-pill-num"><Odometer value={process.length} /></span>{copy.home.deliverySummaryAfter}</p>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <Technologies />

      {/* OUR TEAM */}
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-team2">
          <div {...reveal(100)}>
            <Title2 eyebrow={HomeTeamData.eyebrow} title={HomeTeamData.title} />
            <Link href={copy.links.team} className="qt-text-link">{copy.home.meetTheWholeTeam}</Link>
          </div>
          {OurTeamData.members.slice(0, 3).map((member, index) => (
            <TeamCard key={member.slug} member={member} sizes="(min-width: 992px) 25vw, 100vw" {...reveal(200 + index * 100)} />
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="qt-section qt-dark qt-portfolio-section">
        <div className="qt-container qt-split-head is-end">
          <div>
            <Title2 eyebrow={HomeProjectsData.eyebrow} title={HomeProjectsData.title} light />
            <p className="qt-muted-light" {...reveal(100)}>{HomeProjectsData.text}</p>
          </div>
          <div className="qt-portfolio-count" {...reveal(200)}>
            <Odometer value={projects.length} className="qt-outline-num-light" />
            <span>{copy.home.solutionExamples}</span>
          </div>
        </div>
        <div className="qt-portfolio-gallery" {...reveal(300)}>
          {projects.slice(0, 3).map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="qt-portfolio-box">
              <span className="qt-portfolio-bg"><Image src={project.image} alt="" fill sizes="33vw" /></span>
              <span className="qt-portfolio-content">
                <span className="qt-portfolio-cat">{project.category}</span>
                <strong>{project.title}</strong>
                <span className="qt-portfolio-text">{project.summary}</span>
                <LuArrowRight aria-hidden className="qt-portfolio-arrow" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* OUR BLOG */}
      <BlogSection />
    </>
  );
}
