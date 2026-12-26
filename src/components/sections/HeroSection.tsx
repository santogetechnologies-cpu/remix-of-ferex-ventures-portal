import { ArrowRight, ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { MarqueeRibbon, Reveal } from "@/components/Motion";
import { useSiteContent } from "@/context/SiteContentContext";
import { resolveAssetUrl } from "@/lib/assets";
import earthAsset from "@/assets/ferex-earth-blue.jpg.asset.json";
import planeAsset from "@/assets/plane.png.asset.json";

export function HeroSection() {
  const { content } = useSiteContent();

  const marqueeItems = [
    content.corporate.legalName,
    "FEREX Education · ferexeducation.com",
    "FEREX Global Trade · Cross-Border Sourcing",
    "FEREX Digital · Software & Automation",
    `CIN: ${content.corporate.statutory.cin}`,
    "India — Poland Business Corridor",
    "Incorporated 5 February 2026",
  ];

  return (
    <>
      <section className="hero-section">
        <div className="hero-subtle-grid" aria-hidden="true" />

        <div className="container-corporate">
          <div className="hero-grid">
            <div className="max-w-2xl">
              <Reveal variant="up">
                <span className="eyebrow">
                  <ShieldCheck className="size-3.5 shrink-0" />
                  <span>{content.corporate.heroEyebrow}</span>
                </span>
              </Reveal>

              <Reveal variant="up" delay={80}>
                <h1 className="mt-7 font-display text-[clamp(2.85rem,6.4vw,5.4rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-foreground">
                  {content.corporate.heroTitle}
                  <br />
                  <span className="font-serif-accent text-primary">
                    {content.corporate.heroAccent}
                  </span>
                </h1>
              </Reveal>

              <Reveal variant="up" delay={160}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.08rem]">
                  {content.corporate.heroSubtitle}
                </p>
              </Reveal>

              <Reveal variant="up" delay={240}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#divisions"
                    className="btn-burgundy-sheen inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-7 text-sm font-semibold text-white"
                  >
                    <span>Explore Our Divisions</span>
                    <ArrowRight className="size-4" />
                  </a>
                  <a
                    href="#governance"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-white px-6 text-sm font-semibold text-primary transition-all hover:border-primary/45 hover:bg-blush"
                  >
                    <span>Statutory Profile</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </Reveal>

              <Reveal variant="up" delay={320}>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
                  <a
                    href="https://ferexeducation.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-primary transition-colors hover:text-accent"
                  >
                    <span className="size-2 rounded-full bg-primary" />
                    <span className="font-semibold">FEREX Education</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#trade"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                  >
                    <span className="size-2 rounded-full bg-accent/65" />
                    <span>FEREX Global Trade</span>
                  </a>
                  <a
                    href="#digital"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                  >
                    <span className="size-2 rounded-full bg-primary/45" />
                    <span>FEREX Digital</span>
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal variant="scale" delay={140}>
              <div className="hero-globe-stage">
                <div className="globe-orbit-ring globe-orbit-ring-outer" aria-hidden="true" />
                <div className="globe-orbit-ring globe-orbit-ring-inner" aria-hidden="true" />

                <div className="globe-tag globe-tag-top">
                  <MapPin className="size-3.5 text-accent" />
                  <span>Poland · Europe Corridor</span>
                </div>

                <div className="earth" role="img" aria-label="Animated global corridor globe connecting India and Poland">
                  <div className="earth-track">
                    <img src={resolveAssetUrl(earthAsset.url)} alt="" />
                    <img src={resolveAssetUrl(earthAsset.url)} alt="" />
                  </div>
                  <div className="earth-burgundy-tint" aria-hidden="true" />
                  <div className="plane-orbit" aria-hidden="true">
                    <img src={resolveAssetUrl(planeAsset.url)} alt="" />
                  </div>
                </div>

                <div className="globe-tag globe-tag-bottom">
                  <span className="size-2 rounded-full bg-primary" />
                  <span>Kerala, India · Corporate Base</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal variant="up" delay={360}>
            <div className="hero-stat-strip mt-14 lg:mt-16">
              <div className="bg-white px-5 py-4 sm:px-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Incorporated
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-primary">
                  {content.corporate.statutory.incorporationDate}
                </p>
              </div>
              <div className="bg-white px-5 py-4 sm:px-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Corporate Identity (CIN)
                </p>
                <p className="mt-1.5 truncate font-display text-sm font-bold text-foreground sm:text-[0.95rem]">
                  {content.corporate.statutory.cin}
                </p>
              </div>
              <div className="bg-white px-5 py-4 sm:px-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Registered Seat
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-foreground">
                  Ernakulam, Kerala
                </p>
              </div>
              <div className="bg-white px-5 py-4 sm:px-6">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Business Verticals
                </p>
                <p className="mt-1.5 font-display text-base font-bold text-primary">
                  03 Focused Divisions
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <MarqueeRibbon items={marqueeItems} />
    </>
  );
}
