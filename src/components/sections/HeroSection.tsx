import { ArrowRight, ArrowUpRight, Code2, Globe2, GraduationCap } from "lucide-react";
import { MarqueeRibbon, Reveal } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import corporateHqImg from "@/assets/generated/corporate-hq.jpg";
import educationCampusImg from "@/assets/generated/education-campus.jpg";
import corridorPolandImg from "@/assets/generated/corridor-poland.jpg";

export function HeroSection() {
  const { content } = useSiteContent();

  const marqueeItems = [
    "FEREX Education",
    "Poland & Europe",
    "FEREX Global Trade",
    "Cross-Border Sourcing",
    "FEREX Digital",
    "Software & Automation",
    "India — Europe Corridor",
  ];

  return (
    <>
      <section className="hero-editorial">
        <div className="hero-ambient-glow" aria-hidden="true" />

        <div className="container-corporate">
          <div className="hero-editorial-grid">
            {/* Left Minimal Typography Column */}
            <div className="hero-editorial-copy">
              <Reveal variant="up">
                <p className="hero-kicker">
                  <span className="hero-kicker-line" aria-hidden="true" />
                  {content.corporate.heroEyebrow}
                </p>
              </Reveal>

              <Reveal variant="up" delay={70}>
                <h1 className="hero-headline mt-6">
                  {content.corporate.heroTitle}
                  <br />
                  <span className="font-serif-accent text-primary">
                    {content.corporate.heroAccent}
                  </span>
                </h1>
              </Reveal>

              <Reveal variant="up" delay={140}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {content.corporate.heroSubtitle}
                </p>
              </Reveal>

              <Reveal variant="up" delay={210}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#divisions"
                    className="btn-burgundy-sheen inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-semibold text-white"
                  >
                    <span>Explore Divisions</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-semibold text-primary transition-all hover:border-primary/45 hover:bg-blush"
                  >
                    <span>Get in Touch</span>
                  </a>
                </div>
              </Reveal>

              {/* Refined Minimal Division Switcher Strip */}
              <Reveal variant="up" delay={280}>
                <div className="hero-division-rail mt-12">
                  <a
                    href="#education"
                    className="hero-division-chip group"
                  >
                    <GraduationCap className="size-4 text-primary" />
                    <div>
                      <span className="block text-xs font-bold text-foreground group-hover:text-primary">
                        Education
                      </span>
                      <span className="block text-[0.65rem] text-muted-foreground">
                        ferexeducation.com
                      </span>
                    </div>
                  </a>
                  <a href="#trade" className="hero-division-chip group">
                    <Globe2 className="size-4 text-primary" />
                    <div>
                      <span className="block text-xs font-bold text-foreground group-hover:text-primary">
                        Global Trade
                      </span>
                      <span className="block text-[0.65rem] text-muted-foreground">
                        Cross-Border
                      </span>
                    </div>
                  </a>
                  <a href="#digital" className="hero-division-chip group">
                    <Code2 className="size-4 text-primary" />
                    <div>
                      <span className="block text-xs font-bold text-foreground group-hover:text-primary">
                        Digital
                      </span>
                      <span className="block text-[0.65rem] text-muted-foreground">
                        Software &amp; AI
                      </span>
                    </div>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right Architectural Editorial Composition (replaces old globe) */}
            <Reveal variant="clip" delay={120}>
              <div className="hero-visual-mosaic">
                <div className="hero-visual-primary img-frame">
                  <img
                    src={corporateHqImg}
                    alt="Sunlit architectural atrium with white marble floors and deep burgundy seating"
                    className="hero-ken-burns"
                  />
                  <div className="hero-primary-scrim" aria-hidden="true" />
                  <div className="hero-primary-caption">
                    <span className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-[#F5CCD9]">
                      FEREX Ventures
                    </span>
                    <p className="mt-1 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                      Three focused divisions. One international vision.
                    </p>
                  </div>
                </div>

                <div className="hero-visual-secondary-row">
                  <div className="hero-visual-sub img-frame">
                    <img
                      src={educationCampusImg}
                      alt="International students walking across a European university campus"
                    />
                    <a
                      href="https://ferexeducation.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-sub-pill"
                    >
                      <span>FEREX Education</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>

                  <div className="hero-visual-sub img-frame">
                    <img
                      src={corridorPolandImg}
                      alt="Modern Warsaw skyline at dawn reflecting warm rose morning light"
                    />
                    <span className="hero-sub-pill">
                      <span>India · Poland</span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <MarqueeRibbon items={marqueeItems} />
    </>
  );
}
