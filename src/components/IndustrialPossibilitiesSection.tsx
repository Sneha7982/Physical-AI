import { motion } from 'motion/react';
import { INDUSTRIAL_APPLICATIONS } from '../data/physicalAiContent';
import { SafeImage } from './SafeImage';

export function IndustrialPossibilitiesSection() {
  return (
    <section
      id="industrial-possibilities"
      className="relative bg-[#080808] text-white py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#7EB0FF] uppercase mb-4">
              06 · Industrial Applications
            </p>
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Intelligence at Work.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.7] text-white/68">
              Anchored by Veract&apos;s demonstrated machine vision deployments and expanding toward
              emerging camera-based monitoring and vision-guided physical automation.
            </p>
          </div>
        </motion.div>

        {/* Asymmetric Image-Driven Bento Grid (Machine Vision applications given prominence) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {INDUSTRIAL_APPLICATIONS.map((app, index) => {
            const isDemonstrated = app.maturity === 'Demonstrated experience';
            return (
              <motion.article
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
                className={`group relative rounded-3xl overflow-hidden border transition-colors duration-250 flex flex-col justify-end ${
                  app.spanClass
                } ${
                  app.featured
                    ? 'min-h-[340px] sm:min-h-[390px] border-[#4285F4]/35 bg-[#0E121D]'
                    : 'min-h-[260px] sm:min-h-[290px] border-white/10 hover:border-white/24 bg-[#0D1017]'
                }`}
              >
                {/* Industrial Photography Backdrop */}
                <SafeImage
                  src={app.image}
                  alt={app.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                {/* Measured high-contrast scrim ensuring WCAG AA readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#07090F]/72 to-[#07090F]/20"
                />

                {/* Content Layer */}
                <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end">
                  {/* Understated unboxed text maturity label (Zero-Pill discipline) */}
                  <div className="flex items-center gap-2 text-xs mb-2.5">
                    <span
                      className={
                        isDemonstrated
                          ? 'text-[#7EB0FF] font-semibold'
                          : 'text-white/62 font-medium'
                      }
                    >
                      {app.maturity}
                    </span>
                    {app.featured && (
                      <>
                        <span aria-hidden="true" className="text-white/35">
                          ·
                        </span>
                        <span className="text-white/65">Machine Vision Core</span>
                      </>
                    )}
                  </div>

                  <h3
                    className={`font-display font-semibold text-white mb-2 ${
                      app.featured ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {app.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-white/76 max-w-[46ch]">
                    {app.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
