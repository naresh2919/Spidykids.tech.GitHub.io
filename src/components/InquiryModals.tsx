import {useEffect, useState, type FormEvent, type ReactNode} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  CLIENT_BUDGET_RANGES,
  CLIENT_BUILD_TYPES,
  STUDENT_DEPARTMENTS,
  STUDENT_PROJECT_TYPES,
  buildWhatsAppUrl,
} from '../data/studioData';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  descId: string;
  badgeText: string;
  badgeClassName: string;
  title: string;
  description: string;
  children: ReactNode;
}

function ModalShell({
  open,
  onClose,
  titleId,
  descId,
  badgeText,
  badgeClassName,
  title,
  description,
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08090C]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-lg my-auto rounded-lg bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant p-gutter-lg md:p-gutter-xl shadow-2xl max-h-[92vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span
              className={`inline-block self-start px-3 py-1 rounded-sm font-label text-[11px] font-medium ${badgeClassName}`}
            >
              {badgeText}
            </span>
            <h2
              id={titleId}
              className="font-headline text-[24px] leading-[30px] font-semibold text-dark-on-surface uppercase"
            >
              {title}
            </h2>
            <p
              id={descId}
              className="font-body text-[13px] leading-[20px] text-dark-on-surface-variant"
            >
              {description}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface border border-dark-outline-variant shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>
        {children}
      </div>
    </div>
  );
}

interface WhatsAppPreviewProps {
  lines: string[];
  onEdit: () => void;
  onClose: () => void;
}

function WhatsAppPreview({lines, onEdit, onClose}: WhatsAppPreviewProps) {
  const [copied, setCopied] = useState(false);
  const messageText = lines.join('\n');
  const waUrl = buildWhatsAppUrl(lines);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="rounded bg-dark-surface-container border border-dark-outline-variant p-gutter-md flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-[11px] font-medium text-dark-secondary">
            FORMATTED BRIEF READY
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-dark-surface-container-high text-dark-on-surface font-label text-[11px] font-medium hover:bg-dark-outline/40 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-dark-secondary" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>Copy text</span>
              </>
            )}
          </button>
        </div>
        <pre className="font-label text-[12px] leading-[19px] text-dark-on-surface whitespace-pre-wrap break-words">
          {messageText}
        </pre>
      </div>

      <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-whatsapp text-on-whatsapp font-body text-[14px] font-semibold hover:brightness-110 transition-all"
        >
          <span>Open WhatsApp with brief</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={onEdit}
          className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface font-body text-[13px] font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Edit details</span>
        </button>
      </div>
    </div>
  );
}

interface StudentDialogProps {
  open: boolean;
  onClose: () => void;
  initialDept?: string;
  initialType?: string;
  initialTopic?: string;
}

export function StudentDialog({
  open,
  onClose,
  initialDept = '',
  initialType = '',
  initialTopic = '',
}: StudentDialogProps) {
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [dept, setDept] = useState('');
  const [deptOther, setDeptOther] = useState('');
  const [projectType, setProjectType] = useState('');
  const [topic, setTopic] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [previewLines, setPreviewLines] = useState<string[] | null>(null);

  useEffect(() => {
    if (open) {
      setDept(initialDept);
      setProjectType(initialType);
      setTopic(initialTopic);
      setError('');
      setPreviewLines(null);
    }
  }, [open, initialDept, initialType, initialTopic]);

  const resolvedDept = dept === 'Other' ? deptOther.trim() : dept;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!resolvedDept) {
      setError('Please select your department.');
      return;
    }
    if (!projectType) {
      setError('Please choose Mini project or Final year project.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp number.');
      return;
    }
    setError('');
    const lines = [
      "Hi Spidy-Kids, I'd like to get a student project started.",
      `Name: ${name.trim()}`,
      `College: ${college.trim()}`,
      `Department: ${resolvedDept}`,
      `Project type: ${projectType}`,
    ];
    if (topic.trim()) lines.push(`Topic: ${topic.trim()}`);
    lines.push(`My WhatsApp: ${phone.trim()}`);
    setPreviewLines(lines);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="student-dialog-title"
      descId="student-dialog-desc"
      badgeText="STUDENT PROJECT"
      badgeClassName="bg-dark-surface-container text-accent-crimson"
      title="Tell us about your project"
      description="Fill this in and we'll prepare your WhatsApp message ready to send."
    >
      {previewLines ? (
        <WhatsAppPreview
          lines={previewLines}
          onEdit={() => setPreviewLines(null)}
          onClose={onClose}
        />
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="s-name"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Full name
            </label>
            <input
              id="s-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="s-college"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              College / institution
            </label>
            <input
              id="s-college"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g. Sethu Institute of Technology"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-dark-on-surface">
              Department
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {STUDENT_DEPARTMENTS.map((item) => {
                const active = dept === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setDept(item);
                      setError('');
                    }}
                    className={`px-3 py-1.5 rounded-sm border font-label text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                        : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary/70'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            {dept === 'Other' && (
              <div className="pt-1">
                <input
                  id="s-dept-other"
                  type="text"
                  value={deptOther}
                  onChange={(e) => {
                    setDeptOther(e.target.value);
                    setError('');
                  }}
                  placeholder="Type your department"
                  autoFocus
                  className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-dark-on-surface">
              Project type
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {STUDENT_PROJECT_TYPES.map((item) => {
                const active = projectType === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setProjectType(item);
                      setError('');
                    }}
                    className={`px-3 py-1.5 rounded-sm border font-label text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                        : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary/70'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="s-topic"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Project topic / idea
            </label>
            <textarea
              id="s-topic"
              rows={2}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="What's the project about? Leave blank if you need topic suggestions."
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary resize-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="s-phone"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Your WhatsApp number
            </label>
            <input
              id="s-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              placeholder="e.g. 9876543210"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface tabular-nums placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="font-body text-[13px] text-accent-crimson bg-dark-primary-container/20 border border-dark-primary/40 rounded-sm px-3 py-2"
            >
              {error}
            </p>
          )}

          <footer className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-whatsapp text-on-whatsapp font-body text-[14px] font-semibold hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Send details on WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </footer>
        </form>
      )}
    </ModalShell>
  );
}

interface ClientDialogProps {
  open: boolean;
  onClose: () => void;
  initialType?: string;
  initialBrief?: string;
}

export function ClientDialog({
  open,
  onClose,
  initialType = '',
  initialBrief = '',
}: ClientDialogProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [buildType, setBuildType] = useState('');
  const [buildTypeOther, setBuildTypeOther] = useState('');
  const [budget, setBudget] = useState('');
  const [brief, setBrief] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [previewLines, setPreviewLines] = useState<string[] | null>(null);

  useEffect(() => {
    if (open) {
      setBuildType(initialType);
      setBrief(initialBrief);
      setError('');
      setPreviewLines(null);
    }
  }, [open, initialType, initialBrief]);

  const resolvedBuildType =
    buildType === 'Other' ? buildTypeOther.trim() : buildType;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!resolvedBuildType) {
      setError('Please select what you need built.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp number.');
      return;
    }
    setError('');
    const lines = [
      "Hi Spidy-Kids, I'd like to discuss a project.",
      `Name: ${name.trim()}`,
      `Business/company: ${company.trim()}`,
      `What I need: ${resolvedBuildType}`,
    ];
    if (budget) lines.push(`Budget range: ${budget}`);
    if (brief.trim()) lines.push(`Brief: ${brief.trim()}`);
    lines.push(`My WhatsApp: ${phone.trim()}`);
    setPreviewLines(lines);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      titleId="client-dialog-title"
      descId="client-dialog-desc"
      badgeText="BUSINESS / STARTUP"
      badgeClassName="bg-dark-secondary-container text-dark-on-secondary-container"
      title="Tell us about your build"
      description="Fill this in and we'll prepare your WhatsApp brief ready to send."
    >
      {previewLines ? (
        <WhatsAppPreview
          lines={previewLines}
          onEdit={() => setPreviewLines(null)}
          onClose={onClose}
        />
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="c-name"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Full name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="c-company"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Business / company name
            </label>
            <input
              id="c-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Choco Cube"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-dark-on-surface">
              What do you need built?
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {CLIENT_BUILD_TYPES.map((item) => {
                const active = buildType === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setBuildType(item.value);
                      setError('');
                    }}
                    className={`px-3 py-1.5 rounded-sm border font-label text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                        : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            {buildType === 'Other' && (
              <div className="pt-1">
                <input
                  id="c-type-other"
                  type="text"
                  value={buildTypeOther}
                  onChange={(e) => {
                    setBuildTypeOther(e.target.value);
                    setError('');
                  }}
                  placeholder="Tell us what you need built"
                  autoFocus
                  className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[14px] font-semibold text-dark-on-surface">
              Budget range (optional)
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {CLIENT_BUDGET_RANGES.map((item) => {
                const active = budget === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setBudget((prev) => (prev === item.value ? '' : item.value))
                    }
                    className={`px-3 py-1.5 rounded-sm border font-label text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary border-dark-primary'
                        : 'bg-dark-surface-container text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="c-brief"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Brief requirements
            </label>
            <textarea
              id="c-brief"
              rows={2}
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              placeholder="What should it do? Any deadline in mind?"
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary resize-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="c-phone"
              className="font-body text-[14px] font-semibold text-dark-on-surface"
            >
              Your WhatsApp number
            </label>
            <input
              id="c-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              placeholder="e.g. 9876543210"
              required
              className="w-full px-3.5 py-2.5 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-[15px] text-dark-on-surface tabular-nums placeholder:text-dark-on-surface-variant/60 focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="font-body text-[13px] text-accent-crimson bg-dark-primary-container/20 border border-dark-primary/40 rounded-sm px-3 py-2"
            >
              {error}
            </p>
          )}

          <footer className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm bg-whatsapp text-on-whatsapp font-body text-[14px] font-semibold hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Send brief on WhatsApp</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </footer>
        </form>
      )}
    </ModalShell>
  );
}
