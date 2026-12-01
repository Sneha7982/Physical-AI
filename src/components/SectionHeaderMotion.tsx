import type { ReactNode } from 'react';
import { motion, type Variants } from 'motion/react';

export const NARRATIVE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const sectionHeaderContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

export const sectionHeaderItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: NARRATIVE_EASE,
    },
  },
};

interface SectionHeaderGroupProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/**
 * Scroll-triggered narrative header container that orchestrates staggered fade-in
 * entrances for eyebrow, headline, and supporting description elements.
 */
export function SectionHeaderGroup({
  children,
  className,
  immediate = false,
}: SectionHeaderGroupProps) {
  if (immediate) {
    return (
      <motion.div
        data-testid="section-header-animated"
        variants={sectionHeaderContainerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-testid="section-header-animated"
      variants={sectionHeaderContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderItemProps {
  children: ReactNode;
  className?: string;
}

export function SectionHeaderItem({ children, className }: SectionHeaderItemProps) {
  return (
    <motion.div variants={sectionHeaderItemVariants} className={className}>
      {children}
    </motion.div>
  );
}
