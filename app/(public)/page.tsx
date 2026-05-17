import { LandingCta } from "@/components/marketing/landing-cta";
import { LandingFeatures } from "@/components/marketing/landing-features";
import { LandingHero } from "@/components/marketing/landing-hero";
import { LandingHowItWorks } from "@/components/marketing/landing-how";
import { LandingSocialProof } from "@/components/marketing/landing-social-proof";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <LandingHero />
      <LandingSocialProof />
      <LandingFeatures />
      <LandingHowItWorks />
      <LandingCta />
    </main>
  );
}
