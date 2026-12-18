import { IndustriesData, IndustriesIntroData, ServicesData, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import { formatCopy } from "@/components/common/copy";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuArrowUpRight, LuCircleAlert } from "react-icons/lu";
import { Particles } from "@/components/common/client";
import { Eyebrow, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, ItemIcon, Steps, images } from "@/components/common/parts";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { HelpBox, SectionHead, Widget } from "@/components/common/shared";

export function IndustriesList() {
  const meta = pageMeta("/industries");
  const intro = IndustriesIntroData;
  return (
    <>
      <InnerPageBanner title={meta.title} eyebrow={meta.eyebrow} image={meta.image} crumbs={[{ label: meta.title }]} />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-about-head">
            <div {...reveal(100)}><Eyebrow plain>{intro.eyebrow}</Eyebrow></div>
            <div>
              <SplitTitle text={intro.title} className="qt-h-lg" />
              <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.industries.industriesWeServe} title={copy.industries.solutionsForEverySector} light />
          <div className="qt-industry-grid">
            {IndustriesData.industries.map((industry, index) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`} className="qt-industry-card" {...reveal(100 * ((index % 3) + 1))}>
                <Image src={industry.image} alt="" fill sizes="(min-width: 992px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <span className="qt-industry-body">
                  <span className="qt-service-box-icon"><ItemIcon name={industry.icon} /></span>
                  <strong>{industry.title}</strong>
                  <span>{industry.summary}</span>
                  <span className="qt-learn-more">{copy.industries.explore + " "}<LuArrowRight aria-hidden /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.ourApproach} title={copy.industries.howWeAdaptToYourIndustry} />
          <Steps />
        </div>
      </section>
      <CtaBanner title={copy.industries.dontSeeYourIndustryLetsTalk} />
    </>
  );
}

export function IndustryDetail({ slug }: { slug: string }) {
  const industry = IndustriesData.industries.find((entry) => entry.slug === slug);
  if (!industry) notFound();
  const services = ServicesData.services.filter((service) => industry.services.includes(service.slug));
  return (
    <>
      <InnerPageBanner title={industry.title} eyebrow={copy.shared.industries} image={industry.image} crumbs={[{ label: copy.shared.industries, url: copy.links.industries }, { label: industry.title }]} />
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout">
          <aside className="qt-sidebar">
            <Widget title={copy.shared.industries}>
              <ul className="qt-category-list">
                {IndustriesData.industries.map((entry) => (
                  <li key={entry.slug} className={entry.slug === slug ? "is-active" : ""}>
                    <Link href={`/industries/${entry.slug}`} aria-current={entry.slug === slug ? "page" : undefined}><span>{entry.title}</span><LuArrowRight aria-hidden /></Link>
                  </li>
                ))}
              </ul>
            </Widget>
            <HelpBox image={images.workshop} />
          </aside>

          <div className="qt-detail-body">
            <div className="qt-image-hover qt-detail-hero" {...reveal(100)}>
              <Image src={industry.image} alt="" fill sizes="(min-width: 992px) 60vw, 100vw" preload />
            </div>
            <h2>{industry.title}</h2>
            <p className="qt-lead">{industry.summary}</p>
            <p>{industry.intro}</p>

            <h2>{copy.industries.commonChallenges}</h2>
            <ul className="qt-challenges">
              {industry.challenges.map((item) => <li key={item}><LuCircleAlert aria-hidden />{item}</li>)}
            </ul>

            <h2>{copy.industries.howWeHelp}</h2>
            <div className="qt-benefits">
              {industry.solutions.map((solution, index) => (
                <div key={solution.title} className="qt-benefit" {...reveal(100 * (index + 1))}>
                  <span className="qt-benefit-num">0{index + 1}</span>
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                </div>
              ))}
            </div>

            <div className="qt-gallery-3">
              {industry.gallery.map((image) => <div key={image} className="qt-image-hover"><Image src={image} alt="" fill sizes="(min-width: 992px) 20vw, 33vw" /></div>)}
            </div>

            <h2>{copy.industries.relevantServices}</h2>
            <div className="qt-related">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`} className="qt-related-card is-icon">
                  <span className="qt-service-box-icon"><ItemIcon name={service.icon} /></span>
                  <span><strong>{service.title}</strong><span>{service.text}</span></span>
                  <LuArrowUpRight aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.howWeWork} title={copy.industries.detailProcessTitle} />
          <Steps />
        </div>
      </section>
      <CtaBanner title={formatCopy(copy.industries.projectCallToAction, { industry: industry.title.toLowerCase() })} />
    </>
  );
}
