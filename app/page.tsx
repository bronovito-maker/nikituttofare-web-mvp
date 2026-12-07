import Link from 'next/link';
import { LOCAL_WORK, localWorkPath } from '@/lib/local-work';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { StickyActionNav } from '@/components/landing/sticky-action-nav';
import { HeroContent } from '@/components/landing/hero-content';
import { ServicesGrid } from '@/components/landing/services-grid';
import { RecentWorks } from '@/components/landing/recent-works';
import { GoogleReviews } from '@/components/landing/google-reviews';
import { BioSection } from '@/components/landing/bio-section';
import { SmallJobsCallout } from '@/components/landing/small-jobs-callout';
import { WhyChooseUs } from '@/components/landing/why-choose-us';
import { HowItWorks } from '@/components/landing/how-it-works';
import { DirectContact } from '@/components/landing/direct-contact';
import { SecondHomes, ServiceAreas, WorkEvaluation } from '@/components/landing/home-details';

export default function Home() {
  return (
    <div className="public-brand flex min-h-screen flex-col pb-20 sm:pb-0">
      <SiteHeader branded />

      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <HeroContent />
          </div>
        </section>

        <div id="services">
          <ServicesGrid />
        </div>

        <SmallJobsCallout />

        <div id="works">
          <section aria-labelledby="cantieri-locali" className="mx-auto max-w-6xl px-5 pt-16 sm:px-8">
            <h2 id="cantieri-locali" className="text-3xl font-black tracking-tight sm:text-4xl">Cantieri a Rimini, Riccione e dintorni</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {LOCAL_WORK.filter(work => !work.parentService).map(work => (
                <li key={localWorkPath(work)} className="rounded-2xl border bg-card p-5">
                  <Link href={localWorkPath(work)} className="font-bold text-white underline underline-offset-4">
                    {work.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <RecentWorks />
        </div>

        <GoogleReviews />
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
      <SiteFooter branded />
    </div>
  );
}
