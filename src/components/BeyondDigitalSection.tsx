import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BEYOND_DIGITAL_STATES, IMAGES, type VisualStateStep } from '../data/physicalAiContent';
import { SafeImage } from './SafeImage';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

export function BeyondDigitalSection() {
  const [activeState, setActiveState] = useState<VisualStateStep['id']>('understanding');
  const [userSelected, setUserSelected] = useState(false);

  // Gentle auto-cycle through the three visual states unless reduced motion or user clicked
  useEffect(() => {
    if (userSelected) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const order: VisualStateStep['id'][] = ['physical', 'understanding', 'response'];
    const interval = window.setInterval(() => {
      setActiveState((current) => {
        const idx = order.indexOf(current);
        return order[(idx + 1) % order.length];
      });
    }, 4600);

    return () => window.clearInterval(interval);
  }, [userSelected]);

  const currentMeta =
    BEYOND_DIGITAL_STATES.find((s) => s.id === activeState) || BEYOND_DIGITAL_STATES[0];

  return (
    <section
      id="beyond-digital"
      className="relative bg-white text-[#0D0D0D] py-24 sm:py-32 border-t border-black/6 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 veract-grid-light opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Editorial Narrative & State Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <SectionHeaderGroup>
              <SectionHeaderItem>
                <p className="text-xs font-medium tracking-[0.18em] text-[#4285F4] uppercase mb-4">
                  01 · Conceptual Shift
                </p>
              </SectionHeaderItem>
              <SectionHeaderItem>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0D0D0D] mb-6">
                  Beyond Digital Intelligence.
                </h2>
              </SectionHeaderItem>
              <SectionHeaderItem>
                <p className="text-[16px] leading-[1.7] text-[#3A4150] mb-10 max-w-[46ch]">
                  Physical AI brings artificial intelligence into real-world environments. By
                  combining machine vision, intelligent decision-making and physical systems, it
                  opens new possibilities for how machines interact with the world around them.
                </p>
              </SectionHeaderItem>
            </SectionHeaderGroup>

            {/* Interactive Three-State Selector (Clean editorial rows, no pill clutter) */}
            <div
              role="tablist"
              aria-label="Physical AI visual transformation states"
              className="flex flex-col divide-y divide-black/10 border-t border-b border-black/10"
            >
              {BEYOND_DIGITAL_STATES.map((step) => {
                const isActive = step.id === activeState;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setUserSelected(true);
                      setActiveState(step.id);
                    }}
                    className={`group text-left py-5 px-3 -mx-3 rounded-xl transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                      isActive ? 'bg-[#F3F6FD]' : 'hover:bg-black/[0.025]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-[#4285F4] font-semibold' : 'text-[#6B7280]'
                          }`}
                        >
                          {step.index}
                        </span>
                        <span
                          className={`font-display text-lg font-semibold ${
                            isActive ? 'text-[#0D0D0D]' : 'text-[#3A4150] group-hover:text-[#0D0D0D]'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                      <span
                        className={`text-xs transition-opacity ${
                          isActive ? 'text-[#4285F4] opacity-100' : 'text-[#6B7280] opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        Active state
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2.5 pl-8 text-sm leading-relaxed text-[#4B5563]">
                        {step.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Transformation Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div
              data-testid="beyond-digital-stage"
              data-active-state={activeState}
              className="relative flex-1 min-h-[380px] sm:min-h-[480px] rounded-3xl overflow-hidden bg-[#0B0E16] border border-black/10 shadow-[0_24px_60px_rgba(13,18,32,0.12)]"
            >
              {/* Base Industrial Component Photo */}
              <SafeImage
                src={IMAGES.sheetMetal}
                alt="Stamped sheet metal industrial component transitioning across visual AI states"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  activeState === 'physical'
                    ? 'scale-100 brightness-100 contrast-100'
                    : activeState === 'understanding'
                      ? 'scale-[1.03] brightness-90 contrast-110 saturate-75'
                      : 'scale-[1.02] brightness-85 contrast-105'
                }`}
              />

              {/* Subtle bottom scrim for caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080A10]/92 via-[#080A10]/55 to-transparent"
              />

              {/* State 02 Overlay: AI-generated visual understanding */}
              <svg
                viewBox="0 0 1000 562"
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-500 ${
                  activeState === 'understanding' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Optical calibration grid */}
                <defs>
                  <pattern id="aiSubGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(66,133,244,0.22)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect x="132" y="96" width="730" height="350" fill="url(#aiSubGrid)" />

                {/* Component silhouette contour segmentation */}
                <path
                  d="M 162 118 L 478 118 L 494 134 L 718 134 L 724 148 L 826 154 L 844 265 L 842 360 L 765 385 L 672 426 L 238 424 L 224 398 L 185 398 L 160 320 Z"
                  fill="rgba(66,133,244,0.10)"
                  stroke="#4285F4"
                  strokeWidth="2.5"
                />

                {/* Structural feature keypoints */}
                {[
                  [162, 118],
                  [478, 118],
                  [718, 134],
                  [826, 154],
                  [842, 360],
                  [672, 426],
                  [238, 424],
                  [642, 238],
                  [598, 282],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="5.5" fill="#FFFFFF" stroke="#4285F4" strokeWidth="2.5" />
                  </g>
                ))}

                {/* Surface geometry callout */}
                <line x1="598" y1="282" x2="695" y2="210" stroke="#93C5FD" strokeWidth="1.5" />
                <rect x="695" y="190" width="175" height="32" rx="6" fill="rgba(10,14,24,0.88)" stroke="rgba(66,133,244,0.6)" />
                <text x="708" y="211" fill="#E5EEFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                  Surface contour map
                </text>
              </svg>

              {/* State 03 Overlay: Potential physical response (grasp vectors & transfer arc) */}
              <svg
                viewBox="0 0 1000 562"
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-500 ${
                  activeState === 'response' ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Target grasp datum crosshair */}
                <circle cx="485" cy="265" r="36" fill="rgba(66,133,244,0.14)" stroke="#4285F4" strokeWidth="2" />
                <circle cx="485" cy="265" r="6" fill="#FFFFFF" />
                <line x1="485" y1="215" x2="485" y2="315" stroke="#93C5FD" strokeWidth="1.5" />
                <line x1="435" y1="265" x2="535" y2="265" stroke="#93C5FD" strokeWidth="1.5" />

                {/* Gripper contact pads */}
                <rect x="444" y="246" width="10" height="38" rx="3" fill="#4285F4" />
                <rect x="516" y="246" width="10" height="38" rx="3" fill="#4285F4" />

                {/* Conceptual trajectory path to routing station */}
                <path
                  d="M 485 265 C 540 120, 740 110, 860 185"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="3"
                  className="animate-data-flow"
                />
                <circle cx="860" cy="185" r="14" fill="rgba(66,133,244,0.25)" stroke="#FFFFFF" strokeWidth="2" />

                <rect x="612" y="96" width="234" height="34" rx="6" fill="rgba(10,14,24,0.9)" stroke="rgba(66,133,244,0.65)" />
                <text x="626" y="118" fill="#FFFFFF" fontSize="13" fontFamily="JetBrains Mono, monospace">
                  Conceptual grasp trajectory
                </text>
              </svg>

              {/* Animated scanning beam during understanding state */}
              {activeState === 'understanding' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#4285F4]/30 via-[#4285F4]/10 to-transparent border-t border-[#60A5FA] animate-scan-sweep"
                />
              )}

              {/* Bottom Editorial State Caption */}
              <div className="absolute bottom-5 inset-x-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                <div>
                  <div className="font-mono text-xs text-[#7EB0FF] mb-1">
                    Stage {currentMeta.index} / 03 · {currentMeta.label}
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium text-white/95">
                    {currentMeta.caption}
                  </p>
                </div>
                <span className="text-xs text-white/60 whitespace-nowrap">
                  Illustrative visual sequence
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
