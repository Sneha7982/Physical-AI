import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { INDUSTRIAL_APPLICATIONS } from '../data/physicalAiContent';
import {
  getNextApplicationTabId,
  resolveSelectedApplication,
} from '../utils/physicalAiState';
import { SafeImage } from './SafeImage';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

export function IndustrialPossibilitiesSection() {
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIAL_APPLICATIONS[0].id);
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeApp = resolveSelectedApplication(INDUSTRIAL_APPLICATIONS, selectedId);
  const isDemonstrated = activeApp.maturity === 'Demonstrated experience';

  const selectTab = (id: string, focusTab = false) => {
    setSelectedId(id);
    const tabEl = tabRefs.current[id];
    const listEl = tablistRef.current;
    if (tabEl) {
      if (focusTab) {
        tabEl.focus();
      }
      // Automatically bring the selected tab into view when horizontal scrolling is active
      if (listEl && listEl.scrollWidth > listEl.clientWidth + 1) {
        tabEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentId: string) => {
    let direction: 'next' | 'prev' | 'first' | 'last' | null = null;
    if (event.key === 'ArrowRight') {
      direction = 'next';
    } else if (event.key === 'ArrowLeft') {
      direction = 'prev';
    } else if (event.key === 'Home') {
      direction = 'first';
    } else if (event.key === 'End') {
      direction = 'last';
    }

    if (!direction) {
      return;
    }

    event.preventDefault();
    const nextId = getNextApplicationTabId(INDUSTRIAL_APPLICATIONS, currentId, direction);
    selectTab(nextId, true);
  };

  return (
    <section
      id="industrial-possibilities"
      className="relative bg-[#080808] text-white py-16 sm:py-22 lg:py-26 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Section Header (retained verbatim) */}
        <SectionHeaderGroup className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-8 sm:mb-10 lg:mb-12">
          <div className="lg:col-span-7">
            <SectionHeaderItem>
              <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-3 sm:mb-4">
                06 · Industrial Applications
              </p>
            </SectionHeaderItem>
            <SectionHeaderItem>
              <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                Intelligence at Work.
              </h2>
            </SectionHeaderItem>
          </div>

          <SectionHeaderItem className="lg:col-span-5">
            <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-white/68">
              Anchored by Veract&apos;s demonstrated machine vision deployments and expanding toward
              emerging camera-based monitoring and vision-guided physical automation.
            </p>
          </SectionHeaderItem>
        </SectionHeaderGroup>

        {/* Single Horizontal Row of Seven Application Tabs (Scrollable on Narrower Viewports, Never Wrapping) */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Industrial applications"
          data-testid="application-selector-list"
          className="flex flex-row flex-nowrap items-center gap-2 sm:gap-2.5 overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pb-2 lg:pb-0 mb-5 sm:mb-6 lg:mb-7 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {INDUSTRIAL_APPLICATIONS.map((app) => {
            const isSelected = app.id === activeApp.id;

            return (
              <button
                key={app.id}
                ref={(el) => {
                  tabRefs.current[app.id] = el;
                }}
                id={`application-tab-${app.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="featured-application-panel"
                tabIndex={isSelected ? 0 : -1}
                data-testid={`application-selector-${app.id}`}
                onClick={() => selectTab(app.id)}
                onKeyDown={(event) => handleTabKeyDown(event, app.id)}
                className={`shrink-0 snap-start whitespace-nowrap rounded-xl px-3.5 sm:px-4 py-2.5 text-[13.5px] sm:text-[14px] font-medium leading-none border transition-colors duration-200 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] ${
                  isSelected
                    ? 'bg-[#4285F4] border-[#4285F4] text-white'
                    : 'bg-[#0E1118] border-white/10 text-white/74 hover:text-white hover:border-white/24 hover:bg-[#141824]'
                }`}
              >
                {app.title}
              </button>
            );
          })}
        </div>

        {/* Single Featured Content Panel (45% Image Left / 55% Content Right on Tablet & Desktop; Stacked on Mobile) */}
        <div
          id="featured-application-panel"
          role="tabpanel"
          aria-labelledby={`application-tab-${activeApp.id}`}
          data-testid="featured-application-card"
          className="grid grid-cols-1 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/12 bg-[#0D1017]"
        >
          {/* Left Side (~45%): Existing Industrial Image */}
          <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[340px] lg:min-h-[380px] bg-[#0A0C12] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.id}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={activeApp.image}
                  alt={activeApp.imageAlt}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side (~55%): Vertically Centered Category Label, Title, and Description */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:px-12 lg:py-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeApp.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-2 text-xs mb-3">
                  <span
                    className={
                      isDemonstrated
                        ? 'text-[#7EB0FF] font-semibold'
                        : 'text-white/60 font-medium'
                    }
                  >
                    {activeApp.maturity}
                  </span>
                  {activeApp.featured && (
                    <>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="text-white/62">Machine Vision Core</span>
                    </>
                  )}
                </div>

                <h3 className="font-display text-[22px] sm:text-[28px] lg:text-[34px] font-semibold leading-[1.15] tracking-[-0.015em] text-white mb-3 sm:mb-4">
                  {activeApp.title}
                </h3>

                <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.68] text-white/74 max-w-[48ch]">
                  {activeApp.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
