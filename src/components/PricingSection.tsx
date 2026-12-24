import {ArrowRight, GraduationCap} from 'lucide-react';

interface PricingSectionProps {
  onOpenStudent: (prefillDept?: string, prefillType?: string) => void;
  onOpenClient: (prefillType?: string) => void;
}

export function PricingSection({onOpenStudent, onOpenClient}: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-16 md:py-section bg-dark-surface-container-low border-t border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-[12px] font-medium text-accent-crimson uppercase tracking-wider">
            03 / PRICING
          </span>
          <h2 className="font-display text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] text-dark-on-surface uppercase tracking-[0.8px] md:tracking-[1px]">
            Simple rates, one student discount.
          </h2>
        </div>

        <div className="bg-dark-surface-container border border-dark-outline-variant rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b md:border-b-0 md:border-r border-dark-outline-variant">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-[12px] font-medium text-accent-crimson">
                FOR STUDENTS
              </span>
              <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                Final year &amp; mini projects
              </h3>

              <div className="divide-y divide-dark-outline-variant pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenStudent(undefined, 'Mini project')}
                  className="w-full py-4 flex items-center justify-between gap-gutter-md text-left hover:bg-dark-surface-container-high/50 -mx-2 px-2 rounded-sm transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-body text-[16px] font-semibold text-dark-on-surface">
                      Mini project
                    </div>
                    <div className="font-body text-[13px] text-dark-on-surface-variant">
                      1–2 week build
                    </div>
                  </div>
                  <span className="font-label text-[20px] font-semibold text-dark-secondary tabular-nums whitespace-nowrap">
                    ₹4,000+
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenStudent(undefined, 'Final year project')}
                  className="w-full py-4 flex items-center justify-between gap-gutter-md text-left hover:bg-dark-surface-container-high/50 -mx-2 px-2 rounded-sm transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-body text-[16px] font-semibold text-dark-on-surface">
                      Final year project
                    </div>
                    <div className="font-body text-[13px] text-dark-on-surface-variant">
                      Build + report + PPT
                    </div>
                  </div>
                  <span className="font-label text-[20px] font-semibold text-dark-secondary tabular-nums whitespace-nowrap">
                    ₹5,000+
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-sm bg-dark-secondary-container text-dark-on-secondary-container font-label text-[12px] font-medium">
                <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>20% off with valid student ID</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenStudent()}
                className="inline-flex items-center gap-1 text-accent-crimson font-body text-[14px] font-semibold hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Open student form</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-label text-[12px] font-medium text-dark-secondary">
                FOR BUSINESSES
              </span>
              <h3 className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase">
                Client &amp; startup builds
              </h3>

              <div className="divide-y divide-dark-outline-variant pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenClient('Landing page / website')}
                  className="w-full py-4 flex items-center justify-between gap-gutter-md text-left hover:bg-dark-surface-container-high/50 -mx-2 px-2 rounded-sm transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-body text-[16px] font-semibold text-dark-on-surface">
                      Landing page / website
                    </div>
                    <div className="font-body text-[13px] text-dark-on-surface-variant">
                      Frontend, fast turnaround
                    </div>
                  </div>
                  <span className="font-label text-[12px] font-medium text-dark-on-surface-variant shrink-0 whitespace-nowrap">
                    Quote on call
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenClient('Full-stack app')}
                  className="w-full py-4 flex items-center justify-between gap-gutter-md text-left hover:bg-dark-surface-container-high/50 -mx-2 px-2 rounded-sm transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-body text-[16px] font-semibold text-dark-on-surface">
                      Full-stack app
                    </div>
                    <div className="font-body text-[13px] text-dark-on-surface-variant">
                      Custom scope
                    </div>
                  </div>
                  <span className="font-label text-[12px] font-medium text-dark-on-surface-variant shrink-0 whitespace-nowrap">
                    Quote on call
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end pt-gutter-sm">
              <button
                type="button"
                onClick={() => onOpenClient()}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[14px] font-semibold whitespace-nowrap transition-all duration-150 hover:bg-dark-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
              >
                <span>Send client brief</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
