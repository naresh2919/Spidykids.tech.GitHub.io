import {useEffect} from 'react';
import {ArrowRight, CheckCircle2, Clock, X} from 'lucide-react';
import type {ProjectTicket} from '../data/studioData';

interface TicketModalProps {
  ticket: ProjectTicket | null;
  onClose: () => void;
  onRequestSimilar: (ticket: ProjectTicket) => void;
}

const STATUS_DISPLAY: Record<ProjectTicket['status'], {label: string; className: string}> = {
  'in-progress': {
    label: 'IN PROGRESS',
    className: 'bg-dark-surface-container text-accent-crimson',
  },
  review: {
    label: 'REVIEW',
    className: 'bg-dark-surface-container text-dark-secondary',
  },
  shipped: {
    label: 'SHIPPED · DELIVERED',
    className: 'bg-dark-secondary-container text-dark-on-secondary-container',
  },
};

export function TicketModal({
  ticket,
  onClose,
  onRequestSimilar,
}: TicketModalProps) {
  useEffect(() => {
    if (!ticket) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [ticket, onClose]);

  if (!ticket) return null;

  const statusMeta = STATUS_DISPLAY[ticket.status];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08090C]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-lg my-auto rounded-lg bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant p-gutter-lg md:p-gutter-xl shadow-2xl">
        <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-[11px] font-medium text-dark-on-surface-variant">
                {ticket.id}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-sm font-label text-[11px] font-medium ${statusMeta.className}`}
              >
                {statusMeta.label}
              </span>
            </div>
            <h2
              id="ticket-modal-title"
              className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase"
            >
              {ticket.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ticket details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface border border-dark-outline-variant shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-gutter-md">
          <p className="font-body text-[15px] leading-[24px] text-dark-on-surface-variant">
            {ticket.scopeDetails}
          </p>

          <div className="flex items-center gap-2 text-dark-secondary font-label text-[12px] font-medium">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{ticket.timeline}</span>
          </div>

          <div className="bg-dark-surface-container border border-dark-outline-variant rounded p-gutter-md flex flex-col gap-2.5">
            <span className="font-label text-[11px] font-medium text-dark-on-surface-variant">
              KEY DELIVERABLES
            </span>
            <ul className="flex flex-col gap-2">
              {ticket.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-body text-[13px] leading-[20px] text-dark-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-accent-crimson shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ticket.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-sm bg-dark-surface-container-high text-accent-crimson font-label text-[11px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <footer className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-dark-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface font-body text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestSimilar(ticket)}
              className="inline-flex items-center gap-gutter-xs px-5 py-2.5 rounded-sm bg-dark-primary text-dark-on-primary font-body text-[13px] font-semibold hover:bg-dark-primary-container transition-colors cursor-pointer"
            >
              <span>Request similar build</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
