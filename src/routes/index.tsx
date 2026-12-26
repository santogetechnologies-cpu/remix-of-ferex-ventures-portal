import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FerexAdvisor } from "@/components/FerexAdvisor";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  ContactSection,
  FaqAndClosingSection,
  GovernanceSection,
  IdentitySection,
  InternationalPresenceSection,
  LeadershipSection,
  NewsSection,
  OverviewSection,
  PartnershipsSection,
} from "@/components/sections/CorporateSections";
import { DivisionsSection } from "@/components/sections/DivisionsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import type { EnquiryCategory } from "@/data/defaultContent";
import corporateHqImg from "@/assets/generated/corporate-hq.jpg";
import educationLibraryImg from "@/assets/generated/education-library.jpg";
import partnershipsMeetingImg from "@/assets/generated/partnerships-meeting.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FEREX VENTURES PRIVATE LIMITED | International Business Group" },
      {
        name: "description",
        content:
          "Official corporate profile of FEREX VENTURES PRIVATE LIMITED (CIN: U46900KL2026PTC100662). Connecting FEREX Education, FEREX Global Trade, and FEREX Digital across India and Poland.",
      },
      {
        property: "og:title",
        content: "FEREX VENTURES PRIVATE LIMITED | International Business Group",
      },
      {
        property: "og:description",
        content:
          "Three focused divisions — FEREX Education (ferexeducation.com), FEREX Global Trade, and FEREX Digital — governed under one verified Indian corporate entity.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.ferexventures.com/" },
      { property: "og:image", content: corporateHqImg },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: corporateHqImg },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedCategory, setSelectedCategory] = useState<EnquiryCategory>(
    "General Corporate Enquiries",
  );

  return (
    <div id="top" className="min-h-screen bg-white text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <IdentitySection />
        <OverviewSection />
        <DivisionsSection
          onSelectCategory={setSelectedCategory}
          libraryImage={educationLibraryImg}
        />
        <InternationalPresenceSection />
        <PartnershipsSection
          onSelectCategory={setSelectedCategory}
          meetingImage={partnershipsMeetingImg}
        />
        <LeadershipSection />
        <FerexAdvisor onSelectCategory={setSelectedCategory} />
        <GovernanceSection />
        <NewsSection />
        <ContactSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <FaqAndClosingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
