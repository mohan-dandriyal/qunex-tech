import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuExternalLink } from "react-icons/lu";
import { UiData } from "@/types/template.type";
import type { SocialLink, TeamMember } from "@/types/template.type";
import { formatCopy } from "./copy";

const socialIcons = {
  facebook: FaFacebookF, x: FaXTwitter, instagram: FaInstagram,
  linkedin: FaLinkedinIn, github: FaGithub, youtube: FaYoutube,
} as const;

/** Social profile links; each opens in a new tab and is labelled for screen readers. */
export function SocialLinks({ items, name, className }: { items: SocialLink[]; name: string; className?: string }) {
  return (
    <ul className={className}>
      {items.map(({ platform, label, url }) => {
        const Icon = Object.hasOwn(socialIcons, platform)
          ? socialIcons[platform as keyof typeof socialIcons]
          : LuExternalLink;
        return (
          <li key={platform}>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={formatCopy(UiData.team.socialProfileLabel, { name, platform: label })}>
              <Icon aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}


export default function TeamCard({ member, sizes, dark, style, ...rest }: {
  member: TeamMember; sizes: string; dark?: boolean; style?: CSSProperties;
} & Record<`data-${string}`, string>) {
  const href = `/team/${member.slug}`;
  return (
    <article className={`qt-tcard${dark ? " is-dark" : ""}`} style={style} {...rest}>
      <div className="qt-tcard-img">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="qt-tcard-photo">
          <Image src={member.image} alt="" fill sizes={sizes} />
          <span className="qt-tcard-tag">{member.tag}</span>
        </Link>
        <SocialLinks items={member.socials} name={member.name} className="qt-tcard-social" />

        <div className=" a absolute left-[50%] bottom-2 rounded-md p-2 bg-white px-2 w-[95%]  "
          style={{
            transform: "translate(-50%)"
          }}>
          <span className="qt-tcard-role">/ {member.role} /</span>
          <h3>
            <Link href={href}>{member.name}</Link>
          </h3>
        </div>
      </div>

    </article>
  );
}
