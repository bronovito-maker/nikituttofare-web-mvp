import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { StickyActionNav } from '@/components/landing/sticky-action-nav';
import { HeroContent } from '@/components/landing/hero-content';
import { ServicesGrid } from '@/components/landing/services-grid';
import { RecentWorks } from '@/components/landing/recent-works';
import { BioSection } from '@/components/landing/bio-section';
import { SmallJobsCallout } from '@/components/landing/small-jobs-callout';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { HowItWorks } from '@/components/landing/how-it-works';
import { DirectContact } from '@/components/landing/direct-contact';
import { SecondHomes, ServiceAreas, WorkEvaluation } from '@/components/landing/home-details';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fffdf8] pb-24 text-foreground sm:pb-0 dark:bg-background">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
          <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(circle_at_15%_10%,rgba(245,165,36,0.18),transparent_38%),radial-gradient(circle_at_90%_20%,rgba(21,84,163,0.16),transparent_34%)]" />
          <div className="mx-auto max-w-7xl">
            <HeroContent />
          </div>
        </section>

        <div id="services">
          <ServicesGrid />
        </div>

        <SmallJobsCallout />

        <div id="works">
          <RecentWorks />
        </div>

        <WorkEvaluation />
        <WhyChooseUs />
        <HowItWorks />

        <div id="about">
          <BioSection />
        </div>

        <SecondHomes />
        <ServiceAreas />

        <div id="contact">
          <DirectContact />
        </div>
      </main>

      <StickyActionNav />
      <SiteFooter />
    </div>
  );
}
