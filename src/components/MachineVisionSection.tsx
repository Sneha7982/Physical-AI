import {
  MACHINE_VISION_AREAS,
  VISION_PIPELINE_STAGES,
} from '../data/physicalAiContent';
import { SafeImage } from './SafeImage';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

const CARD_IMAGE_POSITION: Record<string, string> = {
  'visual-perception': 'object-center',
  'defect-recognition': 'object-center',
  'intelligent-analysis': 'object-[68%_50%]',
  'quality-insights': 'object-[34%_48%]',
};

export function MachineVisionSection() {
  return (
    <section
      id="machine-vision"
      className="relative bg-[#080808] text-white py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle cobalt ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-[#132B78]/25 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <SectionHeaderGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <SectionHeaderItem>
              <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-4">
                02 · Machine Vision Foundation
              </p>
            </SectionHeaderItem>
            <SectionHeaderItem>
              <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                Intelligence Begins with{' '}
                <span className="text-[#4285F4]">Sight.</span>
              </h2>
            </SectionHeaderItem>
          </div>

          <SectionHeaderItem className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-white/72">
              Our foundation in Physical AI begins with machine vision. By combining visual data
              with artificial intelligence, we enable systems to recognise patterns, identify
              abnormalities and support more consistent industrial inspections.
            </p>
          </SectionHeaderItem>
        </SectionHeaderGroup>

        {/* Four-Column Image-Led Editorial Grid */}
        <div
          data-testid="machine-vision-cards"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-11 xl:gap-x-8 mb-20"
        >
          {MACHINE_VISION_AREAS.map((area) => {
            const imagePosClass = CARD_IMAGE_POSITION[area.id] ?? 'object-center';

            return (
              <article
                key={area.id}
                data-testid={`vision-card-${area.id}`}
                className="group flex flex-col text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
              >
                {/* Top Industrial Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#10131A] ring-1 ring-inset ring-white/[0.08] mb-5">
                  <SafeImage
                    src={area.image}
                    alt={area.imageAlt}
                    className={`h-full w-full object-cover ${imagePosClass} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/35 via-transparent to-transparent transition-opacity duration-500 group-hover:opacity-60"
                  />
                </div>

                {/* Topic Title */}
                <h3 className="font-display text-[1.22rem] sm:text-[1.28rem] font-semibold leading-[1.28] tracking-[-0.015em] text-white transition-colors duration-300 group-hover:text-[#7EB0FF] mb-2.5">
                  {area.title}
                </h3>

                {/* Topic Description */}
                <p className="text-[14.5px] leading-[1.68] text-white/66">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Deep Learning Visual Inspection Lifecycle Strip */}
        <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-8 lg:p-10">
          <SectionHeaderGroup className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/10">
            <div>
              <SectionHeaderItem>
                <p className="text-xs font-mono text-[#7EB0FF] mb-2">
                  Industrial Machine Vision Architecture
                </p>
              </SectionHeaderItem>
              <SectionHeaderItem>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  From Production Data to Automated Quality Control
                </h3>
              </SectionHeaderItem>
            </div>
            <SectionHeaderItem>
              <p className="text-sm text-white/62 max-w-[44ch]">
                Deep learning models trained on production-specific imagery integrate directly with
                camera hardware and shop-floor quality systems.
              </p>
            </SectionHeaderItem>
          </SectionHeaderGroup>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {VISION_PIPELINE_STAGES.map((stage) => (
              <div key={stage.step} className="flex flex-col">
                <span className="font-mono text-xs text-[#4285F4] tabular-nums mb-3">
                  [{stage.step}]
                </span>
                <h4 className="font-display text-base font-semibold text-white mb-2">
                  {stage.title}
                </h4>
                <p className="text-sm leading-relaxed text-white/65">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
