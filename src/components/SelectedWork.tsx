import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Figma } from 'lucide-react';
import { Link } from 'react-router-dom';
import PanoramicGallery from '@/components/PanoramicGallery';

type CaseStudy = {
  title: string;
  category: string;
  period: string;
  description: string;
  image?: string;
  imageAlt?: string;
  link?: string;
  tool?: string;
  stickyClass: string;
  stickyOffset: number;
  stackWidth: string;
  imageFolder?: string;
  imageCount?: number;
};

const caseStudies: CaseStudy[] = [
  {
    title: 'Qeleo AI ecosystem',
    category: 'AI product design',
    period: '2022 – 2024',
    description: 'Four connected AI products designed to make experimentation, conversation, and model discovery feel more intuitive.',
    link: '/project/qeleo',
    stickyClass: 'md:top-28',
    stickyOffset: 112,
    stackWidth: 'md:w-[calc(100%-40px)]',
    imageFolder: '/qeleo-case-study',
    imageCount: 3,
  },
  {
    title: '7en',
    category: 'Multi-agent AI',
    period: 'Case study',
    description: 'Making multi-agent orchestration, AI behaviour, and visual automation easier to understand and control.',
    link: '/project/7en',
    stickyClass: 'md:top-32',
    stickyOffset: 128,
    stackWidth: 'md:w-[calc(100%-20px)]',
  },
  {
    title: 'DG Learning',
    category: 'Learning platform',
    period: '2021',
    description: 'Redesigning the learning journey—from course discovery and mobile checkout to learner progress and verifiable certificates.',
    link: '/project/dg-learning',
    stickyClass: 'md:top-36',
    stickyOffset: 144,
    stackWidth: 'md:w-full',
    imageFolder: '/dg-case-study',
    imageCount: 3,
  },
];

function PlaceholderArtwork({ title }: { title: string }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-[#f1f1f1] p-6 text-sm text-[#737373] sm:aspect-video">
      {title} · Image placeholder
    </div>
  );
}

function ImageDeckStack({ imageFolder, imageCount, cardHovered }: { imageFolder?: string; imageCount?: number; cardHovered?: boolean }) {
  const [shouldPulse, setShouldPulse] = useState(false);

  useEffect(() => {
    if (cardHovered) {
      setShouldPulse(true);
      const timer = setTimeout(() => setShouldPulse(false), 600);
      return () => clearTimeout(timer);
    }
  }, [cardHovered]);
  
  if (!imageFolder || !imageCount) {
    return <PlaceholderArtwork title="Project" />;
  }

  // Map specific images for each project
  const getImagePaths = () => {
    if (imageFolder === '/qeleo-case-study') {
      return [
        `${imageFolder}/image3.png`,
        `${imageFolder}/image4.png`,
        `${imageFolder}/image5.png`,
      ];
    }
    if (imageFolder === '/dg-case-study') {
      return [
        `${imageFolder}/wireframe.png`,
        `${imageFolder}/persona.png`,
        `${imageFolder}/information-architecture.png`,
      ];
    }
    return [];
  };

  const imagePaths = getImagePaths();

  return (
    <motion.div 
      className="relative h-96 w-full overflow-hidden"
      animate={shouldPulse ? { scale: 1.03 } : { scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div
        className="relative h-full w-full"
        style={{ perspective: '1200px', position:'absolute', bottom: '-92px', right: '-85px' }}
      >
        {imagePaths.map((src, index) => (
          <motion.div
            key={src}
            className="absolute rounded-xl overflow-hidden border border-border shadow-lg"
            style={{
              width: '90%',
              height: '85%',
              bottom: index * 20,
              right: index * 24,
            }}
            animate={{
              rotate: index === 0 ? -12 : index === 1 ? 0 : 12,
              y: index * 12,
              x: index * -10,
              zIndex: imagePaths.length - index,
            }}
            transition={{
              duration: 0.4,
              ease: 'easeOut',
            }}
          >
            <img
              src={src}
              alt={`Project image ${index + 1}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function StackedCaseStudy({ study, index, animate }: { study: CaseStudy; index: number; animate: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${study.stickyOffset}px`, `start ${study.stickyOffset - 250}px`],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);

  return (
    <>
    {/* A stationary marker keeps scroll progress stable while the card is sticky. */}
    <li ref={ref} aria-hidden="true" className="h-0" />
    <li className={`relative mx-auto mb-6 last:mb-0 md:sticky ${study.stickyClass} ${study.stackWidth} [@media(max-height:700px)]:static [@media(max-height:700px)]:w-full focus-within:z-40`}>
      <motion.article
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={() => setIsCardHovered(false)}
        style={animate && index < caseStudies.length - 1 ? { scale, transformOrigin: 'center top' } : undefined}
        className="overflow-hidden rounded-2xl border-2 border-foreground/60 bg-background shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
      >
        <div className="flex items-center justify-between gap-4 border-b-2 border-foreground/60 px-6 py-4 text-sm md:px-8">
          <span className="font-medium">{study.category}</span>
          <span className="text-muted-foreground">{study.period} <span aria-hidden="true" className="ml-3 font-playfair text-lg italic text-primary">0{index + 1}</span></span>
        </div>
        <div className="grid md:grid-cols-2 md:overflow-hidden">
          <div className="items-start p-6 md:p-8 flex flex-col">
            <h3 className="text-3xl font-light tracking-tight md:text-4xl lg:text-5xl">{study.title}</h3>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">{study.description}</p>
            {study.tool && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium">
                <Figma aria-hidden="true" className="h-4 w-4" /> {study.tool}
              </div>
            )}
            <div className="mt-6">
              {study.link ? (
                <Link to={study.link} className="inline-flex items-center gap-2 text-sm font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary">
                  Read case study <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              ) : (
                <span className="text-sm text-muted-foreground">Project preview</span>
              )}
            </div>
          </div>
          <ImageDeckStack imageFolder={study.imageFolder} imageCount={study.imageCount} cardHovered={isCardHovered} />
        </div>
      </motion.article>
    </li>
    </>
  );
}

const SelectedWork = () => {
  const reducedMotion = useReducedMotion();
  const [canStack, setCanStack] = useState(false);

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
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-5 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium tracking-wide text-secondary-foreground">
              Selected work
            </span>
            <h2 id="selected-work-heading" className="text-3xl font-light tracking-tight md:text-5xl">
              Case studies, <span className="font-playfair italic">up close.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            A closer look at products designed for people navigating complex technology.
          </p>
        </div>

        <ol>
          {caseStudies.map((study, index) => (
            <StackedCaseStudy key={study.title} study={study} index={index} animate={canStack && !reducedMotion} />
          ))}
        </ol>

        <div className="mt-20 pt-10 md:mt-28">
          <div className="mb-8 flex flex-wrap items-end justify-center gap-4">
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
