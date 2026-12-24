import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {STUDIO_ASSETS} from '../data/studioData';
import {SmartImage} from './SmartImage';

interface HeaderProps {
  onOpenStudent: () => void;
  onOpenClient: () => void;
}

const NAV_LINKS = [
  {href: '#work', label: 'SERVICES', accent: false},
  {href: '#board', label: 'RECENT WORK', accent: false},
  {href: '#portfolio', label: 'DEVELOPER', accent: false},
  {href: '#pricing', label: 'PRICING', accent: false},
  {href: '#contact', label: '#BUILDWITHSPIDYKIDS', accent: true},
] as const;

export function Header({onOpenStudent, onOpenClient}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-lowest/95 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-3.5 md:py-4 flex items-center justify-between gap-gutter-sm">
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary rounded-sm"
        >
          <SmartImage
            src={STUDIO_ASSETS.logo}
            alt="Spidy-Kids logo"
            fallbackTitle="SK"
            className="w-10 h-10 rounded-sm object-cover border border-dark-outline-variant shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-[16px] font-semibold text-dark-on-surface uppercase tracking-wider leading-tight whitespace-nowrap">
              Spidy-Kids
            </span>
            <span className="hidden sm:inline font-label text-[11px] font-medium text-dark-secondary tracking-wider whitespace-nowrap">
              MADURAI · 3D STUDIO
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-[12px] font-medium tracking-[0.5px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                link.accent
                  ? 'text-accent-crimson hover:text-dark-secondary'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenStudent}
            className="inline-flex items-center justify-center px-3 sm:px-gutter-md py-2 sm:py-2.5 rounded-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-body text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:border-dark-primary hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
          >
            Student form
          </button>

          <button
            type="button"
            onClick={onOpenClient}
            className="inline-flex items-center justify-center px-3 sm:px-gutter-md py-2 sm:py-2.5 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-dark-primary-container hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
          >
            Client form
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-md py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2.5 rounded-sm font-label text-[12px] font-medium tracking-[0.5px] transition-colors ${
                link.accent
                  ? 'text-accent-crimson hover:bg-dark-surface-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
