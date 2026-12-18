import { WhyChooseUsData, OurTeamData, TestimonialData, AwardsData, IndustriesData, ServicesData, ProcessData, FormsData, CareersData, FooterData, serviceLinks, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import { formatCopy } from "@/components/common/copy";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { LuArrowRight, LuArrowUpRight, LuBriefcase, LuCheck, LuClock, LuMail, LuMapPin, LuQuote, LuStar, LuTrophy, LuUser, LuX } from "react-icons/lu";
import { Particles } from "@/components/common/client";
import { Eyebrow, Odometer, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, Faq, IconCards, ItemIcon, Steps, images } from "@/components/common/parts";
import Form from "@/components/common/Form";
import TeamCard, { SocialLinks } from "@/components/common/TeamCard";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { CheckList, IntroFeature, SectionHead, Widget } from "@/components/common/shared";

function PageBanner({ path }: { path: string }) {
  const meta = pageMeta(path);
  return <InnerPageBanner title={meta.title} eyebrow={meta.eyebrow} image={meta.image} crumbs={[{ label: copy.shared.company, url: copy.links.about }, { label: meta.title }]} />;
}

/* ───────────────────────── WHY CHOOSE US ───────────────────────── */
export function WhyChooseUs() {
  const { intro, reasons, comparison, commitments } = WhyChooseUsData;
  return (
    <>
      <PageBanner path="/why-choose-us" />
      <IntroFeature intro={intro} image={images.workshop}>
        <div className="qt-btn-row" {...reveal(300)}><Link href={copy.links.quote} className="qt-btn">{copy.shared.startProject}</Link></div>
      </IntroFeature>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.company.ourDifference} title={copy.company.differenceTitle} light />
          <IconCards items={reasons} dark />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.company.comparison}</Eyebrow>
            <SplitTitle text={comparison.title} />
            <p {...reveal(200)}>{copy.company.comparisonDescription}</p>
          </div>
          <div className="qt-compare" {...reveal(200)}>
            <div className="qt-compare-row is-head"><span>{copy.company.whatYouGet}</span>{comparison.columns.map((column) => <span key={column}>{column}</span>)}</div>
            {comparison.rows.map(([label, ours, theirs]) => typeof label === "string" && (
              <div className="qt-compare-row" key={label}>
                <span>{label}</span>
                {[ours === true, theirs === true].map((value, i) => (
                  <span key={i} className={value ? "is-yes" : "is-no"} aria-label={value ? copy.company.yes : copy.company.no}>{value ? <LuCheck aria-hidden /> : <LuX aria-hidden />}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-counter-band">
        <Image className="qt-cover" src={images.studio} alt="" fill sizes="100vw" />
        <div className="qt-container-fluid qt-counter-grid">
          {[
            { value: ServicesData.services.length, label: copy.shared.coreServices },
            { value: ProcessData.items.length, label: copy.shared.deliveryStages },
            { value: IndustriesData.industries.length, label: copy.company.industriesServed },
            { value: OurTeamData.members.length, label: copy.company.seniorSpecialists },
          ].map((item, index) => (
            <div key={item.label} className="qt-counter-item" {...reveal(100 * (index + 1), "right")}>
              <Odometer value={item.value} className="qt-gradient-num-light" />
              <h3>{item.label}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-awards">
          <div className="qt-heading">
            <Eyebrow>{copy.company.ourCommitments}</Eyebrow>
            <SplitTitle text={copy.company.promisesWeKeepOnEveryProject} />
          </div>
          <div>
            {commitments.map((item, index) => (
              <div key={item.title} className="qt-award-row" {...reveal(200 + index * 100)}>
                <span className="qt-award-num">0{index + 1}</span>
                <h3>{item.title}</h3>
                <span className="qt-award-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.shared.faq}</Eyebrow>
            <SplitTitle text={copy.company.commonQuestionsBeforeWeStart} />
            <p {...reveal(200)}><Link href={copy.links.faq} className="qt-text-link">{copy.company.seeAllFaqs}</Link></p>
          </div>
          <Faq name="why-faq" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

/* ───────────────────────── TEAM ───────────────────────── */
export function Team() {
  const { intro, members, disciplines, values } = OurTeamData;
  return (
    <>
      <PageBanner path="/team" />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-about-head">
            <div {...reveal(100)}><Eyebrow plain>{intro.eyebrow}</Eyebrow></div>
            <div>
              <SplitTitle text={intro.title} className="qt-h-lg" />
              <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
            </div>
          </div>
          <div className="qt-member-grid">
            {members.map((member, index) => (
              <TeamCard key={member.slug} member={member} sizes="(min-width: 992px) 25vw, 100vw" {...reveal(100 * ((index % 3) + 1))} />
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.team.howWereOrganized} title={copy.team.threeDisciplinesOneTeam} light />
          <IconCards items={disciplines} dark />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.team.ourValues}</Eyebrow>
            <SplitTitle text={copy.team.whatGuidesTheWayWeWork} />
          </div>
          <div className="qt-values">
            {values.map((value, index) => (
              <div key={value.title} className="qt-value" {...reveal(100 * (index + 1))}>
                <span className="qt-benefit-num">0{index + 1}</span>
                <div><h3>{value.title}</h3><p>{value.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner title={copy.team.wantToBuildWithThisTeam} />
    </>
  );
}

/* ───────────────────────── CAREERS ───────────────────────── */
export function Careers() {
  const { intro, benefits, hiring, jobs } = CareersData;
  return (
    <>
      <PageBanner path="/careers" />
      <IntroFeature intro={intro} image={images.workshop}>
        <div className="qt-btn-row" {...reveal(300)}><a href="#openings" className="qt-btn">{copy.careers.seeOpenPositions}</a></div>
      </IntroFeature>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.careers.benefits} title={copy.careers.whyYoullEnjoyWorkingHere} light />
          <IconCards items={benefits} dark />
        </div>
      </section>

      <section className="qt-section qt-gradient" id="openings">
        <div className="qt-container">
          <SectionHead eyebrow={copy.careers.openPositions} title={formatCopy(copy.careers.openingsCount, { count: jobs.length })} text={copy.careers.openingsDescription} />
          <div className="qt-jobs">
            {jobs.map((job, index) => (
              <Link key={job.slug} href={`/careers/${job.slug}`} className="qt-job" {...reveal(100 * ((index % 3) + 1))}>
                <span className="qt-job-dept">{job.department}</span>
                <h3>{job.title}</h3>
                <p>{job.summary}</p>
                <ul className="qt-job-meta">
                  <li><LuBriefcase aria-hidden />{job.type}</li>
                  <li><LuMapPin aria-hidden />{job.location}</li>
                  <li><LuClock aria-hidden />{job.experience}</li>
                </ul>
                <span className="qt-job-arrow" aria-hidden="true"><LuArrowUpRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.hiringProcess} title={copy.careers.simpleRespectfulAndQuick} />
          <Steps items={hiring} />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.careers.generalApplication}</Eyebrow>
            <SplitTitle text={copy.careers.dontSeeTheRightRole} />
            <p {...reveal(200)}>{copy.careers.generalApplicationDescription}</p>
          </div>
          <div {...reveal(100)}><Form mode="career" copy={FormsData} services={serviceLinks} email={FooterData.contact.careersEmail} /></div>
        </div>
      </section>
    </>
  );
}

export function JobDetail({ slug }: { slug: string }) {
  const { jobs, offer } = CareersData;
  const job = jobs.find((entry) => entry.slug === slug);
  if (!job) notFound();
  const facts = [
    { label: copy.job.department, value: job.department, icon: LuBriefcase },
    { label: copy.job.jobType, value: job.type, icon: LuClock },
    { label: copy.job.location, value: job.location, icon: LuMapPin },
    { label: copy.job.experience, value: job.experience, icon: LuUser },
  ];
  return (
    <>
      <InnerPageBanner title={job.title} eyebrow={`${job.department} · ${job.type}`} image={images.studio} crumbs={[{ label: copy.shared.careers, url: copy.links.careers }, { label: job.title }]} />
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout is-right">
          <article className="qt-detail-body">
            <h2>{copy.job.aboutTheRole}</h2>
            <p>{job.about}</p>
            <h2>{copy.job.whatYoullDo}</h2>
            <CheckList items={job.responsibilities} columns={1} />
            <h2>{copy.job.whatWereLookingFor}</h2>
            <CheckList items={job.requirements} columns={1} />
            <h2>{copy.job.niceToHave}</h2>
            <CheckList items={job.niceToHave} columns={1} />
            <div className="qt-deliverables">
              <div><h2>{copy.job.whatWeOffer}</h2><p>{copy.job.offerDescription}</p></div>
              <CheckList items={offer} columns={1} />
            </div>
            <h2 id="apply">{copy.job.applyForThisRole}</h2>
            <Form mode="career" copy={FormsData} services={serviceLinks} email={FooterData.contact.careersEmail} roles={jobs.map((entry) => entry.title)} role={job.title} />
          </article>
          <aside className="qt-sidebar">
            <Widget title={copy.job.jobOverview}>
              <ul className="qt-facts">
                {facts.map(({ label, value, icon: Icon }) => <li key={label}><Icon aria-hidden /><span><small>{label}</small>{value}</span></li>)}
              </ul>
              <a href="#apply" className="qt-btn qt-btn-block">{copy.job.applyNow}</a>
            </Widget>
            <Widget title={copy.job.otherOpenings}>
              <ul className="qt-category-list">
                {jobs.filter((entry) => entry.slug !== slug).map((entry) => (
                  <li key={entry.slug}><Link href={`/careers/${entry.slug}`}><span>{entry.title}</span><LuArrowRight aria-hidden /></Link></li>
                ))}
              </ul>
            </Widget>
          </aside>
        </div>
      </section>
      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.job.lifeAtQunextech} title={copy.job.benefitsThatComeWithTheRole} light />
          <IconCards items={CareersData.benefits} dark />
        </div>
      </section>
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.hiringProcess} title={copy.job.whatHappensAfterYouApply} />
          <Steps items={CareersData.hiring} />
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── TEAM MEMBER ───────────────────────── */
export function TeamDetail({ slug }: { slug: string }) {
  const { members, detail } = OurTeamData;
  const member = members.find((entry) => entry.slug === slug);
  if (!member) notFound();
  const others = members.filter((entry) => entry.slug !== slug).slice(0, 3);
  const facts = [
    { label: detail.labels.role, value: member.role, icon: LuBriefcase },
    { label: detail.labels.experience, value: member.experience, icon: LuClock },
    { label: detail.labels.location, value: member.location, icon: LuMapPin },
  ];
  return (
    <>
      <InnerPageBanner title={member.name} eyebrow={member.role} image={images.studio} crumbs={[{ label: pageMeta("/team").title, url: copy.links.team }, { label: member.name }]} />

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-profile">
          <div className="qt-profile-img" {...reveal(100, "left")}>
            <Image src={member.image} alt="" fill sizes="(min-width: 992px) 40vw, 100vw" preload />
            <span className="qt-tcard-tag" aria-hidden="true">{member.tag}</span>
            <span className="qt-team-photo-label">{OurTeamData.photoLabel}</span>
          </div>
          <div className="qt-profile-body">
            <span className="qt-tcard-role" {...reveal(100)}>/ {member.role} /</span>
            <SplitTitle text={`${member.name}.`} className="qt-h-lg" />
            <blockquote className="qt-profile-quote" {...reveal(200)}><LuQuote aria-hidden />{member.quote}</blockquote>
            <p className="qt-lead" {...reveal(250)}>{member.bio}</p>
            <ul className="qt-facts qt-profile-facts" {...reveal(300)}>
              {facts.map(({ label, value, icon: Icon }) => <li key={label}><Icon aria-hidden /><span><small>{label}</small>{value}</span></li>)}
              <li><LuMail aria-hidden /><span><small>{detail.labels.email}</small><a href={`mailto:${member.email}`}>{member.email}</a></span></li>
            </ul>
            <div {...reveal(350)}><SocialLinks items={member.socials} name={member.name} className="qt-profile-social" /></div>
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-profile-info">
          <div {...reveal(100)}>
            <h2 className="qt-profile-h">{detail.aboutTitle}</h2>
            {member.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <h2 className="qt-profile-h">{detail.highlightsTitle}</h2>
            <CheckList items={member.highlights} columns={1} />
          </div>
          <div className="qt-profile-skills" {...reveal(200)}>
            <h2 className="qt-profile-h">{detail.expertiseTitle}</h2>
            {member.expertise.map((skill) => (
              <div key={skill.label} className="qt-skill" style={{ "--w": `${skill.value}%` } as CSSProperties}>
                <div className="qt-skill-head"><span>{skill.label}</span><span>{skill.value}%</span></div>
                <div className="qt-skill-bar" role="progressbar" aria-label={skill.label} aria-valuenow={skill.value} aria-valuemin={0} aria-valuemax={100}><i /></div>
              </div>
            ))}
            <ul className="qt-profile-tags">{member.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            <a href={`mailto:${member.email}`} className="qt-btn">{detail.contactTitle}</a>
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={detail.othersEyebrow} title={detail.othersTitle} light />
          <div className="qt-member-grid">
            {others.map((entry, index) => (
              <TeamCard key={entry.slug} member={entry} sizes="(min-width: 992px) 25vw, 100vw" dark {...reveal(100 * (index + 1))} />
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

/* ───────────────────────── AWARDS ───────────────────────── */
export function Awards() {
  const { intro, awards, standards, milestones } = AwardsData;
  return (
    <>
      <PageBanner path="/awards" />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <div className="qt-about-head">
            <div {...reveal(100)}><Eyebrow plain>{intro.eyebrow}</Eyebrow></div>
            <div>
              <SplitTitle text={intro.title} className="qt-h-lg" />
              <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
            </div>
          </div>
          <div className="qt-stat-row">
            {[
              { value: awards.length, label: copy.awards.industryAwards },
              { value: new Set(awards.map((award) => award.category)).size, label: copy.awards.awardCategories },
              { value: milestones.length, label: copy.awards.yearsOfMilestones },
            ].map((stat, index) => (
              <div key={stat.label} className="qt-stat" {...reveal(100 * (index + 1))}>
                <Odometer value={stat.value} className="qt-dark-num" />
                <h3>{stat.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.awards.ourAwards} title={copy.awards.recognitionForOurWork} light />
          <div className="qt-award-list">
            {awards.map((award, index) => (
              <article key={award.title} className="qt-award-card" {...reveal(100 * ((index % 3) + 1))}>
                <span className="qt-award-icon"><LuTrophy aria-hidden /></span>
                <span className="qt-award-year">{award.year}</span>
                <div>
                  <span className="qt-job-dept">{award.category}</span>
                  <h3>{award.title}</h3>
                  <p className="qt-award-org">{award.org}</p>
                  <p>{award.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.awards.ourStandards} title={copy.awards.thePracticesBehindTheRecognition} />
          <IconCards items={standards} />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.awards.milestones} title={copy.awards.ourJourneySoFar} />
          <ol className="qt-timeline">
            {milestones.map((item, index) => (
              <li key={item.year} {...reveal(100 * (index + 1))}>
                <span className="qt-timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

/* ───────────────────────── TESTIMONIALS ───────────────────────── */
export function Testimonials() {
  const { intro, items, outcomes } = TestimonialData;
  const average = items.reduce((sum, item) => sum + item.rating, 0) / items.length;
  return (
    <>
      <PageBanner path="/testimonials" />
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-rating-intro">
          <div>
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <SplitTitle text={intro.title} />
            <p className="qt-lead" {...reveal(200)}>{intro.text}</p>
          </div>
          <div className="qt-rating-box" {...reveal(200)}>
            <strong>{average.toFixed(1)}</strong>
            <span className="qt-stars" aria-label={formatCopy(copy.testimonials.averageRatingLabel, { rating: average.toFixed(1) })}>{[1, 2, 3, 4, 5].map((n) => <LuStar key={n} aria-hidden className={n <= Math.round(average) ? "is-on" : ""} />)}</span>
            <p>{copy.testimonials.ratingSummaryBefore}{items.length}{copy.testimonials.ratingSummaryAfter}</p>
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={5} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.testimonials.reviews} title={copy.testimonials.inOurClientsWords} light />
          <div className="qt-quote-grid">
            {items.map((item, index) => (
              <figure key={item.name} className="qt-quote-card" {...reveal(100 * ((index % 3) + 1))}>
                <LuQuote aria-hidden className="qt-quote-mark" />
                <span className="qt-stars" aria-label={formatCopy(copy.testimonials.ratingLabel, { rating: item.rating })}>{[1, 2, 3, 4, 5].map((n) => <LuStar key={n} aria-hidden className={n <= item.rating ? "is-on" : ""} />)}</span>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <span className="qt-avatar" aria-hidden="true">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                  <span><strong>{item.name}</strong><small>{item.role}, {item.company}</small></span>
                </figcaption>
                <span className="qt-quote-service">{item.service}</span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.testimonials.whyClientsStay} title={copy.testimonials.whatWorkingWithUsLooksLike} />
          <div className="qt-stat-row">
            {outcomes.map((stat, index) => (
              <div key={stat.label} className="qt-stat" {...reveal(100 * (index + 1))}>
                <Odometer value={stat.value} suffix={stat.suffix} className="qt-dark-num" />
                <h3>{stat.label}</h3>
              </div>
            ))}
          </div>
          <div className="qt-service-chips" {...reveal(200)}>
            {ServicesData.services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}><ItemIcon name={service.icon} />{service.title}</Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner title={copy.testimonials.callToAction} />
    </>
  );
}
