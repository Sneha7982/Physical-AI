import { useState } from 'react';
import { motion } from 'motion/react';
import { EVOLUTION_STAGES } from '../data/physicalAiContent';
import { SafeImage } from './SafeImage';

export function EvolutionSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section
      id="seeing-to-acting"
      className="relative bg-[#080808] text-white py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 veract-grid-dark opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="max-w-[740px] mb-16"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-4">
            04 · Signal Architecture
          </p>
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white mb-5">
            From Seeing to Acting.
          </h2>
          <p className="text-[16px] leading-[1.7] text-white/70">
            Physical AI connects visual capture, model inference, and physical response into a
            continuous perception-to-action loop—building outward from proven industrial vision.
          </p>
        </motion.div>

        {/* Animated Connected Data Conduit Header (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block relative h-12 mb-4"
        >
          <svg viewBox="0 0 1200 48" className="w-full h-full" preserveAspectRatio="none">
            <line x1="180" y1="24" x2="1020" y2="24" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <line
              x1="180"
              y1="24"
              x2="1020"
              y2="24"
              stroke="#4285F4"
              strokeWidth="2.5"
              className="animate-data-flow"
            />
            {[180, 600, 1020].map((cx, i) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="24"
                  r={activeStage === i ? '9' : '6'}
                  fill={activeStage === i ? '#4285F4' : '#0E121D'}
                  stroke="#4285F4"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Connected Three-Stage Visual Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {EVOLUTION_STAGES.map((stage, idx) => {
            const isSelected = activeStage === idx;
            return (
              <motion.article
                key={stage.index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setActiveStage(idx)}
                className={`group flex flex-col rounded-3xl overflow-hidden border transition-colors duration-250 ${
                  isSelected
                    ? 'bg-[#101524] border-[#4285F4]/55'
                    : 'bg-[#0D1017] border-white/10 hover:border-white/22'
                }`}
              >
                {/* Stage Visual */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#07090F]">
                  <SafeImage
                    src={stage.image}
                    alt={stage.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017] via-transparent to-black/25"
                  />

                  {/* Stage-specific minimal visual telemetry overlay */}
                  {idx === 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#4285F4]/30 to-transparent border-t border-[#60A5FA]/80 animate-scan-sweep"
                    />
                  )}

                  {idx === 1 && (
                    <svg
                      viewBox="0 0 400 250"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      <rect
                        x="64"
                        y="48"
                        width="272"
                        height="148"
                        rx="4"
                        fill="none"
                        stroke="#4285F4"
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                      />
                      <rect
                        x="98"
                        y="68"
                        width="68"
                        height="44"
                        rx="3"
                        fill="rgba(255,107,107,0.14)"
                        stroke="#FF6B6B"
                        strokeWidth="1.75"
                      />
                      <rect
                        x="224"
                        y="112"
                        width="32"
                        height="30"
                        rx="3"
                        fill="rgba(251,191,36,0.16)"
                        stroke="#FBBF24"
                        strokeWidth="1.75"
                      />
                    </svg>
                  )}

                  {idx === 2 && (
                    <svg
                      viewBox="0 0 400 250"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                    >
                      <path
                        d="M 155 145 C 185 75, 255 70, 295 118"
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth="2.2"
                        className="animate-data-flow"
                      />
                      <circle cx="155" cy="145" r="5" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2" />
                      <circle cx="295" cy="118" r="6" fill="rgba(66,133,244,0.35)" stroke="#FFFFFF" strokeWidth="2" />
                    </svg>
                  )}

                  <span className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-white/70 truncate">
                    {stage.visualCaption}
                  </span>
                </div>

                {/* Stage Copy */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs mb-3">
                      <span className="font-mono text-[#4285F4] tabular-nums">
                        {stage.index} — {stage.title}
                      </span>
                      <span
                        className={`text-xs ${
                          idx === 0
                            ? 'text-white/85 font-medium'
                            : idx === 1
                              ? 'text-[#93C5FD]'
                              : 'text-white/55'
                        }`}
                      >
                        {stage.status}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-white mb-3">
                      {stage.index} — {stage.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-white/70">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                    <span>Stage {stage.index} of 03</span>
                    <span>{stage.status}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
