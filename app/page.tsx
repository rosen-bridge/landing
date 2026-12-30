import Architecture from "@/components/sections/Architecture";
import Activity from "@/components/sections/Activity";
import Chains from "@/components/sections/Chains";
import Developers from "@/components/sections/Developers";
import Faq from "@/components/sections/Faq";
import GuardSet from "@/components/sections/GuardSet";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Roadmap from "@/components/sections/Roadmap";
import Security from "@/components/sections/Security";
import Tokenomics from "@/components/sections/Tokenomics";
import Transfers from "@/components/sections/Transfers";
import Watchers from "@/components/sections/Watchers";
import { getBridgeStats } from "@/lib/stats";

export default async function Home() {
  const stats = await getBridgeStats();

  return (
    <main id="top">
      <Hero stats={stats} />
      <Chains />
      <Activity stats={stats} />
      <Transfers />
      <Architecture />
      <HowItWorks />
      <Security />
      <GuardSet />
      <Watchers />
      <Developers />
      <Tokenomics />
      <Roadmap />
      <Faq />
    </main>
  );
}
