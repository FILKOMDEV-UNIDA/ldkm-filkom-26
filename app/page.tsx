import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { StatsStrip } from "@/components/stats-strip";
import { ThemeSection } from "@/components/theme-section";
import { LombaTeaser } from "@/components/lomba-teaser";
import { KelompokTeaser } from "@/components/kelompok-teaser";
import { InfoSection } from "@/components/info-section";
import { FaqSection } from "@/components/faq-section";
import { SiteFooter } from "@/components/site-footer";

export default function BerandaPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-bg">
      <SiteNav />
      <main>
        <div className="flex flex-col lg:min-h-[min(calc(100vh-64px),900px)]">
          <Hero />
          <StatsStrip />
        </div>
        <ThemeSection />
        <KelompokTeaser />
        <LombaTeaser />
        <FaqSection />
        <InfoSection />
      </main>
      <SiteFooter />
    </div>
  );
}
