import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroPhysicalAIScene } from './HeroPhysicalAIScene';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between bg-[#080808] overflow-hidden pt-24 pb-8"
    >
      {/* Subtle Veract royal-cobalt ambient lighting & technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 veract-grid-dark opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[640px] h-[520px] rounded-full bg-[#132B78]/35 blur-[130px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <SectionHeaderGroup
            immediate
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            <SectionHeaderItem>
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#7EB0FF] mb-5">
                <span aria-hidden="true" className="w-7 h-px bg-[#4285F4]" />
                <span>PHYSICAL AI</span>
              </div>
            </SectionHeaderItem>

            <SectionHeaderItem>
              <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white mb-6">
                Where Intelligence Meets the{' '}
                <span className="text-[#4285F4]">Physical World.</span>
              </h1>
            </SectionHeaderItem>

            <SectionHeaderItem>
              <p className="text-[16px] sm:text-[17px] leading-[1.65] text-white/72 max-w-[46ch] mb-8">
                From intelligent vision to physical interaction, explore how AI can enable machines to
                perceive, understand and respond to real-world environments.
              </p>
            </SectionHeaderItem>

            {/* Primary & Secondary CTAs matching Veract rounded-full button language */}
            <SectionHeaderItem>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#beyond-digital"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4285F4] hover:bg-[#3373E0] text-white px-6 py-3 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
                >
                  Explore the Possibilities
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] hover:bg-[#181B24] border border-white/18 text-white px-6 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4]"
                >
                  Get in Touch
                  <ArrowUpRight className="w-4 h-4 text-white/75" aria-hidden="true" />
                </button>
              </div>
            </SectionHeaderItem>

            {/* Quiet unboxed conceptual note — zero pills */}
            <SectionHeaderItem className="w-full max-w-[460px]">
              <div className="mt-9 pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/55">
                <span>Machine Vision Foundation</span>
                <span aria-hidden="true">·</span>
                <span>AI Decision Layer</span>
                <span aria-hidden="true">·</span>
                <span>Conceptual Robotics Direction</span>
              </div>
            </SectionHeaderItem>
          </SectionHeaderGroup>

          {/* Dominant Interactive 3D Focal Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[600px] rounded-3xl overflow-hidden border border-white/12 bg-[#070A12] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <HeroPhysicalAIScene />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
