import { FerexAdvisor } from "@/components/FerexAdvisor";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, GraduationCap, Globe2, Snowflake, Code2, Menu, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { resolveAssetUrl } from "@/lib/assets";
import earthAsset from "@/assets/ferex-earth-blue.jpg.asset.json";
import planeAsset from "@/assets/plane.png.asset.json";
import socialShareAsset from "@/assets/ferex-social-share.jpg.asset.json";
import educationStudentsAsset from "@/assets/teenagers-watching-some-videos_1098-2569.jpg.asset.json";
import tradePortAsset from "@/assets/industrial-port-container-yard.jpg.asset.json";
import frozenAsset from "@/assets/technologist-white-coat-is-warehouse-cheese-shop-production-butter-cheese-quality-control-dairy-plant-racks-with-cheese_645730-483.jpg.asset.json";
import digitalAnalystAsset from "@/assets/digital-analyst.jpg.asset.json";

const socialShareUrl = resolveAssetUrl(socialShareAsset.url);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ferex Ventures | Building Opportunities" },
      { name: "description", content: "One group connecting education, global trade, frozen food distribution, and digital solutions for long-term growth." },
      { property: "og:title", content: "Ferex Ventures | Building Opportunities" },
      { property: "og:description", content: "One group. Four business verticals. Endless possibilities." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: socialShareUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: socialShareUrl },
    ],
  }),
  component: Index,
});

const businesses = [
  {
    id: "education", number: "01", name: "Ferex Education", strap: "Your Journey. Our Guidance. Your Future.",
    copy: "We help students navigate international education opportunities with structured guidance across university applications, documentation, admissions, visa processes, and related services.",
    services: ["Education Counselling", "University Selection", "Application Support", "Admission Assistance", "Document Guidance", "Visa Assistance", "Process Tracking", "Student Support"],
    cta: "Start Your Education Journey", images: [resolveAssetUrl(educationStudentsAsset.url)],
  },
  {
    id: "trade", number: "02", name: "Ferex Global Trade", strap: "Connecting Markets. Moving Opportunities.",
    copy: "We connect businesses with international trade opportunities through structured sourcing, order coordination, documentation, shipment management, and transaction support.",
    services: ["International Sourcing", "Product Procurement", "Import & Export Coordination", "Trade Order Management", "Commercial Documentation", "Shipment Coordination", "Compliance Documentation", "International Business Support"],
    cta: "Discuss Your Trade Requirement", images: [resolveAssetUrl(tradePortAsset.url)],
  },
  {
    id: "frozen", number: "03", name: "Rimi Frozen", strap: "Quality Products. Reliable Distribution.",
    copy: "Rimi Frozen supplies frozen food products to distributors, wholesalers, retailers, food businesses, and institutional buyers through a dependable distribution network.",
    services: ["Frozen Food Distribution", "Wholesale Supply", "Retail Supply", "Distributor Partnerships", "Bulk Orders", "Availability Management", "Delivery Coordination", "Batch & Product Tracking"],
    cta: "Become a Business Partner", images: [resolveAssetUrl(frozenAsset.url)],
  },
  {
    id: "digital", number: "04", name: "Ferex Digital", strap: "Digital Solutions Built Around Your Business.",
    copy: "We create websites, digital platforms, business applications, and automation around real requirements—improving operations, customer experiences, and digital presence.",
    services: ["Business Websites", "Custom Web Applications", "Mobile Applications", "CRM & ERP Systems", "Process Automation", "AI-Powered Solutions", "Business Dashboards", "E-Commerce & Integration"],
    cta: "Discuss Your Project", images: [resolveAssetUrl(digitalAnalystAsset.url)],
  },
];

const businessIcons = [GraduationCap, Globe2, Snowflake, Code2];

const principles = [
  ["Industry-Focused", "Specialized businesses that understand the requirements of different markets."],
  ["Relationship-Driven", "Long-term relationships matter more than one-time transactions."],
  ["Process-Focused", "Clear processes create dependable outcomes across every engagement."],
  ["Growth-Oriented", "We seek new partnerships, markets, and meaningful ways to create value."],
  ["Technology-Enabled", "Technology improves efficiency, communication, tracking, and decisions."],
];

const audiences = [
  ["Students & Families", "International education opportunities and professional guidance.", "Talk to Ferex Education"],
  ["Importers & Exporters", "Sourcing, trade coordination, and international opportunities.", "Talk to Global Trade"],
  ["Retailers & Wholesalers", "Reliable frozen food supply and distribution partnerships.", "Talk to Rimi Frozen"],
  ["Businesses & Organizations", "Websites, software, automation, ERP, CRM, and digital solutions.", "Talk to Ferex Digital"],
  ["Business Partners", "Distribution, sourcing, partnerships, and new business opportunities.", "Partner with Ferex"],
];

const faqs = [
  ["What is Ferex Ventures?", "Ferex Ventures is a diversified business group operating across Education, Global Trade, Frozen Food Distribution, and Digital Solutions."],
  ["Which businesses operate under Ferex Ventures?", "The portfolio includes Ferex Education, Ferex Global Trade, Rimi Frozen, and Ferex Digital."],
  ["Can I contact Ferex Ventures for a business partnership?", "Yes. Ferex Ventures welcomes relevant partnership and business development enquiries across its operating verticals."],
  ["Can Ferex Digital build custom software?", "Yes. Ferex Digital works on websites, applications, automation, CRM, ERP, AI solutions, dashboards, and integrations."],
  ["Does Ferex Education help with international education?", "Yes. Guidance includes counselling, university selection, applications, documentation, admissions, and visa-related processes."],
  ["Can retailers and wholesalers purchase from Rimi Frozen?", "Business buyers can enquire about product availability, wholesale supply, distribution, and partnership opportunities."],
  ["Can Ferex Global Trade support international sourcing?", "Yes. Businesses can submit sourcing, procurement, import, export, and international trade requirements."],
];

function Logo() {
  return <a href="#top" className="font-display text-[1.7rem] font-semibold leading-none text-primary" aria-label="Ferex Ventures home">FEREX<span className="text-accent">.</span></a>;
}

function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <a href={href} className={`group inline-flex items-center gap-3 text-sm font-semibold ${light ? "text-primary-foreground" : "text-primary"}`}>{children}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></a>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const move = () => document.documentElement.style.setProperty("--page-scroll", `${window.scrollY}px`);
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main id="top" className="overflow-hidden bg-background">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="relative z-50 mx-auto grid h-18 max-w-[1440px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 bg-background/90 px-5 lg:flex lg:bg-transparent lg:px-10">
          <div className="flex min-w-0 items-center gap-7"><Logo /><span className="hidden border-l border-border pl-7 text-[10px] font-semibold uppercase text-muted-foreground md:block">A diversified business group</span></div>
          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a href="#top" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <div className="nav-dropdown group">
              <button type="button" className="nav-link flex items-center gap-1" aria-haspopup="true">Businesses <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" /></button>
              <div className="nav-dropdown-panel">
                {businesses.map((item) => <a key={item.id} href={`#${item.id}`}>{item.name}<ArrowRight className="size-4" /></a>)}
              </div>
            </div>
            <a href="#partnerships" className="nav-link">Partnerships</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        </div>
        {menuOpen && <nav aria-label="Mobile main navigation" className="mobile-mega-nav lg:hidden">
          <div className="mobile-mega-inner">
            <a href="#top" onClick={() => setMenuOpen(false)}><span>01</span>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}><span>02</span>About</a>
            <div className="mobile-businesses">
              <p><span>03</span>Businesses</p>
              <div>{businesses.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.name}<ArrowRight /></a>)}</div>
            </div>
            <a href="#partnerships" onClick={() => setMenuOpen(false)}><span>04</span>Partnerships</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}><span>05</span>Contact</a>
          </div>
          <p className="mobile-mega-footer">One Group · Four Businesses · Global Reach</p>
        </nav>}
      </header>

      <section className="hero-section relative flex min-h-[94svh] items-center overflow-hidden pt-28">
        <div className="hero-organic" aria-hidden="true">
          <div className="earth" aria-label="Rotating globe">
            <div className="earth-track"><img src={resolveAssetUrl(earthAsset.url)} alt="" /><img src={resolveAssetUrl(earthAsset.url)} alt="" /></div>
            <div className="plane-orbit"><img src={resolveAssetUrl(planeAsset.url)} alt="" /></div>
          </div>
        </div>
        <div className="hero-content relative z-10 mx-auto grid w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
          <div className="hero-copy max-w-[760px]">
            <p className="mb-6 text-[11px] font-semibold uppercase text-muted-foreground">One Group · Four Businesses · Global Reach</p>
            <h1 className="max-w-[10ch] font-display text-[clamp(3.1rem,8.5vw,8.5rem)] font-semibold leading-[.88] text-primary">Connecting Opportunities.</h1>
            <p className="mt-7 text-sm font-medium text-muted-foreground sm:text-base">Education · Global Trade · Food Distribution · Digital Solutions</p>
            <div className="mt-9 flex flex-wrap gap-3"><Button asChild size="xl"><a href="#businesses">Explore Our Businesses <ArrowRight /></a></Button><Button asChild variant="outline" size="xl"><a href="#contact">Talk to Us <ArrowRight /></a></Button></div>
          </div>
        </div>
      </section>

      <section className="standard-section border-b border-border bg-secondary py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 lg:grid-cols-[.55fr_1.45fr] lg:px-10">
          <div className="standard-index"><p className="section-label">The Ferex standard</p><span aria-hidden="true">04<span> / ONE VISION</span></span></div>
          <div><h2 className="font-display text-4xl font-semibold leading-tight lg:text-6xl">One vision. Multiple businesses.<br/><span className="text-primary">One reliable partner.</span></h2><p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">Meaningful growth comes from combining industry knowledge, strong relationships, technology, and dependable execution. Our businesses serve different markets, but share one commitment:</p><p className="mt-6 max-w-3xl border-l-2 border-accent pl-6 font-display text-xl font-medium leading-relaxed">To make every interaction simpler, every process more reliable, and every opportunity more valuable.</p></div>
        </div>
      </section>

      <section id="businesses" className="scroll-mt-20 py-20 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-14 grid gap-5 lg:grid-cols-2 lg:items-end"><div><p className="section-label">Our businesses</p><h2 className="mt-4 font-display text-5xl font-semibold leading-none lg:text-7xl">Four businesses.<br/>One growing venture.</h2></div><p className="max-w-xl text-muted-foreground lg:justify-self-end">Specialized businesses serving customers and organizations across distinctly different industries.</p></div>
          <div className="business-grid">
            {businesses.map((business, index) => <article key={business.id} id={business.id} className={`business-card scroll-mt-24 ${index === 0 || index === 3 ? "business-card-wide business-card-dark" : ""}`}>
              {business.images.length > 0 && <div className={`business-photo-strip business-photo-strip-${Math.min(business.images.length, 3)}`}>
                {business.images.map((image) => <img key={image} src={image} loading="lazy" alt={`${business.name} services`} />)}
              </div>}
              <div className="business-card-heading"><div className="business-icon">{(() => { const Icon = businessIcons[index]; return Icon ? <Icon aria-hidden="true" /> : null; })()}</div><p className="section-label text-accent">{business.name}</p><span className="business-number">{business.number}</span></div><h3 className="mt-4 max-w-[16ch] font-display text-3xl font-semibold leading-tight lg:text-5xl">{business.strap}</h3><p className="mt-6 max-w-2xl leading-relaxed text-card-foreground/68">{business.copy}</p>
              {business.id === "trade" && <div className="mt-8 flex flex-wrap gap-2 text-[10px] font-semibold uppercase text-card-foreground/60"><span>Inquiry</span><span>→</span><span>Order</span><span>→</span><span>Documentation</span><span>→</span><span>Shipment</span><span>→</span><span>Delivery</span></div>}
              <div className="business-services mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3 border-t border-current/15 pt-6">{business.services.map((service) => <span key={service} className="flex gap-2 text-sm text-card-foreground/75"><Check className="mt-0.5 size-3.5 shrink-0 text-accent" />{service}</span>)}</div>
              <div className="mt-9"><ArrowLink href="#contact" light={index === 0 || index === 3}>{business.cta}</ArrowLink></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="why-section py-20 text-primary-foreground lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="section-label text-primary-foreground">Why Ferex Ventures</p><h2 className="mt-5 font-display text-4xl font-semibold leading-tight lg:text-6xl">Built around real business needs.</h2><p className="mt-7 max-w-md text-primary-foreground/70">Different industries have different challenges, customers, processes, and opportunities. We respect those differences.</p></div><div className="principle-grid">{principles.map(([title, copy], i) => <div key={title} className={`principle ${i === 4 ? "sm:col-span-2" : ""}`}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></div>)}</div></div></div>
      </section>

      <section className="audiences-section py-20 lg:py-28"><div className="mx-auto max-w-[1440px] px-5 lg:px-10"><p className="section-label">Who we work with</p><h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold lg:text-6xl">Let’s build something valuable together.</h2><div className="audience-grid mt-12">{audiences.map(([title, copy, cta], i) => <a key={title} href="#contact" className="audience-row group"><span className="text-xs text-muted-foreground">0{i + 1}</span><h3>{title}</h3><p>{copy}</p><span className="flex items-center gap-2 text-sm font-semibold text-primary">{cta}<ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" /></span></a>)}</div></div></section>

      <FerexAdvisor />
      <section id="contact" className="scroll-mt-20 bg-primary py-20 text-primary-foreground lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-10"><div><p className="section-label text-primary-foreground/50">Start the conversation</p><h2 className="mt-5 font-display text-5xl font-semibold leading-none lg:text-7xl">Tell us what you need.</h2><p className="mt-7 max-w-lg text-lg leading-relaxed text-primary-foreground/68">Whether you are a student, business owner, retailer, importer, exporter, or organization looking for a technology partner, our team is ready to understand your requirement.</p><p className="mt-10 border-t border-primary-foreground/20 pt-6 font-display text-xl">Prefer to speak directly?<br/><span className="text-primary-foreground/60">Contact the Ferex Ventures team today.</span></p></div>
        <form onSubmit={submit} className="enquiry-form"><div className="grid gap-5 sm:grid-cols-2"><label>Name<input required name="name" placeholder="Enter your name" /></label><label>Phone Number<input required name="phone" type="tel" placeholder="Enter your phone number" /></label></div><label>Email Address<input required name="email" type="email" placeholder="Enter your email" /></label><label>I’m Interested In<select name="interest" defaultValue=""><option value="" disabled>Select an area</option>{[...businesses.map(b => b.name), "Business Partnership", "General Enquiry"].map(x => <option key={x}>{x}</option>)}</select></label><label>Tell Us About Your Requirement<textarea required name="message" rows={5} placeholder="Briefly describe what you are looking for." /></label><Button type="submit" variant="ivory" size="xl" className="w-full sm:w-auto">Send enquiry <ArrowRight /></Button>{sent && <p role="status" className="flex items-center gap-2 text-sm"><Check className="size-4" /> Thank you. Your enquiry is ready for the Ferex Ventures team.</p>}</form></div></section>

      <section className="direct-section py-20 lg:py-28"><div className="mx-auto max-w-[1440px] px-5 lg:px-10"><p className="section-label">Direct enquiries</p><div className="cta-grid mt-10">{[["Planning to Study Abroad?","Get structured guidance across university selection, applications, documentation, admissions, and visa processes.","Talk to an Education Counsellor"],["Looking for an International Trade Partner?","Tell us what product, market, or trade requirement you are exploring.","Submit Trade Enquiry"],["Looking for a Reliable Frozen Food Supplier?","For distributors, wholesalers, retailers, and business buyers.","Request Supply Information"],["Have a Business Problem Technology Can Solve?","Tell us about your process, challenge, or goal. We’ll identify the right digital approach.","Discuss Your Requirement"]].map(([title,copy,cta],i)=><article key={title} className={i===0?"cta-card cta-feature":"cta-card"}><span className="business-number">0{i+1}</span><h3>{title}</h3><p>{copy}</p><ArrowLink href="#contact">{cta}</ArrowLink></article>)}</div></div></section>

      <section id="partnerships" className="border-y border-border bg-secondary py-20 lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 lg:grid-cols-2 lg:px-10"><div><p className="section-label">Partnerships</p><h2 className="mt-5 font-display text-5xl font-semibold lg:text-7xl">Let’s grow together.</h2><p className="mt-6 max-w-lg text-muted-foreground">Ferex Ventures is open to meaningful relationships across its operating verticals.</p><div className="mt-8"><ArrowLink href="#contact">Talk to our team</ArrowLink></div></div><div className="partner-list">{["Education Partners","Universities & Institutions","International Business Partners","Importers & Exporters","Distributors & Retailers","Food Businesses","Technology Partners","Corporate Clients","Strategic Investors","Channel Partners"].map((p,i)=><span key={p}><b>{String(i+1).padStart(2,"0")}</b>{p}</span>)}</div></div></section>

      <section id="about" className="py-20 lg:py-32"><div className="mx-auto max-w-[1440px] px-5 lg:px-10"><div className="grid gap-14 lg:grid-cols-[1.1fr_.9fr]"><div><p className="section-label">About Ferex Ventures</p><h2 className="mt-5 font-display text-5xl font-semibold leading-none lg:text-7xl">A diversified vision, built for sustainable growth.</h2></div><div className="space-y-5 text-lg leading-relaxed text-muted-foreground"><p>Ferex Ventures develops businesses across multiple sectors with a focus on strong relationships, operational reliability, and emerging opportunities.</p><p>Each business operates with its own industry focus while benefiting from the broader capabilities, relationships, and vision of the group.</p><p className="font-display font-medium text-foreground">Understand the opportunity. Build the right relationship. Execute reliably. Grow together.</p></div></div><div className="approach-grid mt-20 grid md:grid-cols-4">{[["01","Understand","We begin with your requirement, challenge, or opportunity."],["02","Connect","We identify the right people, services, products, or capabilities."],["03","Execute","Our teams coordinate with clear communication and structure."],["04","Grow","We turn successful engagements into lasting relationships."]].map(([n,t,c])=><article key={n} className="approach-step"><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></div></section>

      <section className="bg-foreground py-20 text-background lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 lg:grid-cols-[.65fr_1.35fr] lg:px-10"><div><p className="section-label text-background/45">FAQ</p><h2 className="mt-5 font-display text-4xl font-semibold lg:text-6xl">Frequently asked questions.</h2></div><div className="border-t border-background/20">{faqs.map(([q,a])=><details key={q} className="group border-b border-background/20 py-6"><summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-5 font-display text-xl font-medium"><span>{q}</span><span className="text-accent transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 max-w-2xl leading-relaxed text-background/60">{a}</p></details>)}</div></div></section>

      <section className="closing-section relative overflow-hidden bg-primary py-24 text-primary-foreground lg:py-36"><div className="final-ring"/><div className="relative mx-auto max-w-[1440px] px-5 text-center lg:px-10"><p className="section-label text-primary-foreground/50">Your next opportunity</p><h2 className="mx-auto mt-6 max-w-5xl font-display text-5xl font-semibold leading-none lg:text-8xl">Could start with a conversation.</h2><p className="mx-auto mt-7 max-w-2xl text-primary-foreground/68">Tell us what you are looking for. Ferex Ventures is ready to hear from you.</p><Button asChild variant="ivory" size="xl" className="mt-10"><a href="#contact">Start a conversation <ArrowRight /></a></Button></div></section>

      <footer className="bg-foreground py-14 text-background"><div className="mx-auto max-w-[1440px] px-5 lg:px-10"><div className="grid gap-12 border-b border-background/15 pb-12 md:grid-cols-3"><div><div className="font-display text-3xl font-semibold">FEREX<span className="text-accent">.</span></div><p className="mt-4 max-w-xs text-sm text-background/55">Building Opportunities. Connecting Businesses. Creating Growth.</p></div><div><p className="footer-title">Businesses</p>{businesses.map(b=><a key={b.id} href={`#${b.id}`}>{b.name}</a>)}</div><div><p className="footer-title">Company</p><a href="#about">About Ferex Ventures</a><a href="#businesses">Our Businesses</a><a href="#partnerships">Partnerships</a><a href="#contact">Contact Us</a></div></div><div className="flex flex-col gap-3 pt-7 text-xs text-background/40 sm:flex-row sm:justify-between"><span>© Ferex Ventures. All Rights Reserved.</span><span>Privacy Policy · Terms & Conditions</span></div></div></footer>
    </main>
  );
}