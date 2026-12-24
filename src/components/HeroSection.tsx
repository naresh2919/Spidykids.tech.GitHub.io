import {ArrowUpRight, Code2, FileText, Flag, Rocket, Zap} from 'lucide-react';
import {STUDIO_ASSETS, STUDIO_CONTACT} from '../data/studioData';
import {SmartImage} from './SmartImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant"
    >
      <div className="absolute inset-0">
        <SmartImage
          src={STUDIO_ASSETS.heroCore}
          alt="3D rendered dark obsidian software engineering core with crimson and amber energy filaments"
          fallbackTitle="Spidy-Kids 3D Core"
          className="w-full h-full object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/90 to-dark-surface/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/40" />
        <div className="absolute inset-0 purple-ambient-light pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-16 md:py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm px-3 py-1 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-secondary">
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] font-medium tracking-[0.5px]">
              OPEN FOR NEW PROJECTS · MADURAI
            </span>
          </div>

          <div className="flex flex-col">
            <h1 className="font-display text-[40px] leading-[42px] sm:text-[56px] sm:leading-[58px] lg:text-[72px] lg:leading-[74px] text-dark-on-surface uppercase tracking-[1.2px] lg:tracking-[1.5px]">
              IDEAS INTO DIGITAL
            </h1>
            <span className="font-script text-[28px] leading-[34px] lg:text-[40px] lg:leading-[46px] text-accent-crimson -mt-1">
              Built with Purpose
            </span>
          </div>

          <p className="font-body text-[16px] lg:text-[17px] leading-[26px] lg:leading-[28px] text-dark-on-surface-variant max-w-prose text-pretty pt-gutter-xs">
            Spidy-Kids builds final year and mini projects for students, and full web and software
            experiences for businesses and startups — engineered with precision and ready to ship.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[14px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-dark-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-dark-surface-container-low/80 text-dark-on-surface border border-dark-primary font-body text-[14px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-dark-primary-container/30 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>EXPLORE SERVICES</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-lg w-full border-t border-dark-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <Flag className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
              <span className="font-body text-[13px] text-dark-on-surface-variant">
                Clear project milestones
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Code2 className="w-4 h-4 text-accent-crimson shrink-0" aria-hidden="true" />
              <span className="font-body text-[13px] text-dark-on-surface-variant">
                Practical, explainable builds
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <FileText className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
              <span className="font-body text-[13px] text-dark-on-surface-variant">
                Source + docs handover
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <a
            href={STUDIO_CONTACT.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Naresh Krishnan personal portfolio"
            className="block bg-dark-surface-container-low/95 border border-dark-primary rounded-xl p-gutter-md purple-card-glow transition-transform duration-150 hover:-translate-y-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <Rocket className="w-3.5 h-3.5 text-dark-secondary shrink-0" aria-hidden="true" />
                <span className="font-label text-[11px] font-medium text-dark-secondary tracking-[0.5px]">
                  DEVELOPER PORTFOLIO · LIVE
                </span>
              </div>
              <span className="w-8 h-8 rounded-sm bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            <div className="bg-dark-surface-container-lowest rounded-lg border border-dark-outline-variant overflow-hidden">
              <div className="px-gutter-md py-2 bg-dark-surface-container border-b border-dark-outline-variant flex items-center gap-gutter-sm">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-dark-primary" />
                  <span className="w-2 h-2 rounded-full bg-dark-secondary" />
                  <span className="w-2 h-2 rounded-full bg-dark-outline" />
                </div>
                <div className="flex-1 bg-dark-surface-container-low rounded-sm px-2.5 py-0.5 truncate">
                  <span className="font-label text-[11px] text-dark-on-surface-variant">
                    {STUDIO_CONTACT.portfolioLabel}
                  </span>
                </div>
              </div>

              <div className="relative min-h-[280px] flex flex-col justify-between p-gutter-lg overflow-hidden">
                <SmartImage
                  src={STUDIO_ASSETS.cosmicPortfolio}
                  alt="3D cosmic rocket and astronaut in glowing purple nebula"
                  fallbackTitle="Cosmic 3D Stage"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/75 to-dark-surface-container-lowest/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest/90 via-dark-surface-container-lowest/45 to-transparent" />

                <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
                  <span className="px-2.5 py-0.5 rounded-sm purple-badge font-label text-[11px] font-medium whitespace-nowrap">
                    HELLO, I&apos;M NARESH
                  </span>
                  <span className="px-2 py-0.5 rounded-sm bg-dark-surface-container-lowest/85 border border-dark-outline-variant font-label text-[11px] font-medium text-dark-secondary whitespace-nowrap">
                    3D · CLOUD
                  </span>
                </div>

                <div className="relative z-10 flex flex-col gap-gutter-sm pt-12">
                  <div className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                    Building digital <span className="text-accent-crimson">things that matter.</span>
                  </div>
                  <p className="font-body text-[13px] leading-[20px] text-dark-on-surface-variant max-w-sm">
                    UI/UX systems, AWS cloud architecture, and full-stack software delivery from
                    Madurai.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-2.5 py-0.5 rounded-sm purple-badge font-label text-[11px] font-medium whitespace-nowrap">
                      UI/UX DEVELOPER
                    </span>
                    <span className="px-2.5 py-0.5 rounded-sm purple-badge font-label text-[11px] font-medium whitespace-nowrap">
                      AWS CLOUD DEVELOPER
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-gutter-md px-1 flex items-center justify-between gap-gutter-sm">
              <div className="min-w-0">
                <div className="font-body text-[16px] font-semibold text-dark-on-surface truncate">
                  Naresh Krishnan
                </div>
                <div className="font-body text-[13px] text-dark-on-surface-variant truncate">
                  UI/UX Developer · AWS Cloud Developer
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-sm bg-dark-primary text-dark-on-primary font-label text-[11px] font-medium whitespace-nowrap shrink-0">
                OPEN PORTFOLIO ↗
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
