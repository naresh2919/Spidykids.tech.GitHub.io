import {ArrowRight, Rocket} from 'lucide-react';
import {STUDIO_ASSETS} from '../data/studioData';
import {SmartImage} from './SmartImage';

interface ServicesSectionProps {
  onOpenStudent: (prefillDept?: string) => void;
  onOpenClient: (prefillType?: string) => void;
}

const STUDENT_TAGS = ['CSE', 'IT', 'CSD', 'AIML', 'ECE'] as const;

export function ServicesSection({onOpenStudent, onOpenClient}: ServicesSectionProps) {
  return (
    <section id="work" className="py-16 md:py-section bg-dark-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-[12px] font-medium text-dark-secondary uppercase tracking-wider">
            01 / WHO WE BUILD FOR
          </span>
          <h2 className="font-display text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] text-dark-on-surface uppercase tracking-[0.8px] md:tracking-[1px]">
            Not just a college projects shop.
          </h2>
          <p className="font-body text-[16px] md:text-[17px] leading-[26px] md:leading-[28px] text-dark-on-surface-variant text-pretty">
            Spidy-Kids started with student projects — it now also takes on client work for
            businesses and startups that need something built right.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-1 hover:border-dark-primary">
            <div>
              <div className="w-full h-48 overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container">
                <SmartImage
                  src={STUDIO_ASSETS.studentKit}
                  alt="3D isometric render of AI and software engineering kit"
                  fallbackTitle="Student Project Kit"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                  Students
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-dark-on-surface-variant">
                  Final year and mini projects, built, documented, and defended with you.
                </p>
                <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                  {STUDENT_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onOpenStudent(tag)}
                      title={`Start a ${tag} student project`}
                      className="px-2.5 py-1 rounded-sm bg-dark-surface-container text-accent-crimson font-label text-[11px] font-medium hover:bg-dark-primary hover:text-dark-on-primary transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <footer className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-medium text-dark-secondary whitespace-nowrap">
                20% ID DISCOUNT
              </span>
              <button
                type="button"
                onClick={() => onOpenStudent()}
                className="inline-flex items-center gap-1 text-accent-crimson font-body text-[14px] font-semibold hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Submit topic</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </footer>
          </article>

          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-1 hover:border-dark-primary">
            <div>
              <div className="w-full h-48 overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container">
                <SmartImage
                  src={STUDIO_ASSETS.businessCloud}
                  alt="3D isometric render of full-stack web and cloud architecture"
                  fallbackTitle="Cloud & Web Stack"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                  Businesses
                </h3>
                <p className="font-body text-[15px] leading-[24px] text-dark-on-surface-variant">
                  Websites, internal tools, and full-stack apps for small businesses that need a
                  working product, not a mockup.
                </p>
              </div>
            </div>
            <footer className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-medium text-dark-on-surface-variant whitespace-nowrap">
                CUSTOM SCOPE
              </span>
              <button
                type="button"
                onClick={() => onOpenClient('Full-stack app')}
                className="inline-flex items-center gap-1 text-accent-crimson font-body text-[14px] font-semibold hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Request quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </footer>
          </article>

          <article className="h-full bg-dark-surface-container-low border border-dark-outline-variant rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-1 hover:border-dark-secondary">
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-sm bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center">
                <Rocket className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                Startups &amp; MVPs
              </h3>
              <p className="font-body text-[15px] leading-[24px] text-dark-on-surface-variant">
                MVPs and early-stage builds — scoped lean so you can test the idea with real users
                before scaling it up.
              </p>
              <div className="bg-dark-surface-container border border-dark-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs mt-2">
                <span className="font-label text-[11px] font-medium text-dark-secondary">
                  RAPID DELIVERY
                </span>
                <span className="font-body text-[13px] leading-[20px] text-dark-on-surface-variant">
                  Weekly builds, clean Git handover, and cloud deployment included.
                </span>
              </div>
            </div>
            <footer className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant flex items-center justify-between gap-2">
              <span className="font-label text-[12px] font-medium text-dark-secondary whitespace-nowrap">
                LEAN MVP
              </span>
              <button
                type="button"
                onClick={() => onOpenClient('MVP / startup build')}
                className="inline-flex items-center gap-1 text-dark-secondary font-body text-[14px] font-semibold hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Scope MVP</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
