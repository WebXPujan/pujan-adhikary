import type { ReactNode } from 'react';

export function CaseStudySection({ label, title, children, wide = false }: { label: string; title: string; children: ReactNode; wide?: boolean }) {
  return (
    <section id={label.toLowerCase().replace(/ /g, '-')} data-case-section={label} className="grid scroll-mt-24 gap-6 border-t border-border py-16 md:py-24">
      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </div>
      <div className="min-w-0">
        <h2 className={`${wide ? '' : 'max-w-3xl'} font-playfair text-3xl font-light leading-[1.12] tracking-tight text-foreground md:text-5xl`}>{title}</h2>
        <div className={`mt-7 ${wide ? '' : 'max-w-3xl'} space-y-5 text-base leading-7 text-muted-foreground md:text-lg md:leading-8`}>{children}</div>
      </div>
    </section>
  );
}
