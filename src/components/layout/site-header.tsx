"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@site/data/studio";
import { BrandMark } from "@site/components/ui/brand-mark";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#inicio");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigation
      .map((item) => item.href.replace("#", ""))
      .filter(Boolean);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-header__inner container">
        <a
          className="site-header__brand"
          href="#inicio"
          aria-label="<D || M/> — Desarrollo Web, ir al inicio"
        >
          <BrandMark />
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHref === item.href ? "is-current" : ""}
              aria-current={activeHref === item.href ? "page" : undefined}
            >
              <span className="desktop-nav__index">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contacto">
          <span>Hablemos</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
        <MobileMenu items={navigation} />
      </div>
    </header>
  );
}
