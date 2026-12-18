import { HeaderData, ContactData, QuoteData, FaqPageData, EngagementsData, IndustriesData, ProjectsData, ArticlesData, FormsData, CareersData, FooterData, serviceLinks, UiData as copy } from "@/types/template.type";
import { pageMeta } from "@/components/common/metadata";
import { formatCopy } from "@/components/common/copy";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight, LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import type { LegalDoc } from "@/types/template.type";
import { Particles } from "@/components/common/client";
import { Eyebrow, SplitTitle, reveal } from "@/components/common/motion";
import { CtaBanner, Faq, IconCards, ItemIcon, Steps, images } from "@/components/common/parts";
import Form from "@/components/common/Form";
import InnerPageBanner from "@/components/common/InnerPageBanner";
import { HelpBox, SectionHead, Widget } from "@/components/common/shared";

function PageBanner({ path, parent }: { path: string; parent?: { label: string; url: string } }) {
  const meta = pageMeta(path);
  return <InnerPageBanner title={meta.title} eyebrow={meta.eyebrow} image={meta.image} crumbs={[...(parent ? [parent] : []), { label: meta.title }]} />;
}

/** Address / phone / email / hours cards. */
function ContactCards() {
  const { contact } = FooterData;
  const cards = [
    { icon: LuMapPin, title: copy.contact.visitUs, lines: contact.address, href: contact.mapUrl, cta: copy.contact.getDirections, external: true },
    { icon: LuPhone, title: copy.contact.callUs, lines: [contact.phone, copy.contact.phoneHours], href: contact.phoneHref, cta: copy.contact.callNow },
    { icon: LuMail, title: copy.contact.emailUs, lines: [contact.email, contact.careersEmail], href: `mailto:${contact.email}`, cta: copy.contact.sendAnEmail },
    { icon: LuClock, title: copy.contact.workingHours, lines: contact.hours.map((h) => `${h.days}: ${h.time}`) },
  ];
  return (
    <div className="qt-contact-cards">
      {cards.map(({ icon: Icon, title, lines, href, cta, external }, index) => (
        <div key={title} className="qt-contact-card" {...reveal(100 * (index + 1))}>
          <span className="qt-contact-icon"><Icon aria-hidden /></span>
          <h3>{title}</h3>
          {lines.map((line) => <p key={line}>{line}</p>)}
          {href && <a href={href} className="qt-learn-more" target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{cta} <LuArrowRight aria-hidden /></a>}
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
export function FaqPage() {
  const { intro, groups } = FaqPageData;
  return (
    <>
      <PageBanner path="/faq" />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={intro.eyebrow} title={intro.title} text={intro.text} />
          <nav className="qt-faq-nav" aria-label={copy.faq.faqCategories} {...reveal(200)}>
            {groups.map((group, index) => <a key={group.title} href={`#faq-${index}`}><ItemIcon name={group.icon} />{group.title}<span>{group.items.length}</span></a>)}
          </nav>
        </div>
      </section>
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-faq-groups">
          {groups.map((group, index) => (
            <div key={group.title} id={`faq-${index}`} className="qt-faq-group">
              <div className="qt-faq-group-head" {...reveal(100)}>
                <span className="qt-icon-card-icon"><ItemIcon name={group.icon} /></span>
                <h2>{group.title}</h2>
              </div>
              <Faq items={group.items} name={`faq-${index}`} />
            </div>
          ))}
        </div>
      </section>
      <section className="qt-section qt-dark">
        <Particles count={4} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.faq.stillHaveQuestions} title={copy.faq.talkToARealPerson} text={copy.faq.responseTime} light />
          <ContactCards />
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── CONTACT ───────────────────────── */
export function Contact() {
  const { intro, options } = ContactData;
  return (
    <>
      <PageBanner path="/contact" />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.contact.contactDetails} title={copy.contact.wereEasyToReach} />
          <ContactCards />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-contact-layout">
          <div className="qt-contact-form" {...reveal(100)}>
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <SplitTitle text={intro.title} />
            <p>{intro.text}</p>
            <Form mode="contact" copy={FormsData} services={serviceLinks} email={FooterData.contact.email} />
          </div>
          <div className="qt-map" {...reveal(200)}>
            <iframe
              title={formatCopy(copy.contact.mapLabel, { address: FooterData.contact.address.slice(1).join(", ") })}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(FooterData.contact.address.slice(1).join(", "))}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={4} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.contact.otherWaysToConnect} title={copy.contact.findTheRightNextStep} light />
          <div className="qt-icon-cards is-dark">
            {options.map((option, index) => (
              <Link key={option.title} href={option.link.url} className="qt-icon-card" {...reveal(100 * (index + 1))}>
                <span className="qt-icon-card-icon"><ItemIcon name={option.icon} /></span>
                <h3>{option.title}</h3>
                <p>{option.text}</p>
                <span className="qt-learn-more">{option.link.label} <LuArrowRight aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.shared.faq}</Eyebrow>
            <SplitTitle text={copy.contact.beforeYouGetInTouch} />
          </div>
          <Faq name="contact-faq" />
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── REQUEST A QUOTE ───────────────────────── */
export function RequestQuote() {
  const { intro, next } = QuoteData;
  return (
    <>
      <PageBanner path="/request-quote" />
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout is-right">
          <div className="qt-contact-form" {...reveal(100)}>
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <SplitTitle text={intro.title} />
            <p>{intro.text}</p>
            <Form mode="quote" copy={FormsData} services={serviceLinks} email={FooterData.contact.email} />
          </div>
          <aside className="qt-sidebar">
            <Widget title={copy.resources.whatHappensNext}>
              <ol className="qt-next-steps">
                {next.map((step) => <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>)}
              </ol>
            </Widget>
            <HelpBox image={images.cloud} />
          </aside>
        </div>
      </section>

      <section className="qt-section qt-dark">
        <Particles count={4} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.resources.engagementOptions} title={copy.resources.chooseHowWeWorkTogether} light />
          <IconCards items={EngagementsData.items} dark />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.resources.ourProcess} title={copy.resources.fromFirstCallToLaunch} />
          <Steps />
        </div>
      </section>

      <section className="qt-section qt-gradient">
        <div className="qt-container qt-side-layout">
          <div className="qt-heading qt-sticky">
            <Eyebrow>{copy.resources.pricingQuestions}</Eyebrow>
            <SplitTitle text={copy.resources.howBudgetsAndContractsWork} />
          </div>
          <Faq items={FaqPageData.groups[1].items} name="quote-faq" />
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── LEGAL ───────────────────────── */
export function Legal({ path, doc }: { path: string; doc: LegalDoc }) {
  const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <>
      <PageBanner path={path} />
      <section className="qt-section qt-gradient">
        <div className="qt-container qt-detail-layout">
          <aside className="qt-sidebar">
            <Widget title={copy.legal.onThisPage}>
              <ol className="qt-toc">{doc.sections.map((section) => <li key={section.title}><a href={`#${slug(section.title)}`}>{section.title}</a></li>)}</ol>
            </Widget>
          </aside>
          <article className="qt-detail-body qt-legal">
            <p className="qt-legal-updated">{copy.legal.lastUpdated + " "}{doc.updated}</p>
            <p className="qt-lead">{doc.summary}</p>
            {doc.sections.map((section, index) => (
              <section key={section.title} id={slug(section.title)}>
                <h2><span>{String(index + 1).padStart(2, "0")}.</span> {section.title}</h2>
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
      </section>
      <section className="qt-section qt-dark">
        <Particles count={4} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.legal.questions} title={copy.legal.contactUsAboutThisPolicy} light />
          <ContactCards />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

/* ───────────────────────── SITEMAP ───────────────────────── */
export function Sitemap() {
  const groups = [
    { title: copy.sitemap.mainPages, links: [{ label: copy.shared.home, url: copy.links.home }, ...HeaderData.navigation.slice(1).map(({ label, url }) => ({ label, url })), HeaderData.cta] },
    FooterData.columns[0],
    FooterData.columns[1],
    { title: copy.shared.industries, links: IndustriesData.industries.map((item) => ({ label: item.title, url: `/industries/${item.slug}` })) },
    { title: copy.shared.portfolio, links: ProjectsData.projects.map((item) => ({ label: item.title, url: `/portfolio/${item.slug}` })) },
    { title: copy.shared.blog, links: ArticlesData.posts.map((item) => ({ label: item.title, url: `/blog/${item.slug}` })) },
    { title: copy.shared.careers, links: CareersData.jobs.map((item) => ({ label: item.title, url: `/careers/${item.slug}` })) },
    { title: copy.sitemap.helpLegal, links: [{ label: copy.shared.faq, url: copy.links.faq }, ...FooterData.bottomLinks] },
  ];
  return (
    <>
      <PageBanner path="/sitemap" />
      <section className="qt-section qt-gradient">
        <div className="qt-container">
          <SectionHead eyebrow={copy.sitemap.allPages} title={copy.sitemap.everythingOnOurWebsite} />
          <div className="qt-directory">
            {groups.map((group, index) => (
              <div key={group.title} {...reveal(100 * ((index % 3) + 1))}>
                <h3>{group.title}</h3>
                <ul>{group.links.map((link) => <li key={link.url}><Link href={link.url}>{link.label}<LuArrowUpRight aria-hidden /></Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="qt-section qt-dark">
        <Particles count={4} />
        <div className="qt-container">
          <SectionHead eyebrow={copy.shared.contact} title={copy.sitemap.cantFindWhatYouNeed} light />
          <ContactCards />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
