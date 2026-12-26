import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import { FerexMark } from "@/components/FerexMark";
import { useSiteContent } from "@/context/SiteContentContext";

export function SiteFooter() {
  const { content } = useSiteContent();

  return (
    <footer className="site-footer border-t border-border bg-white text-foreground">
      <div className="container-corporate py-16 lg:py-20">
        <div className="footer-grid">
          <div className="space-y-4">
            <a href="/#top" className="inline-flex items-center gap-3">
              <FerexMark className="size-9" />
              <div className="leading-none">
                <span className="font-display text-xl font-extrabold tracking-tight text-primary">
                  {content.corporate.brandName}
                  <span className="text-accent">.</span>
                </span>
                <span className="mt-1 block text-[0.58rem] font-bold uppercase tracking-[0.26em] text-muted-foreground">
                  Ventures
                </span>
              </div>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              An international group connecting Education, Global Trade, and Digital Solutions
              between India and Europe.
            </p>
          </div>

          <div>
            <p className="footer-heading">Divisions</p>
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
                      className="text-accent hover:text-primary"
                      aria-label={`${div.name} website`}
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading">Group</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/#identity" className="text-foreground/80 transition-colors hover:text-primary">
                  About
                </a>
              </li>
              <li>
                <a href="/#international" className="text-foreground/80 transition-colors hover:text-primary">
                  International
                </a>
              </li>
              <li>
                <a href="/#partnerships" className="text-foreground/80 transition-colors hover:text-primary">
                  Partnerships
                </a>
              </li>
              <li>
                <a href="/#leadership" className="text-foreground/80 transition-colors hover:text-primary">
                  Leadership
                </a>
              </li>
              <li>
                <a href="/#governance" className="text-foreground/80 transition-colors hover:text-primary">
                  Corporate Details
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Location</p>
            <div className="mt-4 flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <p>Kothamangalam, Ernakulam, Kerala 686691, India</p>
            </div>
            <a
              href="/#contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary-bright"
            >
              Get in Touch <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {content.corporate.legalName}.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/#governance" className="hover:text-primary">
              Company Details
            </a>
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
