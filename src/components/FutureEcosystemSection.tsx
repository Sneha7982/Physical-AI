import { useState } from 'react';
import { ECOSYSTEM_LAYERS, type EcosystemLayer } from '../data/physicalAiContent';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

export function FutureEcosystemSection() {
  const [focusedId, setFocusedId] = useState<EcosystemLayer['id']>('vision');

  const focusedLayer =
    ECOSYSTEM_LAYERS.find((layer) => layer.id === focusedId) || ECOSYSTEM_LAYERS[3];

  return (
    <section
      id="future-direction"
      className="relative bg-[#0B0D13] text-white py-24 sm:py-32 border-t border-white/8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 veract-grid-dark opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#132B78]/32 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <SectionHeaderGroup className="text-center max-w-[740px] mx-auto mb-16">
          <SectionHeaderItem>
            <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-4">
              07 · Architectural Direction
            </p>
          </SectionHeaderItem>
          <SectionHeaderItem>
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white mb-5">
              Beyond Vision. Towards Action.
            </h2>
          </SectionHeaderItem>
          <SectionHeaderItem>
            <p className="text-[16px] leading-[1.7] text-white/70">
              We are exploring how machine vision, artificial intelligence and connected physical
              systems can come together to create new possibilities for industrial automation.
            </p>
          </SectionHeaderItem>
        </SectionHeaderGroup>

        {/* Interactive Interconnected Layered Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Layered Architectural Stack Diagram (Machine Vision forms the broad foundation) */}
          <div className="lg:col-span-7 relative">
            {/* Vertical Animated Data Conduit Lines */}
            <svg
              viewBox="0 0 600 420"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full hidden sm:block"
              preserveAspectRatio="none"
            >
              <line x1="190" y1="60" x2="190" y2="360" stroke="#4285F4" strokeOpacity="0.45" strokeWidth="2" className="animate-data-flow" />
              <line x1="300" y1="60" x2="300" y2="360" stroke="#60A5FA" strokeOpacity="0.6" strokeWidth="2" className="animate-data-flow" />
              <line x1="410" y1="60" x2="410" y2="360" stroke="#4285F4" strokeOpacity="0.45" strokeWidth="2" className="animate-data-flow" />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-4">
              {ECOSYSTEM_LAYERS.map((layer, index) => {
                const isSelected = focusedId === layer.id;
                // Visual pyramid/stack widths: Robotics narrowest at top, Machine Vision widest foundation at bottom
                const widthClasses = [
                  'w-full sm:w-[70%]',
                  'w-full sm:w-[80%]',
                  'w-full sm:w-[90%]',
                  'w-full',
                ][index];

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setFocusedId(layer.id)}
                    aria-pressed={isSelected}
                    className={`${widthClasses} text-left rounded-2xl px-6 py-5 border transition-all duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                      layer.isFoundation
                        ? isSelected
                          ? 'bg-gradient-to-r from-[#10214B] via-[#13295E] to-[#0E1938] border-[#4285F4] shadow-[0_14px_45px_rgba(66,133,244,0.22)]'
                          : 'bg-gradient-to-r from-[#0E1833] via-[#101D3D] to-[#0D152B] border-[#4285F4]/55 hover:border-[#4285F4]'
                        : isSelected
                          ? 'bg-[#131929] border-[#4285F4]/70'
                          : 'bg-[#0F121B]/95 border-white/12 hover:border-white/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#7EB0FF] tabular-nums">
                          0{4 - index}
                        </span>
                        <span className="font-display text-lg sm:text-xl font-semibold text-white">
                          {layer.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs ${
                          layer.isFoundation ? 'text-[#93C5FD] font-semibold' : 'text-white/55'
                        }`}
                      >
                        {layer.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Layer Detail Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#0F121C] border border-white/12 p-7 sm:p-9">
              <div className="flex items-center justify-between text-xs text-white/55 pb-4 mb-5 border-b border-white/10">
                <span className="font-mono text-[#7EB0FF]">{focusedLayer.role}</span>
                <span>{focusedLayer.isFoundation ? 'Core Base Layer' : 'Connected Layer'}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
                {focusedLayer.name}
              </h3>

              <p className="text-[15px] sm:text-base leading-[1.7] text-white/74 mb-7">
                {focusedLayer.summary}
              </p>

              <div className="pt-5 border-t border-white/10 space-y-2 text-xs text-white/55 leading-relaxed">
                <p>
                  <strong className="text-white/80 font-medium">Machine Vision</strong> forms the
                  demonstrated foundation of Veract&apos;s Physical AI exploration.
                </p>
                <p>
                  Interconnected sensor and robotic layers represent an emerging engineering
                  direction rather than a pre-packaged commercial product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
