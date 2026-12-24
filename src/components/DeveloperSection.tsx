import {ArrowUpRight} from 'lucide-react';
import {STUDIO_CONTACT} from '../data/studioData';

export function DeveloperSection() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden py-16 md:py-section bg-dark-surface"
    >
      <div className="absolute inset-0 purple-ambient-light pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
          <span className="font-label text-[12px] font-medium text-dark-secondary uppercase tracking-wider">
            THE PERSON BEHIND SPIDY-KIDS
          </span>
          <div className="flex flex-col">
            <h2 className="font-display text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] text-dark-on-surface uppercase tracking-[0.8px] md:tracking-[1px]">
              MEET THE DEVELOPER
            </h2>
            <span className="font-script text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] text-accent-crimson -mt-1">
              Naresh Krishnan
            </span>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            <span className="px-3 py-1 rounded-sm purple-badge font-label text-[11px] font-medium whitespace-nowrap">
              UI/UX DEVELOPER
            </span>
            <span className="px-3 py-1 rounded-sm purple-badge font-label text-[11px] font-medium whitespace-nowrap">
              AWS CLOUD DEVELOPER
            </span>
            <span className="px-3 py-1 rounded-sm bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] font-medium text-dark-on-surface-variant whitespace-nowrap">
              FULL STACK
            </span>
          </div>
          <p className="font-body text-[16px] md:text-[17px] leading-[26px] md:leading-[28px] text-dark-on-surface-variant max-w-prose text-pretty">
            Spidy-Kids is the studio. I&apos;m a UI/UX Developer and AWS Cloud Developer — crafting
            high-craft interfaces, scalable cloud backends, and production builds beyond the agency.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={STUDIO_CONTACT.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-dark-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Explore My Portfolio</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-body text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:border-dark-primary hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>Work with Spidy-Kids</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <a
            href={STUDIO_CONTACT.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Naresh Krishnan personal portfolio"
            className="block bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-gutter-md purple-card-glow transition-all duration-150 hover:-translate-y-1 hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-dark-outline-variant">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-dark-primary" />
                <span className="w-2.5 h-2.5 rounded-full bg-dark-secondary" />
                <span className="w-2.5 h-2.5 rounded-full bg-dark-outline" />
              </div>
              <div className="flex-1 bg-dark-surface-container rounded-sm px-3 py-1 truncate">
                <span className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                  {STUDIO_CONTACT.portfolioLabel}
                </span>
              </div>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <span className="font-label text-[11px] font-medium text-dark-secondary tracking-wider">
                PERSONAL PORTFOLIO / 01
              </span>
              <div className="font-headline text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] font-bold text-dark-on-surface uppercase">
                UI/UX Developer &amp; <span className="text-accent-crimson">AWS Cloud Developer.</span>
              </div>
              <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
                <div>
                  <div className="font-headline text-[16px] font-semibold text-dark-on-surface tabular-nums">
                    20+
                  </div>
                  <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                    BUILDS
                  </div>
                </div>
                <div>
                  <div className="font-headline text-[16px] font-semibold text-dark-on-surface">
                    Madurai
                  </div>
                  <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                    BASE
                  </div>
                </div>
                <div>
                  <div className="font-headline text-[16px] font-semibold text-dark-secondary">
                    Open
                  </div>
                  <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                    STATUS
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-gutter-xs">
                <span className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                  MY WORK · MY JOURNEY
                </span>
                <span className="font-label text-[12px] font-medium text-accent-crimson whitespace-nowrap">
                  OPEN ↗
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
