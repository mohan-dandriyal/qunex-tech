import { HeaderData, FooterData, UiData as copy } from "@/types/template.type";
import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight, LuMail, LuMapPin, LuMessageCircle, LuPhone } from "react-icons/lu";
import { Particles } from "@/components/common/client";

export default function QunexFooter() {
  const footer = FooterData;
  const { contact } = footer;
  const [company, services] = footer.columns;
  return (
    <footer className="qt-footer">
      <Particles count={5} />
      <div className="qt-container">
        <div className="qt-footer-top">
          <Link href={copy.links.home} aria-label={HeaderData.logoAlt} className="qt-footer-logo">
            <Image src={HeaderData.logo} alt="" width={450} height={150} />
          </Link>
          <ul className="qt-footer-explore">
            {footer.explore.map((link) => <li key={link.url}><Link href={link.url}>{link.label}<LuArrowUpRight aria-hidden /></Link></li>)}
          </ul>
        </div>
        <div className="qt-footer-grid ">

          <div>
            <h2>{footer.aboutTitle}</h2>
            <p>{footer.description}</p>
            <Link href={copy.links.contact} className="qt-footer-call">
              <span className="qt-footer-call-icon"><LuMessageCircle aria-hidden /></span>
              <span><small>{footer.callLabel}</small><strong>{copy.shared.getInTouch}</strong></span>
            </Link>
          </div>

          <div>
            <h2>{company.title}</h2>
            <ul>{company.links.map((link) => <li key={link.url}><Link href={link.url}>{link.label}</Link></li>)}</ul>
          </div>

          <div>
            <h2>{services.title}</h2>
            <ul>{services.links.map((link) => <li key={link.url}><Link href={link.url}>{link.label}</Link></li>)}</ul>
          </div>

          <div>
            <h2>{copy.shared.contact}</h2>
            <ul className="qt-footer-contact">
              <li><LuMapPin aria-hidden /><span>{contact.address.slice(1).join(", ")}</span></li>
              <li><LuPhone aria-hidden /><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li><LuMail aria-hidden /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="qt-footer-bottom flex-col-reverse md:flex-row text-center justify-center md:justify-between items-center">
          <p>
            © {footer.copyright}{" "}
            <span className="qt-credit">{footer.poweredBy.prefix} <a href={footer.poweredBy.url} target="_blank" rel="noopener">{footer.poweredBy.label}</a></span>
          </p>
          <ul>{footer.bottomLinks.map((link) => <li key={link.url}><Link href={link.url}>{link.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
