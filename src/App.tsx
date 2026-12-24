/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {BoardSection} from './components/BoardSection';
import {ContactSection} from './components/ContactSection';
import {DeveloperSection} from './components/DeveloperSection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ClientDialog, StudentDialog} from './components/InquiryModals';
import {PricingSection} from './components/PricingSection';
import {ServicesSection} from './components/ServicesSection';
import {TicketModal} from './components/TicketModal';
import type {ProjectTicket} from './data/studioData';

interface StudentPrefill {
  dept?: string;
  type?: string;
  topic?: string;
}

interface ClientPrefill {
  type?: string;
  brief?: string;
}

export default function App() {
  const [studentOpen, setStudentOpen] = useState(false);
  const [studentPrefill, setStudentPrefill] = useState<StudentPrefill>({});
  const [clientOpen, setClientOpen] = useState(false);
  const [clientPrefill, setClientPrefill] = useState<ClientPrefill>({});
  const [selectedTicket, setSelectedTicket] = useState<ProjectTicket | null>(null);

  const openStudentModal = (dept?: string, type?: string, topic?: string) => {
    setStudentPrefill({dept, type, topic});
    setStudentOpen(true);
  };

  const openClientModal = (type?: string, brief?: string) => {
    setClientPrefill({type, brief});
    setClientOpen(true);
  };

  const handleRequestSimilar = (ticket: ProjectTicket) => {
    setSelectedTicket(null);
    if (ticket.audience === 'student') {
      openStudentModal(
        undefined,
        ticket.suggestedType,
        `Something similar to "${ticket.title}" (${ticket.tags.join(', ')})`,
      );
    } else {
      openClientModal(
        ticket.suggestedType,
        `Looking for a build similar to "${ticket.title}" (${ticket.tags.join(', ')}).`,
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header
        onOpenStudent={() => openStudentModal()}
        onOpenClient={() => openClientModal()}
      />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          onOpenStudent={(dept) => openStudentModal(dept)}
          onOpenClient={(type) => openClientModal(type)}
        />
        <BoardSection onSelectTicket={setSelectedTicket} />
        <DeveloperSection />
        <PricingSection
          onOpenStudent={(dept, type) => openStudentModal(dept, type)}
          onOpenClient={(type) => openClientModal(type)}
        />
        <ContactSection />
      </main>

      <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <div className="font-body text-[13px] text-dark-on-surface-variant">
            © 2026 Spidy-Kids, Madurai
          </div>
          <div className="font-label text-[12px] font-medium text-dark-on-surface-variant">
            Student projects · Client builds · Open for work
          </div>
        </div>
      </footer>

      <StudentDialog
        open={studentOpen}
        onClose={() => setStudentOpen(false)}
        initialDept={studentPrefill.dept}
        initialType={studentPrefill.type}
        initialTopic={studentPrefill.topic}
      />

      <ClientDialog
        open={clientOpen}
        onClose={() => setClientOpen(false)}
        initialType={clientPrefill.type}
        initialBrief={clientPrefill.brief}
      />

      <TicketModal
        ticket={selectedTicket}
        onClose={() => setSelectedTicket(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
