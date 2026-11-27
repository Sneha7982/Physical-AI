import { useEffect, useState } from 'react';
import { computeScrollProgress } from '../utils/physicalAiState';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const next = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      setProgress(next);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const percentage = Math.round(progress * 100);

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      data-testid="scroll-progress-bar"
      data-progress={percentage}
      className="fixed top-0 inset-x-0 z-[60] h-[3px] bg-black/10 pointer-events-none"
    >
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#1E4BB8] via-[#4285F4] to-[#7EB0FF] shadow-[0_0_8px_rgba(66,133,244,0.45)] transition-transform duration-150 ease-out motion-reduce:transition-none will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
