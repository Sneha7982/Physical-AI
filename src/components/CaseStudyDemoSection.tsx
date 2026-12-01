import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, ScanSearch } from 'lucide-react';
import {
  CASE_STUDY_OUTCOMES,
  IMAGES,
  SHEET_METAL_DEFECTS,
  VERACT_LINKS,
  type DefectCategory,
} from '../data/physicalAiContent';
import { filterDefectRegions } from '../utils/physicalAiState';
import { SafeImage } from './SafeImage';
import { SectionHeaderGroup, SectionHeaderItem } from './SectionHeaderMotion';

type InspectionMode = 'original' | 'ai';

const DEFECT_FILTER_OPTIONS: Array<{ id: DefectCategory; label: string }> = [
  { id: 'all', label: 'All findings' },
  { id: 'scratch', label: 'Scratch' },
  { id: 'dent', label: 'Dent' },
  { id: 'deformation', label: 'Deformation' },
  { id: 'region', label: 'Regions' },
];

export function CaseStudyDemoSection() {
  const [viewMode, setViewMode] = useState<InspectionMode>('ai');
  const [activeFilter, setActiveFilter] = useState<DefectCategory>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleDefects = filterDefectRegions(SHEET_METAL_DEFECTS, activeFilter);

  return (
    <section
      id="demonstrated-experience"
      className="relative bg-[#F6F7FA] text-[#0D0D0D] py-24 sm:py-32 border-t border-black/6 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Heading & Case Study Context */}
        <SectionHeaderGroup className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <SectionHeaderItem>
              <p className="text-xs font-medium tracking-[0.18em] text-[#4285F4] uppercase mb-4">
                03 · Demonstrated Experience · Visual Inspection AI
              </p>
            </SectionHeaderItem>
            <SectionHeaderItem>
              <h2 className="font-display text-[clamp(2.1rem,3.7vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0D0D0D]">
                Precision You Can See.
              </h2>
            </SectionHeaderItem>
          </div>

          <SectionHeaderItem className="lg:col-span-6 flex flex-col items-start lg:items-end justify-between gap-4">
            <p className="text-[16px] leading-[1.7] text-[#3A4150] max-w-[54ch] lg:text-right">
              An AI-powered machine vision system developed to inspect sheet metal components,
              improve defect identification and support quality assessment in high-volume
              manufacturing environments.
            </p>
          </SectionHeaderItem>
        </SectionHeaderGroup>

        {/* Interactive Inspection Demonstration Console */}
        <div
          data-testid="inspection-demo"
          data-view-mode={viewMode}
          className="rounded-3xl bg-[#0D1017] text-white border border-black/10 overflow-hidden shadow-[0_28px_70px_rgba(10,16,32,0.16)]"
        >
          {/* Top Control Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#10141E]">
            <div className="flex flex-wrap items-center gap-3">
              {/* Functional Original vs AI Inspection Toggle */}
              <div
                role="group"
                aria-label="Inspection viewing mode"
                className="inline-flex items-center p-1 rounded-xl bg-black/50 border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('original')}
                  aria-pressed={viewMode === 'original'}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                    viewMode === 'original'
                      ? 'bg-white text-[#0D0D0D]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  Original View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('ai')}
                  aria-pressed={viewMode === 'ai'}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                    viewMode === 'ai'
                      ? 'bg-[#4285F4] text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  <ScanSearch className="w-4 h-4" aria-hidden="true" />
                  AI Inspection View
                </button>
              </div>

              <span className="text-xs text-white/55">
                Illustrative demonstration · Sheet metal component
              </span>
            </div>

            {/* Interactive Defect Focus Filters (Active in AI Inspection View) */}
            {viewMode === 'ai' && (
              <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5">
                {DEFECT_FILTER_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={activeFilter === option.id}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeFilter === option.id
                        ? 'bg-white/15 text-white border border-white/25'
                        : 'text-white/62 hover:text-white hover:bg-white/[0.06] border border-transparent'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Interactive Inspection Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 relative aspect-[16/9] bg-[#080A10] overflow-hidden">
              <SafeImage
                src={IMAGES.sheetMetal}
                alt="Stamped sheet metal industrial part inspected for scratches, dents, and surface deformations"
                className={`w-full h-full object-cover transition-all duration-500 ${
                  viewMode === 'ai' ? 'brightness-90 contrast-110' : 'brightness-100 contrast-100'
                }`}
              />

              {/* Animated optical sweep line in AI Inspection View */}
              {viewMode === 'ai' && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#4285F4]/25 via-[#4285F4]/8 to-transparent border-t border-[#60A5FA]/80 animate-scan-sweep"
                />
              )}

              {/* Calibrated Inspection Bounding Boxes */}
              {viewMode === 'ai' && (
                <div className="absolute inset-0">
                  {visibleDefects.map((defect) => {
                    const isRegion = defect.category === 'region';
                    const isHighlighted = hoveredId === defect.id;
                    const borderColor =
                      defect.severityTone === 'alert'
                        ? 'border-[#FF6B6B]'
                        : defect.severityTone === 'warning'
                          ? 'border-[#FBBF24]'
                          : 'border-[#4285F4]/80';
                    const bgFill =
                      defect.severityTone === 'alert'
                        ? isHighlighted
                          ? 'bg-[#FF6B6B]/22'
                          : 'bg-[#FF6B6B]/10'
                        : defect.severityTone === 'warning'
                          ? isHighlighted
                            ? 'bg-[#FBBF24]/22'
                            : 'bg-[#FBBF24]/10'
                          : 'bg-[#4285F4]/[0.04]';
                    const labelBg =
                      defect.severityTone === 'alert'
                        ? 'bg-[#B91C1C]'
                        : defect.severityTone === 'warning'
                          ? 'bg-[#B45309]'
                          : 'bg-[#1D4ED8]';

                    return (
                      <div
                        key={defect.id}
                        style={{
                          left: `${defect.x}%`,
                          top: `${defect.y}%`,
                          width: `${defect.width}%`,
                          height: `${defect.height}%`,
                        }}
                        onMouseEnter={() => setHoveredId(defect.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className={`absolute transition-all duration-200 ${
                          isRegion ? 'border border-dashed' : 'border-2'
                        } ${borderColor} ${bgFill} rounded-md`}
                      >
                        <span
                          className={`absolute ${
                            isRegion ? 'top-2 right-2' : '-top-7 left-0'
                          } inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium text-white shadow-md whitespace-nowrap ${labelBg}`}
                        >
                          {defect.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Side Inspection Findings Panel */}
            <div className="lg:col-span-4 p-6 sm:p-7 bg-[#0E1119] border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-white/55 pb-4 mb-5 border-b border-white/10">
                  <span className="font-mono text-[#7EB0FF]">
                    {viewMode === 'ai' ? 'AI Inspection Overlay Active' : 'Raw Camera Capture'}
                  </span>
                  <span>Illustrative view</span>
                </div>

                {viewMode === 'original' ? (
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Unprocessed Sheet Metal Frame
                    </h3>
                    <p className="text-sm leading-relaxed text-white/70">
                      Under standard lighting, fine linear scratches, localized dents, and edge
                      flange deformations can be subtle and tiring for human inspectors to spot
                      consistently across high-volume production shifts.
                    </p>
                    <button
                      type="button"
                      onClick={() => setViewMode('ai')}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#7EB0FF] hover:text-white transition-colors cursor-pointer"
                    >
                      Switch to AI Inspection View
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {visibleDefects.map((defect) => (
                      <button
                        key={defect.id}
                        type="button"
                        onMouseEnter={() => setHoveredId(defect.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() =>
                          setActiveFilter((prev) => (prev === defect.category ? 'all' : defect.category))
                        }
                        className={`w-full text-left rounded-xl p-3.5 border transition-colors cursor-pointer ${
                          hoveredId === defect.id
                            ? 'bg-white/[0.08] border-[#4285F4]/60'
                            : 'bg-white/[0.03] border-white/8 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-semibold text-white">{defect.label}</span>
                          <span className="text-[11px] font-mono text-white/50">
                            {defect.category === 'region' ? 'Zone' : 'Surface anomaly'}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-white/65">
                          {defect.description}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-white/52 leading-relaxed">
                Visual overlay is an illustrative demonstration of defect classification regions
                and does not display synthetic performance figures.
              </div>
            </div>
          </div>
        </div>

        {/* Qualitative Outcomes & Official Case Study Link */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CASE_STUDY_OUTCOMES.map((outcome) => (
              <div
                key={outcome}
                className="flex items-center gap-3.5 rounded-2xl bg-white border border-black/8 px-5 py-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#4285F4] shrink-0" aria-hidden="true" />
                <span className="text-[15px] font-medium text-[#111827]">{outcome}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={VERACT_LINKS.visualInspectionCaseStudy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4285F4] hover:bg-[#3373E0] text-white px-7 py-3.5 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7FA]"
            >
              Explore the Case Study
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
