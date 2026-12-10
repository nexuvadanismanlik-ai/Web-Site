'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useReducedMotionSafe } from './motion';

/**
 * A statement whose words take their full colour as the reader scrolls past.
 *
 * Opacity only — it runs on the compositor and costs no layout. The text is in
 * the HTML in full whatever happens: with JavaScript off, or with reduced
 * motion on, every word is simply drawn at full strength.
 *
 * Used once on the home page, on the one sentence that says what the company
 * is. A page that fades in six paragraphs word by word has made a habit of it.
 */
function Word({
  word,
  progress,
  range,
  reduced,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduced: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={reduced ? {} : { opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 50%'] });
  const words = text.split(' ').filter(Boolean);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, (i + 2.5) / words.length);
        return (
          <span key={`${word}-${i}`} aria-hidden>
            <Word word={word} progress={scrollYProgress} range={[start, end]} reduced={reduced} />
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
