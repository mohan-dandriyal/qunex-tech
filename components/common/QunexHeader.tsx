"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuChevronDown, LuMenu, LuX } from "react-icons/lu";
import type { HeaderDataType } from "@/types/template.type";

type HeaderProps = HeaderDataType & {
  homeHref: string; skipLabel: string; menuLabel: string; navigationLabel: string;
};

export default function QunexHeader({ data }: { data: HeaderProps }) {
  const path = usePathname();
  const [opened, setOpened] = useState("");
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeNavigation = () => { setOpened(""); setMobile(false); };

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) { setOpened(""); setMobile(false); }
    };
    const onScroll = () => setScrolled(scrollY > 50);
    onScroll();
    document.addEventListener("pointerdown", closeOutside);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { document.removeEventListener("pointerdown", closeOutside); removeEventListener("scroll", onScroll); };
  }, []);

  const solid = scrolled || mobile;

  return (
    <header
      ref={header}
      className={`qt-header ${solid ? "is-solid" : "is-transparent"} ${scrolled ? "is-scrolled" : ""}`}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (opened) { document.getElementById(`qt-trigger-${opened}`)?.focus(); setOpened(""); }
        else if (mobile) { menuButton.current?.focus(); setMobile(false); }
      }}
    >
      <a className="qt-skip" href="#main-content">{data.skipLabel}</a>
      <div className="qt-navbar">
        <div className="qt-container qt-navbar-row">
          <Link href={data.homeHref} aria-label={data.logoAlt} className="qt-brand" onClick={closeNavigation}>
            <Image src={data.logo} alt="" width={450} height={150} preload />
          </Link>
          <nav aria-label={data.navigationLabel} id="qt-navigation" className={`qt-nav ${mobile ? "is-open" : ""}`}>
            <ul className="qt-nav-list">
              {data.navigation.map((item, index) => {
                const id = String(index);
                const isOpen = opened === id;
                const isActive = path === item.url || item.children?.some((group) => group.links.some((link) => path === link.url));
                return (
                  <li key={item.label} className={`qt-nav-item ${isActive ? "is-active" : ""} ${item.children ? "has-sub" : ""}`}
                    onMouseEnter={() => item.children && innerWidth > 1080 && setOpened(id)}
                    onMouseLeave={() => item.children && innerWidth > 1080 && setOpened("")}>
                    {item.children ? (
                      <button type="button" id={`qt-trigger-${id}`} aria-expanded={isOpen} aria-controls={`qt-sub-${id}`} onClick={() => setOpened(isOpen ? "" : id)}>
                        {item.label}<LuChevronDown aria-hidden />
                      </button>
                    ) : (
                      <Link href={item.url} aria-current={path === item.url ? "page" : undefined} onClick={closeNavigation}>{item.label}</Link>
                    )}
                    {item.children && (
                      <div id={`qt-sub-${id}`} className={`qt-dropdown ${isOpen ? "is-open" : ""}`}>
                        {item.overview && <Link className="qt-dropdown-overview" href={item.overview.url} onClick={closeNavigation}>{item.overview.label}<LuArrowUpRight aria-hidden /></Link>}
                        {item.children.map((group) => (
                          <ul key={group.title} aria-label={group.title}>
                            {group.links.map((link) => (
                              <li key={link.url}><Link href={link.url} aria-current={path === link.url ? "page" : undefined} onClick={closeNavigation}>{link.label}</Link></li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link className="qt-btn qt-nav-mobile-cta" href={data.cta.url} onClick={closeNavigation}>{data.cta.label}</Link>
          </nav>
          <div className="qt-nav-actions">
            <Link className="qt-btn qt-btn-sm" href={data.cta.url} onClick={closeNavigation}>{data.cta.label}</Link>
            <button ref={menuButton} className="qt-menu-toggle" type="button" aria-label={data.menuLabel} aria-expanded={mobile} aria-controls="qt-navigation"
              onClick={() => { setMobile(!mobile); setOpened(""); }}>
              {mobile ? <LuX aria-hidden /> : <LuMenu aria-hidden />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
