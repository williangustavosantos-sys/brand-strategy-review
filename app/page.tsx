import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/sections/Hero";
import { MarketContext } from "@/components/sections/MarketContext";
import { GlobalBeauty } from "@/components/sections/GlobalBeauty";
import { PremiumMarket } from "@/components/sections/PremiumMarket";
import { WhyLuxury } from "@/components/sections/WhyLuxury";
import { ScienceVsBrand } from "@/components/sections/ScienceVsBrand";
import { Desire } from "@/components/sections/Desire";
import { Distribution } from "@/components/sections/Distribution";
import { Experience } from "@/components/sections/Experience";
import { PressKits } from "@/components/sections/PressKits";
import { LuxuryMarketing } from "@/components/sections/LuxuryMarketing";
import { Community } from "@/components/sections/Community";
import { Loyalty } from "@/components/sections/Loyalty";
import { Risks } from "@/components/sections/Risks";
import { StrategicQuestions } from "@/components/sections/StrategicQuestions";
import { Vision } from "@/components/sections/Vision";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <MarketContext />
      <GlobalBeauty />
      <PremiumMarket />
      <WhyLuxury />
      <ScienceVsBrand />
      <Desire />
      <Distribution />
      <Experience />
      <PressKits />
      <LuxuryMarketing />
      <Community />
      <Loyalty />
      <Risks />
      <StrategicQuestions />
      <Vision />
    </main>
  );
}
