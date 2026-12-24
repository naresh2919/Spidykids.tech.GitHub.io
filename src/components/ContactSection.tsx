import {useState} from 'react';
import {
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {STUDIO_CONTACT} from '../data/studioData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback handled gracefully by mailto link
    }
  };

  return (
    <section id="contact" className="py-16 md:py-section bg-dark-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-[12px] font-medium text-accent-crimson uppercase tracking-wider">
              DIRECT CONTACT
            </span>
            <h2 className="font-display text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] text-dark-on-surface uppercase tracking-[0.8px] md:tracking-[1px]">
              Tell us what you&apos;re building.
            </h2>
            <p className="font-body text-[16px] md:text-[17px] leading-[26px] md:leading-[28px] text-dark-on-surface-variant text-pretty">
              WhatsApp is the fastest way to reach us — send your topic or brief and we&apos;ll
              reply with a quote.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <a
              href={STUDIO_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-whatsapp focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
            >
              <span className="w-11 h-11 rounded-sm bg-whatsapp text-on-whatsapp flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                  WHATSAPP
                </div>
                <div className="font-body text-[16px] font-semibold text-dark-on-surface tabular-nums truncate">
                  {STUDIO_CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={STUDIO_CONTACT.phoneHref}
              className="flex items-center gap-gutter-md p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="w-11 h-11 rounded-sm bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                  CALL / PHONE
                </div>
                <div className="font-body text-[16px] font-semibold text-dark-on-surface tabular-nums truncate">
                  {STUDIO_CONTACT.phoneDisplay}
                </div>
              </div>
            </a>

            <div className="flex items-center justify-between gap-2 p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-dark-primary">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex items-center gap-gutter-md min-w-0 flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
              >
                <span className="w-11 h-11 rounded-sm bg-dark-surface-container-high text-dark-on-surface flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                    EMAIL
                  </div>
                  <div className="font-body text-[13px] text-dark-on-surface break-all">
                    {STUDIO_CONTACT.email}
                  </div>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copiedEmail ? 'Email copied' : 'Copy email address'}
                title={copiedEmail ? 'Copied!' : 'Copy email'}
                className="w-8 h-8 rounded-sm bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-dark-secondary" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href={STUDIO_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant transition-all duration-150 hover:-translate-y-0.5 hover:border-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="w-11 h-11 rounded-sm bg-dark-surface-container-high text-dark-secondary flex items-center justify-center shrink-0">
                <AtSign className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                  INSTAGRAM
                </div>
                <div className="font-body text-[13px] text-dark-on-surface break-all">
                  {STUDIO_CONTACT.instagramHandle}
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-gutter-lg bg-dark-surface-container border border-dark-primary rounded-xl p-gutter-lg md:p-gutter-xl purple-card-glow flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] font-medium text-dark-secondary uppercase tracking-wider">
              EXPLORE PERSONAL WORK &amp; LIVE DEMOS
            </span>
            <h3 className="font-headline text-[22px] leading-[28px] md:text-[24px] md:leading-[30px] font-semibold text-dark-on-surface uppercase">
              See Naresh Krishnan&apos;s Full Developer Portfolio
            </h3>
            <p className="font-body text-[13px] text-dark-on-surface-variant">
              Case studies, source builds, and interactive experiments at{' '}
              {STUDIO_CONTACT.portfolioLabel}
            </p>
          </div>
          <a
            href={STUDIO_CONTACT.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-dark-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <span>Open Portfolio Site</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
