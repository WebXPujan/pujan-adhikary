import { createRef, useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Figma } from 'lucide-react';
import { Link } from 'react-router-dom';
import PanoramicGallery from '@/components/PanoramicGallery';
import { projectMedia } from '@/lib/project-media';

type CaseStudy = {
  title: string;
  category: string;
  year: string;
  period: string;
  description: string;
  image: string;
  video: string;
  link?: string;
  tool?: string;
  stickyClass: string;
  stickyOffset: number;
  stackWidth: string;
};

const caseStudies: CaseStudy[] = [
  {
    title: '7en',
    category: 'Multi-agent AI',
    year: '2024',
    period: '2024 – 2026',
    description: 'Making AI agents easier to build, orchestrate, and trust.',
    link: '/project/7en',
    stickyClass: 'md:top-28',
    stickyOffset: 112,
    stackWidth: 'md:max-w-[calc(47.5rem-40px)]',
    ...projectMedia.seven,
  },
  {
    title: 'Qeleo AI ecosystem',
    category: 'AI product design',
    year: '2022',
    period: '2022 – 2024',
    description: 'Four connected products. One intuitive way to explore and work with AI.',
    link: '/project/qeleo',
    stickyClass: 'md:top-32',
    stickyOffset: 128,
    stackWidth: 'md:max-w-[calc(47.5rem-20px)]',
    ...projectMedia.qeleo,
  },
  {
    title: 'DG Learning',
    category: 'Learning platform',
    year: '2021',
    period: '2021',
    description: 'A clearer path from finding a course to earning a certificate.',
    link: '/project/dg-learning',
    stickyClass: 'md:top-36',
    stickyOffset: 144,
    stackWidth: 'md:max-w-[47.5rem]',
    ...projectMedia.dg,
    image: '/dg-case-study/wireframe.png',
  },
];

function ProjectVideoPreview({ study }: { study: CaseStudy }) {
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-border bg-black">
      <video
        src={study.video}
        poster={study.image}
        aria-label={`${study.title} product preview`}
        className="aspect-[4/3] w-full object-contain"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => {
          console.error(`Could not load ${study.title} project video: ${study.video}`);
          setFailed(true);
        }}
      />
      {failed && <p role="status" className="bg-background px-4 py-3 text-sm text-muted-foreground">Video unavailable. You can still explore the case study above.</p>}
    </div>
  );
}

function StackedCaseStudy({ study, index, animate, markerRef, nextMarkerRef }: {
  study: CaseStudy;
  index: number;
  animate: boolean;
  markerRef: RefObject<HTMLDivElement>;
  nextMarkerRef?: RefObject<HTMLDivElement>;
}) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [fitsViewport, setFitsViewport] = useState(false);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const update = () => setFitsViewport(stack.offsetHeight + study.stickyOffset + 24 <= window.innerHeight);
    const observer = new ResizeObserver(update);
    observer.observe(stack);
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [study.stickyOffset]);
  const { scrollYProgress } = useScroll({
    target: nextMarkerRef ?? markerRef,
    offset: [
      `start ${(caseStudies[index + 1]?.stickyOffset ?? study.stickyOffset) + 180}px`,
      `start ${caseStudies[index + 1]?.stickyOffset ?? study.stickyOffset}px`,
    ],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const pointerEvents = useTransform(scrollYProgress, value => value >= 1 ? 'none' : 'auto');
  const transitioning = animate && fitsViewport && Boolean(nextMarkerRef);

  return (
    <li className="contents">
    {/* A stationary marker keeps scroll progress stable while the card is sticky. */}
    <div ref={markerRef} aria-hidden="true" className="h-0" />
    <motion.div ref={stackRef} style={{
      position: fitsViewport ? undefined : 'relative',
      opacity: transitioning ? opacity : 1,
      pointerEvents: transitioning ? pointerEvents : 'auto',
    }} className={`relative mx-auto mb-10 grid w-full grid-cols-1 items-start gap-4 md:sticky md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6 ${study.stickyClass} ${study.stackWidth} [@media(max-height:700px)]:static focus-within:z-40 focus-within:!opacity-100 focus-within:!pointer-events-auto`}>
      <div className="hidden rounded-xl bg-stone-200 py-4 text-right dark:bg-black md:block">
        <span className="block font-playfair text-5xl leading-none tracking-tight">{study.year}</span>
      </div>
      <motion.article
        style={{ scale: transitioning ? scale : 1, transformOrigin: 'center top' }}
        className="w-full min-w-0 overflow-hidden rounded-2xl border-2 border-foreground/60 bg-background text-left shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-foreground/60 px-6 py-4 text-sm md:px-8">
          <span className="font-medium">{study.category}</span>
          <span className="font-playfair text-2xl md:hidden">{study.year}</span>
          <span className="hidden text-xs text-muted-foreground md:inline">0{index + 1} / Selected work</span>
        </div>
        <p className="px-6 pt-4 text-xs text-muted-foreground md:hidden">{study.period}</p>
        <div className="p-6 md:px-8">
            <h3 className="text-3xl font-light tracking-tight md:text-4xl lg:text-5xl">{study.title}</h3>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{study.description}</p>
            {study.tool && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium">
                <Figma aria-hidden="true" className="h-4 w-4" /> {study.tool}
              </div>
            )}
            <div className="mt-6">
              {study.link ? (
                <Link to={study.link} aria-label={`Read ${study.title} case study`} className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Read case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              ) : (
                <span className="text-sm text-muted-foreground">Project preview</span>
              )}
            </div>
          <ProjectVideoPreview study={study} />
        </div>
      </motion.article>
    </motion.div>
    </li>
  );
}

const SelectedWork = () => {
  const reducedMotion = useReducedMotion();
  const [canStack, setCanStack] = useState(false);
  const [markers] = useState(() => caseStudies.map(() => createRef<HTMLDivElement>()));

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (min-height: 701px)');
    const update = () => setCanStack(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <section id="selected-work" aria-labelledby="selected-work-heading" className="scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-screen-xl">
        <div className="mb-12 flex flex-col items-center gap-5 text-center md:mb-14">
          <div>
            <h2 id="selected-work-heading" className="text-3xl font-light tracking-tight md:text-5xl">
              Case studies, <span className="font-playfair italic">up close.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground">A few defining chapters, from learning platforms to agentic AI.</p>
          </div>
        </div>

        <div className="relative">
          <ol className="relative">
            {caseStudies.map((study, index) => (
              <StackedCaseStudy key={study.title} study={study} index={index} animate={canStack && !reducedMotion} markerRef={markers[index]} nextMarkerRef={markers[index + 1]} />
            ))}
          </ol>
        </div>

        <div className="mt-20 pt-10 md:mt-28">
          <div className="mb-8 flex flex-wrap items-end justify-center gap-4 text-center">
            <div>
              <h2 className="text-3xl font-light tracking-tight md:text-5xl">Beyond the <span className="font-playfair italic">case study.</span></h2>
            </div>
            
          </div>
          <PanoramicGallery />
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
