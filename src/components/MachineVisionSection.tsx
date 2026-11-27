import { useState } from 'react';
import { motion } from 'motion/react';
import {
  MACHINE_VISION_AREAS,
  VISION_PIPELINE_STAGES,
} from '../data/physicalAiContent';
import { SafeImage } from './SafeImage';

export function MachineVisionSection() {
  const [selectedAreaId, setSelectedAreaId] = useState(MACHINE_VISION_AREAS[0].id);

  const selectedArea =
    MACHINE_VISION_AREAS.find((item) => item.id === selectedAreaId) || MACHINE_VISION_AREAS[0];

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
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-4">
              02 · Machine Vision Foundation
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Intelligence Begins with{' '}
              <span className="text-[#4285F4]">Sight.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-white/72">
              Our foundation in Physical AI begins with machine vision. By combining visual data
              with artificial intelligence, we enable systems to recognise patterns, identify
              abnormalities and support more consistent industrial inspections.
            </p>
          </div>
        </motion.div>

        {/* Image-Driven Spotlight + 4 Technology Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16">
          {/* Dominant Industrial Visual Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[360px] sm:min-h-[460px] rounded-3xl overflow-hidden border border-white/12 bg-[#0E1118]">
              <SafeImage
                src={selectedArea.image}
                alt={selectedArea.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090F] via-[#08090F]/35 to-transparent"
              />

              {/* Subtle technical optical framing reticles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 left-5 w-7 h-7 border-t-2 border-l-2 border-[#4285F4]/80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 right-5 w-7 h-7 border-t-2 border-r-2 border-[#4285F4]/80"
              />

              <div className="absolute bottom-6 inset-x-6 sm:inset-x-8">
                <div className="flex items-center gap-2.5 text-xs text-[#8BB6FF] font-mono mb-2">
                  <span>{selectedArea.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{selectedArea.focusArea}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-2">
                  {selectedArea.title}
                </h3>
                <p className="text-sm sm:text-base text-white/78 max-w-[54ch] leading-relaxed">
                  {selectedArea.description}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Machine Vision Technology Areas */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {MACHINE_VISION_AREAS.map((area) => {
              const isSelected = area.id === selectedAreaId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedAreaId(area.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl p-5 sm:p-6 border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                    isSelected
                      ? 'bg-[#111728] border-[#4285F4]/60'
                      : 'bg-[#0E1016] border-white/10 hover:border-white/22 hover:bg-[#131620]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#4285F4]' : 'text-white/45'
                        }`}
                      >
                        {area.index}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {area.title}
                      </h3>
                    </div>
                    <span className="text-xs text-white/45">{area.focusArea}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-white/68 pl-7">
                    {area.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Deep Learning Visual Inspection Lifecycle Strip */}
        <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/10">
            <div>
              <p className="text-xs font-mono text-[#7EB0FF] mb-2">
                Industrial Machine Vision Architecture
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                From Production Data to Automated Quality Control
              </h3>
            </div>
            <p className="text-sm text-white/62 max-w-[44ch]">
              Deep learning models trained on production-specific imagery integrate directly with
              camera hardware and shop-floor quality systems.
            </p>
          </div>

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
