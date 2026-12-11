'use client';

import { motion } from 'framer-motion';
import { useReducedMotionSafe } from './motion';

/**
 * A heading whose words resolve one after another as it scrolls into view.
 *
 * Each word rises a few pixels and sharpens from a slight blur; the stagger
 * is short enough that a six-word line is finished inside half a second. The
 * full text is in the markup from the first byte (and as the accessible name),
 * so it reads the same with scripts off, with reduced motion on, or to a
 * crawler. Used on section headings only — body copy does not get it.
 */
export function WordsIn({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotionSafe();
  if (reduced) return <span className={className}>{text}</span>;
  const words = text.split(' ').filter(Boolean);
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ staggerChildren: 0.055 }}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden className="inline-block">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 14, filter: 'blur(8px)' },
              shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.span>
  );
}
