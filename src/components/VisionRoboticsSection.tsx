import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ROBOTICS_SCENARIO_STEPS } from '../data/physicalAiContent';
import { VisionToRobotics3DScene } from './VisionToRobotics3DScene';

export function VisionRoboticsSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ROBOTICS_SCENARIO_STEPS.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const handleSelectStep = (step: number) => {
    setAutoPlay(false);
    setActiveStep(step);
  };

  return (
    <section
      id="vision-robotics"
      className="relative bg-white text-[#0D0D0D] py-24 sm:py-32 border-t border-black/6 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#4285F4] uppercase mb-4">
              05 · Vision-to-Robotics Concept · Future Integration Possibility
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.7vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0D0D0D]">
              When Machines See, They Can Do More.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-[#3A4150]">
              Combining machine vision with robotic systems creates opportunities for machines to
              identify objects, understand their position and respond through precise physical
              movements.
            </p>
          </div>
        </motion.div>

        {/* Interactive 3D Scenario + 4-Step Sequence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 4-Step Sequence Selector */}
          <div
            role="tablist"
            aria-label="Vision-to-robotics sequence steps"
            className="lg:col-span-5 flex flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-3">
              {ROBOTICS_SCENARIO_STEPS.map((item) => {
                const isSelected = activeStep === item.step;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectStep(item.step)}
                    className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285F4] ${
                      isSelected
                        ? 'bg-[#0D1017] text-white border-[#0D1017] shadow-[0_14px_34px_rgba(13,18,32,0.16)]'
                        : 'bg-[#F6F7FA] text-[#0D0D0D] border-black/8 hover:border-black/20 hover:bg-[#EFF2F8]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#7EB0FF]' : 'text-[#4285F4]'
                        }`}
                      >
                        Step {item.code}
                      </span>
                      <span
                        className={`text-xs ${
                          isSelected ? 'text-white/60' : 'text-[#5A6475]'
                        }`}
                      >
                        {item.conceptFocus}
                      </span>
                    </div>
                    <h3
                      className={`font-display text-base sm:text-lg font-semibold mb-1.5 ${
                        isSelected ? 'text-white' : 'text-[#0D0D0D]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isSelected ? 'text-white/75' : 'text-[#4B5563]'
                      }`}
                    >
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5A6475] leading-relaxed pt-2">
              Presented as an emerging AI-and-robotics integration possibility. Veract builds
              intelligent vision and decision software rather than manufacturing robotic hardware.
            </p>
          </div>

          {/* Live Interactive Three.js 3D Point Cloud & Pick-and-Place Canvas */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[540px] rounded-3xl overflow-hidden border border-black/12 bg-[#090D16] shadow-[0_24px_65px_rgba(13,18,32,0.16)]">
              <VisionToRobotics3DScene
                activeStep={activeStep}
                autoPlay={autoPlay}
                onToggleAutoPlay={() => setAutoPlay((prev) => !prev)}
                onSelectStep={handleSelectStep}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
