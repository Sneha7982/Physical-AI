import { ArrowUpRight } from 'lucide-react';
import { VERACT_LINKS } from '../data/physicalAiContent';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

interface ClosingCtaSectionProps {
  onOpenContact: (defaultInterest?: string) => void;
}

export function ClosingCtaSection({ onOpenContact }: ClosingCtaSectionProps) {
  return (
    <section
      id="contact-cta"
      className="relative bg-[#080808] text-white py-20 sm:py-28 px-5 sm:px-8 lg:px-10"
    >
      <SectionHeaderGroup className="mx-auto max-w-[1160px] rounded-[32px] veract-cobalt-glow border border-white/12 px-6 py-16 sm:px-12 sm:py-24 text-center shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
        <SectionHeaderItem>
          <p className="text-xs font-medium tracking-[0.2em] text-[#93C5FD] uppercase mb-5">
            Physical AI · Veract
          </p>
        </SectionHeaderItem>

        <SectionHeaderItem>
          <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white max-w-[18ch] mx-auto mb-5">
            Let&apos;s Bring Intelligence to Life.
          </h2>
        </SectionHeaderItem>

        <SectionHeaderItem>
          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-white/76 max-w-[50ch] mx-auto mb-10">
            Explore how AI-powered vision and emerging physical intelligence can support your
            industrial challenges.
          </p>
        </SectionHeaderItem>

        <SectionHeaderItem>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenContact('Visual Inspection AI')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4285F4] hover:bg-[#3373E0] text-white px-7 py-3.5 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A10]"
            >
              Discuss Your Use Case
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={VERACT_LINKS.contactUs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0D0D0D]/80 hover:bg-[#171B26] border border-white/22 text-white px-7 py-3.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
            >
              Contact Us
              <ArrowUpRight className="w-4 h-4 text-white/75" aria-hidden="true" />
            </a>
          </div>
        </SectionHeaderItem>
      </SectionHeaderGroup>
    </section>
  );
}
