import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Globe2,
  GraduationCap,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FerexMark } from "@/components/FerexMark";
import { ScrollProgressRail } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import type { DivisionId } from "@/data/defaultContent";

const DIVISION_ICON: Record<DivisionId, typeof GraduationCap> = {
  education: GraduationCap,
  trade: Globe2,
  digital: Code2,
};

const NAV_LINKS: ReadonlyArray<{
  num: string;
  label: string;
  href: string;
  isMega?: boolean;
}> = [
  { num: "01", label: "Identity", href: "/#identity" },
  { num: "02", label: "Overview", href: "/#overview" },
  { num: "03", label: "Divisions", href: "/#divisions", isMega: true },
  { num: "04", label: "International", href: "/#international" },
  { num: "05", label: "Partnerships", href: "/#partnerships" },
  { num: "06", label: "Leadership", href: "/#leadership" },
  { num: "07", label: "Governance", href: "/#governance" },
  { num: "08", label: "Contact", href: "/#contact" },
];

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const { content } = useSiteContent();
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isElevated = solid || scrolled;

  return (
    <>
      <header
        className={`site-header ${isElevated ? "site-header-scrolled" : ""} ${
          menuOpen ? "site-header-menu-open" : ""
        }`}
      >
        <div className="site-header-inner">
          <a
            href="/#top"
            className="group flex shrink-0 items-center gap-3 focus-visible:outline-primary"
            aria-label="FEREX Ventures Private Limited home"
            onClick={() => setMenuOpen(false)}
          >
            <FerexMark
              inverted={menuOpen}
              className="size-9 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-[1.22rem] font-extrabold tracking-tight transition-colors duration-300 ${
                  menuOpen ? "text-white" : "text-primary"
                }`}
              >
                {content.corporate.brandName}
                <span className={menuOpen ? "text-[#F3C4D4]" : "text-accent"}>.</span>
              </span>
              <span
                className={`mt-0.5 text-[0.58rem] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${
                  menuOpen ? "text-white/70" : "text-muted-foreground"
                }`}
              >
                Ventures Pvt. Ltd.
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <a href="/#identity" className="nav-pill-link">
              Identity
            </a>
            <a href="/#overview" className="nav-pill-link">
              Overview
            </a>

            <div
              className="nav-mega-trigger"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                className={`nav-pill-link flex items-center gap-1 ${megaOpen ? "text-primary" : ""}`}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
              >
                Divisions
                <ChevronDown
                  className={`size-3.5 transition-transform duration-300 ${
                    megaOpen ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>

              <div className={`nav-mega-panel ${megaOpen ? "is-open" : ""}`}>
                <div className="nav-mega-panel-head">
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                      Three Business Verticals
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Unified under {content.corporate.legalName}
                    </p>
                  </div>
                  <a
                    href="/#divisions"
                    onClick={() => setMegaOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Compare All <ArrowRight className="size-3.5" />
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-3 p-3">
                  {content.divisions.map((div) => {
                    const Icon = DIVISION_ICON[div.id];
                    return (
                      <div key={div.id} className="nav-mega-card group">
                        <a
                          href={`/#${div.id}`}
                          onClick={() => setMegaOpen(false)}
                          className="flex h-full flex-col"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="grid size-9 place-items-center rounded-xl bg-blush text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                              <Icon className="size-4" />
                            </span>
                            <span className="text-[0.62rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                              {div.number}
                            </span>
                          </div>
                          <p className="mt-3.5 font-display text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                            {div.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {div.verticalLabel}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[0.68rem] font-semibold text-primary">
                            Explore vertical <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </a>
                        {div.officialUrl && (
                          <a
                            href={div.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 border-t border-border/80 pt-2 text-[0.66rem] font-semibold text-accent hover:text-primary"
                          >
                            ferexeducation.com <ArrowUpRight className="size-3" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <a href="/#international" className="nav-pill-link">
              International
            </a>
            <a href="/#partnerships" className="nav-pill-link">
              Partnerships
            </a>
            <a href="/#leadership" className="nav-pill-link">
              Leadership
            </a>
            <a href="/#governance" className="nav-pill-link">
              Trust
            </a>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Link
              to="/admin"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              title="Management Content Portal"
            >
              <SlidersHorizontal className="size-3.5" />
              <span>CMS</span>
            </Link>
            <a href="/#contact" className="btn-burgundy-sheen inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white">
              <span>Corporate Enquiry</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>

          <button
            type="button"
            className={`hamburger-btn lg:hidden ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-mega-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="hamburger-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <ScrollProgressRail />
      </header>

      {/* Full-Screen Animated Burgundy Mega Mobile Navbar */}
      <div
        id="mobile-mega-menu"
        className={`mobile-mega-overlay lg:hidden ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-mega-watermark" aria-hidden="true">
          FEREX
        </div>
        <div className="mobile-mega-arc mobile-mega-arc-1" aria-hidden="true" />
        <div className="mobile-mega-arc mobile-mega-arc-2" aria-hidden="true" />

        <div className="mobile-mega-scroll">
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/15 pb-4">
            <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#F3C4D4]">
              <ShieldCheck className="size-3.5" />
              India · Poland Corridor
            </span>
            <span className="text-[0.65rem] font-medium text-white/60">
              3 Active Verticals
            </span>
          </div>

          <nav aria-label="Full-screen mobile navigation" className="mobile-mega-list">
            {NAV_LINKS.map((item, idx) => (
              <div
                key={item.num}
                className="mobile-mega-item"
                style={{ transitionDelay: menuOpen ? `${90 + idx * 45}ms` : "0ms" }}
              >
                {item.isMega ? (
                  <div className="py-3">
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="mobile-mega-link border-0 py-0"
                    >
                      <span className="mobile-mega-num">{item.num}</span>
                      <span className="mobile-mega-text">{item.label}</span>
                      <ArrowRight className="size-5 text-[#F3C4D4]" />
                    </a>
                    <div className="mt-3.5 grid gap-2 pl-9">
                      {content.divisions.map((div) => {
                        const Icon = DIVISION_ICON[div.id];
                        return (
                          <div
                            key={div.id}
                            className="flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-white/8 px-3.5 py-2.5 backdrop-blur-sm"
                          >
                            <a
                              href={`/#${div.id}`}
                              onClick={() => setMenuOpen(false)}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-sm font-semibold text-white"
                            >
                              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/12 text-[#F3C4D4]">
                                <Icon className="size-3.5" />
                              </span>
                              <span className="truncate">{div.name}</span>
                            </a>
                            {div.officialUrl ? (
                              <a
                                href={div.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/14 px-2.5 py-1 text-[0.65rem] font-semibold text-white"
                              >
                                Site <ArrowUpRight className="size-3" />
                              </a>
                            ) : (
                              <a
                                href={`/#${div.id}`}
                                onClick={() => setMenuOpen(false)}
                                className="text-white/60"
                                aria-label={`Go to ${div.name}`}
                              >
                                <ArrowRight className="size-3.5" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="mobile-mega-link"
                  >
                    <span className="mobile-mega-num">{item.num}</span>
                    <span className="mobile-mega-text">{item.label}</span>
                    <ArrowRight className="size-5 text-white/45 transition-transform" />
                  </a>
                )}
              </div>
            ))}
          </nav>

          <div
            className="mobile-mega-footer"
            style={{ transitionDelay: menuOpen ? "480ms" : "0ms" }}
          >
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-bold text-primary"
              >
                Enquire Now <ArrowRight className="size-3.5" />
              </a>
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-white"
              >
                <SlidersHorizontal className="size-3.5" /> CMS Portal
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-[0.68rem] text-white/65">
              <span>CIN: {content.corporate.statutory.cin}</span>
              <div className="flex items-center gap-4">
                <Link to="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-white">
                  Privacy
                </Link>
                <Link to="/terms" onClick={() => setMenuOpen(false)} className="hover:text-white">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
