"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import ExperimentMarqueeCanvas from '@/components/ExperimentMarqueeCanvas';
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { useIsMobile } from '@/hooks/use-mobile';

type Experiment = {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  link: string;
  category: string;
};

const experiments: Experiment[] = [
  {
    id: 'qeleo-1',
    label: 'GLT PRFL',
    title: 'Qeleo AI ecosystem',
    description: 'Four connected AI products designed for experimentation, conversation, model discovery, and developer integration.',
    image: '/mind/travel.gif',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-2',
    label: 'CHT WKSP',
    title: 'Qeleo Chat',
    description: 'Keep different forms of AI interaction inside a familiar conversation workspace.',
    image: '/mind/sketch.gif',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-3',
    label: 'DEV HUB',
    title: 'Developer Hub',
    description: 'Give developers a clear starting point for understanding their workspace and operations.',
    image: '/mind/car.gif',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-4',
    label: 'API EXPL',
    title: 'API Explorer',
    description: 'Support different ways of exploring an API in the same workspace.',
    video: '/mind/volleyball.mp4',
    image: "",
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'dg-1',
    label: 'IA STRCT',
    title: 'Information Architecture',
    description: 'Organize learning around the student\'s goal with a structured five-branch system.',
    video: '/mind/logo-sketch.mp4',
    image: '',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-2',
    label: 'USR JRNY',
    title: 'User Journey',
    description: 'Map the complete student learning path from discovery to completion.',
    video: '/mind/futsal.mp4',
    image: '',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-3',
    label: 'PRS PING',
    title: 'Persona Research',
    description: 'Understanding the diverse learner types and their unique needs.',
    image: '/mind/food.gif',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: '7en-1',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    video: '/mind/gym.mp4',
    image: '',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
  {
    id: '7en-2',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    video: '/mind/peace.mp4',
    image: '',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
  {
    id: '7en-3',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    video: '/mind/make-over.mp4',
    image: '',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
  {
    id: '7en-4',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    image: '/mind/quotes.gif',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
   {
    id: '7en-5',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    video: '/mind/logo.mp4',
    image: '',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
];

function MarqueeItem({ experiment, duplicate, paused, onSelect }: { experiment: Experiment; duplicate: boolean; paused: boolean; onSelect: (experiment: Experiment) => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [error, setError] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayback = () => {
      if (!inView || paused || reducedMotion || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        console.error('Could not play experiment marquee video:', reason);
        setError(true);
      });
    };
    updatePlayback();
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      video.pause();
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [inView, paused, reducedMotion]);

  return (
    <button
      ref={ref}
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      aria-label={`Open ${experiment.title} preview`}
      className="experiment-marquee__card"
      onClick={() => onSelect(experiment)}
    >
      {experiment.video ? (
        <video ref={videoRef} src={experiment.video} muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setError(true)} />
      ) : (
        <img src={experiment.image} alt="" draggable={false} onError={() => setError(true)} />
      )}
      {error && <span className="experiment-marquee__error">Media unavailable</span>}
    </button>
  );
}

function DesktopExperimentMarquee({ paused, onSelect }: { paused: boolean; onSelect: (experiment: Experiment) => void }) {
  const [unavailable, setUnavailable] = useState(false);
  const showFallback = useCallback(() => setUnavailable(true), []);
  const rows = [experiments.slice(0, 4), experiments.slice(4, 8), experiments.slice(8, 12)];

  return (
    <section className={`experiment-marquee${paused ? ' experiment-marquee--paused' : ''}`} aria-label="Experiments">
      {unavailable ? <div className="experiment-marquee__rows">
        {rows.map((row, rowIndex) => (
          <div className="experiment-marquee__row" key={rowIndex}>
            <div className="experiment-marquee__track">
              {[false, true].map(duplicate => (
                <div className="experiment-marquee__group" aria-hidden={duplicate || undefined} key={String(duplicate)}>
                  {row.map(experiment => (
                    <MarqueeItem
                      key={experiment.id}
                      experiment={experiment}
                      duplicate={duplicate}
                      paused={paused}
                      onSelect={onSelect}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div> : (
        <ExperimentMarqueeCanvas items={experiments} paused={paused} onSelect={onSelect} onUnavailable={showFallback} />
      )}
      <div className="experiment-marquee__heading">
        <h1 className="font-playfair text-4xl font-light tracking-tight lg:text-5xl">Welcome to my mindverse.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Select an experiment to explore.</p>
      </div>
    </section>
  );
}

function FeedMedia({ experiment, active }: { experiment: Experiment; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const updatePlayback = () => {
      if (!active || document.hidden) {
        video.pause();
        return;
      }
      video.play().catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        console.error('Could not play experiment video:', reason);
        setError(true);
      });
    };
    updatePlayback();
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      video.pause();
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [active]);

  return (
    <>
      {experiment.video ? (
        <video
          ref={videoRef}
          src={experiment.video}
          poster={experiment.image || undefined}
          aria-label={experiment.title}
          className="h-full w-full object-contain"
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setError(true)}
        />
      ) : (
        <img
          src={experiment.image}
          alt={experiment.title}
          className="h-full w-full object-contain"
          onError={() => setError(true)}
        />
      )}
      {error && (
        <p role="status" className="absolute inset-x-6 top-1/2 text-center text-sm text-white">
          This media could not be played or loaded. Swipe to the next experiment.
        </p>
      )}
    </>
  );
}

function MobileExperimentFeed({ onNavigationVisibilityChange }: { onNavigationVisibilityChange: (visible: boolean) => void }) {
  const feedRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(experiments.length);
  const [active, setActive] = useState(experiments.length);

  useLayoutEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    let settleTimer: ReturnType<typeof setTimeout>;
    let lastScrollTop = feed.scrollTop;
    const resize = () => {
      lastScrollTop = activeRef.current * feed.clientHeight;
      feed.scrollTop = lastScrollTop;
    };
    const onScroll = () => {
      if (feed.scrollTop < lastScrollTop) onNavigationVisibilityChange(true);
      else if (feed.scrollTop > lastScrollTop) onNavigationVisibilityChange(false);
      lastScrollTop = feed.scrollTop;
      const index = Math.round(feed.scrollTop / feed.clientHeight);
      activeRef.current = index;
      setActive(index);
      clearTimeout(settleTimer);
      // Recenter identical copies only after scrolling settles, keeping the DOM bounded.
      settleTimer = setTimeout(() => {
        const centered = experiments.length + index % experiments.length;
        if (centered !== index) {
          activeRef.current = centered;
          setActive(centered);
          lastScrollTop = centered * feed.clientHeight;
          feed.scrollTop = lastScrollTop;
        }
      }, 160);
    };
    resize();
    feed.addEventListener('scroll', onScroll, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(feed);
    return () => {
      clearTimeout(settleTimer);
      observer.disconnect();
      feed.removeEventListener('scroll', onScroll);
    };
  }, [onNavigationVisibilityChange]);

  return (
    <div className="relative bg-black text-white">
      <div
        ref={feedRef}
        role="region"
        aria-label="Experiments feed"
        tabIndex={0}
        className="h-[100dvh] overflow-y-auto overscroll-y-contain snap-y snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        onKeyDown={(event) => {
          if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key)) return;
          event.preventDefault();
          const direction = ['ArrowDown', 'PageDown'].includes(event.key) ? 1 : -1;
          const feed = event.currentTarget;
          feed.scrollTo({
            top: (activeRef.current + direction) * feed.clientHeight,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}
      >
        {Array.from({ length: experiments.length * 3 }, (_, index) => {
          const experiment = experiments[index % experiments.length];
          return (
            <article
              key={`${index}-${experiment.id}`}
              aria-label={experiment.title}
              aria-hidden={index !== active}
              className="relative h-full w-full snap-start snap-always overflow-hidden"
            >
              {Math.abs(index - active) <= 1 && (
                <FeedMedia experiment={experiment} active={index === active} />
              )}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/30" />
              <div className="absolute inset-x-0 bottom-0 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8">
                <p className="mb-3 text-[10px] uppercase tracking-widest text-white/70">My mindverse</p>
                <h2 className="font-playfair text-l leading-tight">{experiment.title}</h2>
                <p className="mt-3 max-w-lg text-sm leading-2 text-white/90">{experiment.description}</p>
                <p className="mt-6 text-xs text-white/60">Swipe up to explore more</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function CardDeck() {
  const isMobile = useIsMobile() || (typeof window !== 'undefined' && window.innerWidth < 768);
  const [mobileNavVisible, setMobileNavVisible] = useState(false);
  const [selectedExperiment, setSelectedExperiment] = useState<Experiment | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const closePreview = () => {
    setPreviewOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo mobileVisible={mobileNavVisible} />

      <main className="relative">
        {isMobile ? <MobileExperimentFeed onNavigationVisibilityChange={setMobileNavVisible} /> : (
          <DesktopExperimentMarquee
            paused={previewOpen}
            onSelect={(experiment) => {
              setSelectedExperiment(experiment);
              setPreviewOpen(true);
            }}
          />
        )}
      </main>

      {/* Modal Preview */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogPrimitive.Portal forceMount>
          {previewOpen && selectedExperiment && (
            <>
              <DialogPrimitive.Overlay forceMount asChild>
                <motion.div
                  className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </DialogPrimitive.Overlay>

              <DialogPrimitive.Content forceMount asChild>
                <motion.div
                  className="fixed inset-0 z-50 flex items-center justify-center p-6 outline-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={closePreview}
                >
                  <motion.div
                    className="relative flex w-[min(22rem,42dvh)] max-w-full max-h-[90dvh] flex-col bg-card rounded-xl border border-border overflow-hidden"
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="aspect-[9/16] w-full shrink-0 overflow-hidden bg-secondary/50">
                      {selectedExperiment.video ? (
                        <video
                          src={selectedExperiment.video}
                          poster={selectedExperiment.image || undefined}
                          aria-label={selectedExperiment.title}
                          className="w-full h-full object-contain"
                          autoPlay
                          muted
                          loop
                          playsInline
                        />
                      ) : (
                        <img
                          src={selectedExperiment.image}
                          alt={selectedExperiment.title}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>

                    <div className="min-h-0 overflow-y-auto p-4">
                      <DialogHeader className="gap-2 text-left">
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                          {selectedExperiment.label}
                        </p>
                        <DialogTitle className="font-playfair text-xl font-light leading-tight">
                          {selectedExperiment.title}
                        </DialogTitle>
                        <DialogDescription className="text-sm leading-5 text-foreground">
                          {selectedExperiment.description}
                        </DialogDescription>
                        <p className="text-xs text-muted-foreground">
                          {selectedExperiment.category}
                        </p>
                      </DialogHeader>
                    </div>

                    <DialogPrimitive.Close
                      onClick={closePreview}
                      className="absolute right-3 top-3 p-2 hover:bg-secondary rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                      <span className="sr-only">Close preview</span>
                    </DialogPrimitive.Close>
                  </motion.div>
                </motion.div>
              </DialogPrimitive.Content>
            </>
          )}
        </DialogPrimitive.Portal>
      </Dialog>

      {!isMobile && <Footer />}
    </div>
  );
}

export default CardDeck;
