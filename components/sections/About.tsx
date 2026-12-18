import { HeaderData, EngagementsData, IndustriesData, ServicesData, ProcessData, AboutData, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import Image from "next/image";
import Link from "next/link";
import { Particles } from "@/components/common/client";
import { Eyebrow, Odometer, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, IconCards, Steps, images } from "@/components/common/parts";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { CheckList } from "@/components/common/shared";

export default function About() {
  const meta = pageMeta("/about");
  const { intro, mission, expertise } = AboutData;
  return (
    <>
      <InnerPageBanner title={meta.title} eyebrow={meta.eyebrow} image={meta.image} crumbs={[{ label: meta.title }]} />

      {/* ABOUT INTRO */}
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-feature">
          <div>
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <SplitTitle text={intro.title} />
            <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
            {intro.points && <div {...reveal(250)}><CheckList columns={1} items={intro.points} /></div>}
            <div className="qt-btn-row" {...reveal(300)}>
              <Link href={copy.links.services} className="qt-btn">{copy.shared.ourServices}</Link>
              <Link href={copy.links.contact} className="qt-text-link">{copy.shared.contactUs}</Link>
            </div>
          </div>
          <div className="qt-image-hover qt-feature-img" {...reveal(200)}>
            <Image src={images.studio} alt="" fill sizes="(min-width: 992px) 48vw, 100vw" />
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <IconCards items={mission} />
        </div>
      </section>

      {/* COUNTER IMAGE BAND */}
      <section className="qt-counter-band">
        <Image className="qt-cover" src={images.workshop} alt="" fill sizes="100vw" />
        <div className="qt-container-fluid qt-counter-grid">
          {[
            { value: ServicesData.services.length, label: copy.about.technologyServices },
            { value: ProcessData.items.length, label: copy.shared.deliveryStages },
            { value: IndustriesData.industries.length, label: copy.about.industriesSupported },
            { value: EngagementsData.items.length, label: copy.about.engagementCount },
          ].map((item, index) => (
            <div key={item.label} className="qt-counter-item" {...reveal(100 * (index + 1), "right")}>
              <Odometer value={item.value} className="qt-gradient-num-light" />
              <h3>{item.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* WAYS TO WORK TOGETHER */}
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-awards">
          <div className="qt-heading">
            <Eyebrow>{copy.about.engagements}</Eyebrow>
            <SplitTitle text={copy.about.engagementsTitle} />
          </div>
          <div>
            <span className="qt-eyebrow-plain" {...reveal(100)}>{copy.about.chooseTheSupportYouNeed}</span>
            {EngagementsData.items.map((item, index) => (
              <Link key={item.title} href={HeaderData.cta.url} className="qt-award-row" {...reveal(200 + index * 100)}>
                <span className="qt-award-num">0{index + 1}</span>
                <h3>{item.title}</h3>
                <span className="qt-award-text">{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="qt-section qt-dark qt-expertise">
        <Particles count={5} />
        <div className="qt-container">
          <Eyebrow plain>{expertise.eyebrow}</Eyebrow>
          <SplitTitle text={expertise.title} className="qt-h-xl" />
          <p {...reveal(200)}>{expertise.text}</p>
          <div {...reveal(300)}><Link href={copy.links.services} className="qt-btn qt-btn-pill">{copy.shared.ourServices}</Link></div>
        </div>
        <div className="qt-shape qt-shape-1 qt-image-hover" aria-hidden="true"><Image src={images.workshop} alt="" fill sizes="200px" /></div>
        <div className="qt-shape qt-shape-2 qt-image-hover" aria-hidden="true"><Image src={images.cloud} alt="" fill sizes="200px" /></div>
        <div className="qt-shape qt-shape-3 qt-image-hover" aria-hidden="true"><Image src={images.studio} alt="" fill sizes="200px" /></div>
      </section>

      {/* HOW WE WORK */}
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-heading is-center">
            <Eyebrow>{copy.shared.howWeWork}</Eyebrow>
            <SplitTitle text={copy.shared.deliveryTitle} />
          </div>
          <Steps />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
