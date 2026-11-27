import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { VERACT_LINKS } from '../data/physicalAiContent';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/physicalAiState';

interface ContactModalProps {
  open: boolean;
  initialInterest?: string;
  onClose: () => void;
}

const INTEREST_OPTIONS = [
  'Visual Inspection AI',
  'Machine Vision Quality Control',
  'Production Line Monitoring',
  'Vision-Guided Robotics Exploration',
  'General Physical AI Consultation',
] as const;

export function ContactModal({ open, initialInterest, onClose }: ContactModalProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    interest: initialInterest || INTEREST_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setValues((prev) => ({
        ...prev,
        interest: initialInterest || prev.interest || INTEREST_OPTIONS[0],
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialInterest]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/78"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[560px] rounded-3xl bg-[#0E1119] border border-white/14 p-6 sm:p-8 text-white shadow-[0_32px_90px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-mono text-[#7EB0FF] mb-1.5">Veract Physical AI</p>
            <h2
              id="contact-modal-title"
              className="font-display text-2xl font-semibold text-white"
            >
              Discuss Your Use Case
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 space-y-5">
            <div className="flex items-center gap-3 text-[#7EB0FF]">
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="font-display text-lg font-semibold text-white">
                Inquiry prepared for the Veract team
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              Thank you, <strong className="text-white">{values.name}</strong>. Your inquiry
              regarding <strong className="text-white">{values.interest}</strong> for{' '}
              <strong className="text-white">{values.company}</strong> is ready. You can also reach
              Veract directly via our official contact portal or email.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={VERACT_LINKS.contactUs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] hover:bg-[#3373E0] text-white px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Open Veract Contact Portal
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:info@veract.io?subject=${encodeURIComponent(`Physical AI Inquiry: ${values.interest} (${values.company})`)}&body=${encodeURIComponent(values.message)}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 hover:bg-white/10 text-white px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap"
              >
                Send via Email
              </a>
              <button
                type="button"
                onClick={onClose}
                className="text-sm text-white/65 hover:text-white px-3 py-2 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-white/75 mb-1.5">
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={values.name}
                  onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Priya Nair"
                  className="w-full rounded-xl bg-[#090B11] border border-white/14 focus:border-[#4285F4] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/35"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-white/75 mb-1.5">
                  Work email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="name@company.com"
                  className="w-full rounded-xl bg-[#090B11] border border-white/14 focus:border-[#4285F4] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/35"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-company" className="block text-xs font-medium text-white/75 mb-1.5">
                  Organization
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={values.company}
                  onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
                  placeholder="Manufacturing Operations"
                  className="w-full rounded-xl bg-[#090B11] border border-white/14 focus:border-[#4285F4] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/35"
                />
                {errors.company && (
                  <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-interest" className="block text-xs font-medium text-white/75 mb-1.5">
                  Primary focus area
                </label>
                <select
                  id="contact-interest"
                  value={values.interest}
                  onChange={(e) => setValues((prev) => ({ ...prev, interest: e.target.value }))}
                  className="w-full rounded-xl bg-[#090B11] border border-white/14 focus:border-[#4285F4] focus:outline-none px-3.5 py-2.5 text-sm text-white"
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#0E1119] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-white/75 mb-1.5">
                Project or industrial challenge
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell us about your inspection line, visual quality requirements, or automation goals."
                className="w-full rounded-xl bg-[#090B11] border border-white/14 focus:border-[#4285F4] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 resize-y"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-[#FCA5A5]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
              <a
                href={VERACT_LINKS.contactUs}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/60 hover:text-white underline underline-offset-4"
              >
                Or visit veract.co/contact-us directly
              </a>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#4285F4] hover:bg-[#3373E0] text-white px-6 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
