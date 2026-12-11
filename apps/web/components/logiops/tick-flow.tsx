'use client';

import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../motion';

/**
 * The five steps of an operation, ticked off one after another once the list
 * scrolls into view: the rail draws down, and each step's marker fills green
 * with a check just as the rail reaches it.
 *
 * With reduced motion, or without script, every step is shown ticked.
 */
export function TickFlow({ steps }: { steps: { title: string; body?: string }[] }) {
  const reduced = useReducedMotionSafe();
  const STEP = 0.55;

  return (
    <motion.ol
      className="relative pl-10 sm:pl-12"
      initial={reduced ? false : 'off'}
      whileInView="on"
      viewport={{ once: true, margin: '-15% 0px' }}
    >
      <span aria-hidden className="absolute bottom-3 left-[0.8rem] top-3 w-px bg-overlay/12 sm:left-[0.95rem]" />
      <motion.span
        aria-hidden
        className="absolute bottom-3 left-[0.8rem] top-3 w-px origin-top bg-emerald-500 sm:left-[0.95rem]"
        variants={{ off: { scaleY: 0 }, on: { scaleY: 1, transition: { duration: STEP * steps.length, ease: 'linear' } } }}
      />
      {steps.map((step, i) => (
        <li key={step.title} className="relative pb-8 last:pb-0">
          <motion.span
            aria-hidden
            className="absolute -left-10 top-0.5 flex h-7 w-7 items-center justify-center rounded-full border border-overlay/20 bg-[rgb(var(--c-page))] text-emerald-600 sm:-left-12"
            variants={{
              off: { backgroundColor: 'rgb(var(--c-page))', scale: 0.9 },
              on: { backgroundColor: 'rgb(16 185 129)', scale: 1, borderColor: 'rgb(16 185 129)', transition: { delay: i * STEP, duration: 0.35 } },
            }}
          >
            <motion.svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d="M3.8 8.4l2.7 2.7 5.7-6"
                variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1, transition: { delay: i * STEP + 0.15, duration: 0.3 } } }}
              />
            </motion.svg>
          </motion.span>
          <motion.div
            variants={{ off: { opacity: 0.45 }, on: { opacity: 1, transition: { delay: i * STEP, duration: 0.4 } } }}
          >
            <h3 className="font-heading text-lg text-fg">{step.title}</h3>
            {step.body && <p className="prose-measure mt-1.5 text-sm">{step.body}</p>}
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}
