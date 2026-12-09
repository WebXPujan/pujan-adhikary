import type { ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function CaseStudyHeroText({ children }: { children: ReactNode }) {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotion();
  const y = useTransform(scrollY, [0, 500], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.9]);
  const visibility = useTransform(scrollY, value => value >= 500 ? 'hidden' : 'visible');

  return (
    <motion.div style={reducedMotion ? undefined : { y, opacity, scale, visibility, transformOrigin: 'left top' }}>
      {children}
    </motion.div>
  );
}
