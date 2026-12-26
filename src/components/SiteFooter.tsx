import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, MapPin, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { FerexMark } from "@/components/FerexMark";
import { useSiteContent } from "@/context/SiteContentContext";

export function SiteFooter() {
  const { content } = useSiteContent();

  return (
    <footer className="site-footer border-t border-border bg-white text-foreground">
      <div className="container-corporate py-16 lg:py-20">
        <div className="footer-grid">
          <div className="space-y-5">
            <a href="/#top" className="inline-flex items-center gap-3">
              <FerexMark className="size-10" />
              <div className="leading-none">
                <span className="font-display text-2xl font-extrabold tracking-tight text-primary">
                  {content.corporate.brandName}
                  <span className="text-accent">.</span>
                </span>
                <span className="mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Ventures Private Limited
                </span>
              </div>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {content.corporate.tagline}. Operating strictly across three focused verticals:
              FEREX Education, FEREX Global Trade, and FEREX Digital.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-blush px-3.5 py-1.5 text-[0.7rem] font-semibold text-primary">
              <ShieldCheck className="size-3.5 shrink-0" />
              <span>CIN: {content.corporate.statutory.cin}</span>
            </div>
          </div>

          <div>
            <p className="footer-heading">Business Divisions</p>
            <ul className="mt-4 space-y-3 text-sm">
              {content.divisions.map((div) => (
                <li key={div.id} className="flex items-center gap-2">
                  <a
                    href={`/#${div.id}`}
                    className="font-medium text-foreground/80 transition-colors hover:text-primary"
                  >
                    {div.name}
                  </a>
                  {div.officialUrl && (
                    <a
                      href={div.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-accent hover:text-primary"
                      aria-label={`${div.name} official website`}
                    >
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading">Corporate</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/#identity" className="text-foreground/80 transition-colors hover:text-primary">
                  Corporate Identity
                </a>
              </li>
              <li>
                <a href="/#overview" className="text-foreground/80 transition-colors hover:text-primary">
                  Company Overview
                </a>
              </li>
              <li>
                <a href="/#international" className="text-foreground/80 transition-colors hover:text-primary">
                  International Presence
                </a>
              </li>
              <li>
                <a href="/#partnerships" className="text-foreground/80 transition-colors hover:text-primary">
                  Partnerships
                </a>
              </li>
              <li>
                <a href="/#leadership" className="text-foreground/80 transition-colors hover:text-primary">
                  Leadership & Management
                </a>
              </li>
              <li>
                <a href="/#governance" className="text-foreground/80 transition-colors hover:text-primary">
                  Documentation & Trust
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Registered Office</p>
            <div className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-foreground">{content.corporate.legalName}</p>
                <p className="mt-1">{content.corporate.statutory.registeredAddress}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href="/#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-bright"
              >
                Contact Group <ArrowUpRight className="size-3.5" />
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-blush"
              >
                <SlidersHorizontal className="size-3.5" /> CMS
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {content.corporate.legalName}. Incorporated{" "}
            {content.corporate.statutory.incorporationDate} under the Companies Act, 2013.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={content.corporate.statutory.mcaPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-primary"
            >
              Verify on mca.gov.in <ArrowUpRight className="size-3" />
            </a>
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
