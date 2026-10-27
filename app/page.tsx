import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

import { Hero } from "@/components/marketing/Hero";
import { ProblemSection } from "@/components/marketing/ProblemSection";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { UserTypes } from "@/components/marketing/UserTypes";
import { TalentSearchPreview } from "@/components/marketing/TalentSearchPreview";
import { OpportunitiesSection } from "@/components/marketing/OpportunitiesSection";
import { SafetySection } from "@/components/marketing/SafetySection";
import { FinalCTA } from "@/components/marketing/FinalCTA";

import { BackToTop } from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <main>
      <PublicNavbar />

      <Hero />

      <ProblemSection />

      <HowItWorks />

      <UserTypes />

      <TalentSearchPreview />

      <OpportunitiesSection />

      <SafetySection />

      <FinalCTA />

      <PublicFooter />

      <BackToTop />
    </main>
  );
}