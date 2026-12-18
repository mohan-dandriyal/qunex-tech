import { ServicesAboutData, ServicesHeadingData, ServicesData, ProjectsData, ProcessData, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import { formatCopy } from "@/components/common/copy";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { Particles } from "@/components/common/client";
import { Eyebrow, Odometer, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, Faq, ItemIcon, Steps, images } from "@/components/common/parts";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { CheckList, HelpBox, QaList, SectionHead, ServiceMenu } from "@/components/common/shared";

export function ServicesList() {
  return (
    <>
      <InnerPageBanner title={pageMeta("/services").title} eyebrow={pageMeta("/services").eyebrow} image={pageMeta("/services").image} crumbs={[{ label: copy.shared.services }]} />

      {/* ABOUT */}
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-services-about">
          <div>
            <Eyebrow>{ServicesAboutData.eyebrow}</Eyebrow>
            <SplitTitle text={ServicesAboutData.title} />
            <p className="qt-lead" {...reveal(200)}>{ServicesAboutData.text}</p>
            <div className="qt-image-hover qt-services-about-img" {...reveal(300)}>
              <Image src={images.workshop} alt="" fill sizes="(min-width: 992px) 45vw, 100vw" />
            </div>
          </div>
          <div className="qt-services-about-side">
            <div className="qt-image-hover qt-services-about-img is-tall" {...reveal(200)}>
              <Image src={images.cloud} alt="" fill sizes="(min-width: 992px) 45vw, 100vw" />
            </div>
            <div className="qt-mini-stats">
              <div {...reveal(300)}><Odometer value={ServicesData.services.length} className="qt-gradient-num-light" /><h3>{copy.shared.coreServices}</h3></div>
              <div {...reveal(400)}><Odometer value={ProcessData.items.length} className="qt-gradient-num-light" /><h3>{copy.shared.deliveryStages}</h3></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <div className="qt-split-head is-end">
            <div>
              <Eyebrow light>{ServicesHeadingData.eyebrow}</Eyebrow>
              <SplitTitle text={ServicesHeadingData.title} />
            </div>
            <div {...reveal(200)}><Link href={copy.links.quote} className="qt-btn">{copy.shared.requestQuote}</Link></div>
          </div>
          <div className="qt-service-grid">
            {ServicesData.services.map((service, index) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="qt-service-box" {...reveal(100 * ((index % 3) + 1))}>
                <span className="qt-service-box-num" aria-hidden="true">0{index + 1}</span>
                <span className="qt-service-box-icon"><ItemIcon name={service.icon} /></span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="qt-learn-more">{copy.services.learnMore + " "}<LuArrowRight aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-heading is-center">
            <Eyebrow>{copy.shared.howWeWork}</Eyebrow>
            <SplitTitle text={copy.shared.deliveryTitle} />
          </div>
          <Steps />
        </div>
      </section>

      {/* FAQ */}
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.shared.faq}</Eyebrow>
            <SplitTitle text={copy.services.questionsAboutWorkingWithUs} />
            <p {...reveal(200)}>{copy.services.cantFindWhatYouNeed + " "}<Link href={copy.links.contact} className="qt-text-link">{copy.shared.getInTouch}</Link>.</p>
          </div>
          <Faq name="services-faq" />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = ServicesData.services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  const related = ProjectsData.projects.filter((project) => project.service === slug);
  return (
    <>
      <InnerPageBanner title={service.title} eyebrow={service.tagline} image={service.image} crumbs={[{ label: copy.shared.services, url: copy.links.services }, { label: service.title }]} />

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout">
          <aside className="qt-sidebar">
            <ServiceMenu current={slug} />
            <HelpBox image={images.cloud} />
          </aside>

          <div className="qt-detail-body">
            <div className="qt-image-hover qt-detail-hero" {...reveal(100)}>
              <Image src={service.image} alt="" fill sizes="(min-width: 992px) 60vw, 100vw" preload />
            </div>
            <h2 {...reveal(100)}>{service.title}</h2>
            <p {...reveal(150)}>{service.intro[0]}</p>
            <div {...reveal(200)}><CheckList items={service.checks} /></div>
            <p {...reveal(200)}>{service.intro[1]}</p>

            <div className="qt-gallery-3">
              {service.gallery.map((image, index) => (
                <div key={image} className="qt-image-hover" {...reveal(100 * (index + 1))}><Image src={image} alt="" fill sizes="(min-width: 992px) 20vw, 33vw" /></div>
              ))}
            </div>

            <h2 {...reveal(100)}>{copy.services.whyItHelps}</h2>
            <div className="qt-benefits">
              {service.benefits.map((benefit, index) => (
                <div key={benefit.title} className="qt-benefit" {...reveal(100 * (index + 1))}>
                  <span className="qt-benefit-num">0{index + 1}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              ))}
            </div>

            <div className="qt-deliverables" {...reveal(100)}>
              <div>
                <h2>{copy.services.whatYouReceive}</h2>
                <p>{copy.services.deliverablesDescription}</p>
              </div>
              <CheckList items={service.deliverables} columns={1} />
            </div>

            <h2 {...reveal(100)}>{copy.services.frequentlyAskedQuestions}</h2>
            <QaList items={service.faq} name={`faq-${slug}`} />

            {related.length > 0 && (
              <>
                <h2 {...reveal(100)}>{copy.services.relatedWork}</h2>
                <div className="qt-related">
                  {related.map((project) => (
                    <Link key={project.slug} href={`/portfolio/${project.slug}`} className="qt-related-card" {...reveal(100)}>
                      <span className="qt-image-hover"><Image src={project.image} alt="" fill sizes="200px" /></span>
                      <span>
                        <span className="qt-portfolio-cat">{project.category} · {project.type}</span>
                        <strong>{project.title}</strong>
                        <span>{project.summary}</span>
                      </span>
                      <LuArrowUpRight aria-hidden />
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.services.howWeDeliver} title={copy.services.fromFirstConversationToLaunch} />
          <Steps />
        </div>
      </section>
      <CtaBanner title={formatCopy(copy.services.projectCallToAction, { service: service.title.toLowerCase() })} />
    </>
  );
}
