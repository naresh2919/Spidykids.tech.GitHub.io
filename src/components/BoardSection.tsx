import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  BOARD_COLUMNS,
  BOARD_TICKETS,
  type ProjectTicket,
  type TicketAudience,
} from '../data/studioData';

interface BoardSectionProps {
  onSelectTicket: (ticket: ProjectTicket) => void;
}

type AudienceFilter = 'all' | TicketAudience;

export function BoardSection({onSelectTicket}: BoardSectionProps) {
  const [filter, setFilter] = useState<AudienceFilter>('all');

  const visibleTickets =
    filter === 'all'
      ? BOARD_TICKETS
      : BOARD_TICKETS.filter((ticket) => ticket.audience === filter);

  return (
    <section
      id="board"
      className="py-16 md:py-section bg-dark-surface-container-low border-y border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-[12px] font-medium text-accent-crimson uppercase tracking-wider">
              02 / RECENT WORK
            </span>
            <h2 className="font-display text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] text-dark-on-surface uppercase tracking-[0.8px] md:tracking-[1px]">
              What&apos;s moving through right now.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-gutter-md">
            <div
              role="tablist"
              aria-label="Filter recent work tickets"
              className="inline-flex items-center gap-1 p-1 rounded-sm bg-dark-surface-container border border-dark-outline-variant"
            >
              {(
                [
                  {id: 'all', label: 'All'},
                  {id: 'student', label: 'Students'},
                  {id: 'client', label: 'Clients'},
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className={`px-3 py-1 rounded-sm font-label text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    filter === item.id
                      ? 'bg-dark-primary text-dark-on-primary'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="font-label text-[12px] font-medium text-dark-secondary tabular-nums whitespace-nowrap">
              {visibleTickets.length} {filter === 'all' ? 'ACTIVE & SHIPPED TICKETS' : 'MATCHING TICKETS'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
          {BOARD_COLUMNS.map((col) => {
            const colTickets = visibleTickets.filter((t) => t.status === col.id);
            const isShipped = col.id === 'shipped';
            const isReview = col.id === 'review';

            return (
              <div
                key={col.id}
                className="bg-dark-surface-container border border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between px-1">
                  <span className={`font-label text-[12px] font-medium ${col.accentClass}`}>
                    {col.title}
                  </span>
                  <span className="font-label text-[11px] font-medium tabular-nums px-2.5 py-0.5 rounded-full bg-dark-surface-container-high text-dark-on-surface">
                    {colTickets.length}
                  </span>
                </div>

                {colTickets.length === 0 ? (
                  <div className="rounded border border-dashed border-dark-outline-variant p-gutter-md text-center font-body text-[13px] text-dark-on-surface-variant">
                    No {filter} tickets in this column right now.
                  </div>
                ) : (
                  colTickets.map((ticket) => (
                    <button
                      key={ticket.id}
                      type="button"
                      onClick={() => onSelectTicket(ticket)}
                      className="group w-full text-left bg-dark-surface-container-low border border-dark-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs transition-all duration-150 hover:border-dark-primary hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-label text-[11px] font-medium ${
                            isShipped ? 'text-dark-secondary' : 'text-dark-on-surface-variant'
                          }`}
                        >
                          {ticket.id}
                          {ticket.statusLabel ? ` · ${ticket.statusLabel}` : ''}
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-dark-on-surface-variant opacity-0 group-hover:opacity-100 group-hover:text-accent-crimson transition-opacity shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-body text-[16px] leading-[24px] font-semibold text-dark-on-surface">
                        {ticket.title}
                      </h3>
                      <p className="font-body text-[13px] leading-[20px] text-dark-on-surface-variant text-balance">
                        {ticket.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {ticket.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 rounded-sm font-label text-[11px] font-medium ${
                              isShipped
                                ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                                : isReview
                                  ? 'bg-dark-surface-container-high text-dark-secondary'
                                  : 'bg-dark-surface-container-high text-accent-crimson'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
