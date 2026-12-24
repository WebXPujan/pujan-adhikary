"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TextRevealByWordProps {
  text: string;
  className?: string;
  textClassName?: string;
  renderWord?: (word: string) => ReactNode;
  renderDecoration?: (progress: MotionValue<number>) => ReactNode;
}

function Word({ word, progress, range, reducedMotion, renderWord }: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  reducedMotion: boolean | null;
  renderWord?: (word: string) => ReactNode;
}) {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative">
      <span aria-hidden="true" className="text-foreground/25">{word}</span>
      <motion.span
        className="absolute inset-0 text-foreground focus-within:!opacity-100"
        style={{ opacity: reducedMotion ? 1 : opacity }}
      >
        {renderWord ? renderWord(word) : word}
      </motion.span>
      <span className="sr-only"> </span>
    </span>
  );
}

export function TextRevealByWord({ text, className, textClassName, renderWord, renderDecoration }: TextRevealByWordProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });
  const words = text.trim().split(/\s+/);

  return (
    <div ref={targetRef} className={cn('relative min-h-[200vh] motion-reduce:min-h-0', className)}>
      <div className="sticky top-0 flex min-h-screen items-center py-16 motion-reduce:static motion-reduce:min-h-0">
        {renderDecoration?.(scrollYProgress)}
        <p className={cn("relative z-10 flex flex-wrap gap-x-[0.25em] gap-y-[0.05em] text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl", textClassName)}>
          {words.map((word, index) => (
            <Word
              key={index}
              word={word}
              progress={scrollYProgress}
              range={[index / words.length, (index + 1) / words.length]}
              reducedMotion={reducedMotion}
              renderWord={renderWord}
            />
          ))}
        </p>
      </div>
    </div>
  );
}
