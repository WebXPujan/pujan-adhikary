import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, animate, motion, useReducedMotion, type AnimationPlaybackControls } from 'framer-motion';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const shots = [
  { src: '/beyond-case/qeleo.webp', alt: 'Qeleo Prompt IDE workspace', label: 'Design shot · Prompt IDE', design: true, description: 'Bring prompt configuration and output into one workspace. The split-panel layout keeps inputs, variants, and results in view together, making it easier to compare changes without losing context.' },
  { src: '/beyond-case/cinqsnipe.gif', alt: 'Cinqsnipe logo and branding', label: 'Logo · Branding', description: 'Logo Branding project for Cinqsnipe.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/7en.mp4', alt: '7en walkthrough', label: 'Design shot · 7en', design: true, description: 'Keep different forms of AI interaction inside a familiar conversation. Text, generated images, and code share a workspace so users can move between them without switching products.' },
  { src: '/beyond-case/low-poly.gif', alt: 'Person using a virtual reality headset', label: 'Stock photo · Placeholder', description: 'A visual reference for immersive experiences and interfaces that extend beyond a flat screen. This stock photograph is a placeholder rather than a completed product concept.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/dg.mp4', alt: 'Qeleo Developer Hub overview', label: 'Design shot · Developer Hub', design: true, description: 'Give developers a clear starting point for understanding their workspace. Operational status, API activity, credentials, and resources are grouped into a modular overview that supports scanning and investigation.' },
  { src: '/beyond-case/me-asci.webm', alt: 'ascii art animation', label: 'Ascii Art · Animation', description: 'An animated representation of ASCII art, showcasing creative expression through text-based visuals.' },
  { src: '/qeleo-case-study/image8.png', alt: 'Qeleo Cloud model catalog', label: 'Design shot · Qeleo Cloud', design: true, description: 'Connect model discovery with the tools needed to use a model. The catalog brings model information, pricing, and contextual workspace links together, reducing the distance between exploration and experimentation.' },
  { src: '/beyond-case/xpertpool-logo.webp', alt: 'XpertsPool Logo', label: 'Logo', description: 'Xpertspool is a growing platform providing reliable and affordable tech Experts across the globe with more than 300+ Experts from Nepal, India, and Bangladesh.' },
  { src: '/beyond-case/gw-logo.webp', alt: 'Qeleo Shell and visual API Explorer', label: 'Design shot · API Explorer', design: true, description: 'Support different ways of exploring an API in the same workspace. A command-line Shell sits alongside a visual API Explorer, offering both direct commands and a more guided interaction.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/qeleo.mp4', alt: 'Qeleo UI', label: 'Design shot · AI Chat', design: true, description: 'Keep different forms of AI interaction inside a familiar conversation. Text, generated images, and code share a workspace so users can move between them without switching products.' },
  { src: '/beyond-case/ambigram.gif', alt: 'Pujan Ambigram calligraphy', label: 'Design shot · Calligraphy', description: 'Sometimes I do calligraphy as a creative outlet, exploring letterforms and artistic expression.' }
];

function GalleryMedia({ shot, preview, reducedMotion }: { shot: typeof shots[number]; preview: boolean; reducedMotion: boolean | null }) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const className = `h-full w-full ${shot.design ? 'object-contain' : 'object-cover'}`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || preview || reducedMotion) return;
    let inView = false;
    const updatePlayback = () => {
      if (inView && !document.hidden) {
        if (video.paused) {
          video.play().catch(error => {
            if (error.name !== 'AbortError') console.warn('Gallery video playback failed:', error);
          });
        }
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }, { rootMargin: '100px' });
    observer.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      video.pause();
    };
  }, [preview, reducedMotion, shot.src]);

  if (!/\.(?:mp4|webm)(?:[?#]|$)/i.test(shot.src)) {
    return <img src={shot.src} alt={preview ? shot.alt : ''} draggable={false} className={className} />;
  }

  return (
    <>
      <video
        ref={videoRef}
        src={shot.src}
        aria-label={preview ? shot.alt : undefined}
        aria-hidden={preview ? undefined : true}
        className={className}
        autoPlay={preview && !reducedMotion}
        muted
        loop
        playsInline
        controls={false}
        preload="metadata"
        onError={() => setFailed(true)}
      />
      {failed && <span role={preview ? 'status' : undefined} className="absolute inset-0 flex items-center justify-center bg-card p-4 text-center text-sm">Video unavailable</span>}
    </>
  );
}

type PreviewFrame = { left: number; top: number; width: number; height: number };

function getExpandedFrame(): PreviewFrame {
  const width = Math.min(1024, window.innerWidth - 48, window.innerHeight * 0.58 * 4 / 3);
  const height = width * 3 / 4;
  return {
    width,
    height,
    left: (window.innerWidth - width) / 2,
    top: Math.max(24, (window.innerHeight - height - 180) / 2),
  };
}

const PanoramicGallery = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const angles = useRef<number[]>([]);
  const spin = useRef(0);
  const velocity = useRef(0);
  const radius = useRef(420);
  const born = useRef(performance.now());
  const drag = useRef<{ pointerId: number; x: number; lastX: number; lastTime: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const keyboardFocus = useRef(false);
  const selectedRef = useRef<number | null>(null);
  const wakeRef = useRef<() => void>();
  const centering = useRef<AnimationPlaybackControls | null>(null);
  const pendingExpand = useRef<number>();
  const selectedButton = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [pageWidth, setPageWidth] = useState(() => document.documentElement.clientWidth);
  const [copies, setCopies] = useState(1);
  const wallShots = useMemo(() => Array.from({ length: copies }, () => shots).flat(), [copies]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewFrames, setPreviewFrames] = useState<{ from: PreviewFrame; to: PreviewFrame } | null>(null);
  const selectedShot = selectedIndex !== null ? shots[selectedIndex % shots.length] : null;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let width = 0;
    let height = 0;
    let frameId = 0;
    let last = 0;
    let visible = false;
    let widths: number[] = [];
    let heights: number[] = [];
    let total = 0;
    const render = (now: number) => {
      frameId = 0;
      if (!total) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const R = Math.max(width * 0.8, 420);
      if (!drag.current && selectedRef.current === null && !keyboardFocus.current && !reducedMotion) {
        const drift = 2.2 * Math.PI / 180 * Math.max(width * 0.5, 420) / R;
        spin.current += (drift + velocity.current) * dt;
        velocity.current *= Math.pow(0.04, dt);
      }

      radius.current = R;
      const gap = height * 0.05;
      let arc = 0;
      const unfold = reducedMotion ? 1 : Math.min(1, Math.max(0, (now - born.current - 1300) / 1500));
      widths.forEach((cardWidth, index) => {
        const card = cardRefs.current[index];
        const center = arc + cardWidth / 2;
        arc += cardWidth + gap;
        const angle = ((((center + spin.current * R) % total) + total) % total - total / 2) / R;
        angles.current[index] = angle;
        if (!card) return;
        const reach = Math.abs(angle) / 2.05;
        const fade = Math.max(0, Math.min(1, (2.05 - Math.abs(angle)) / 0.22));
        const appear = Math.max(0, Math.min(1, (unfold * 1.1 - reach) / 0.12));
        const opacity = fade * appear;
        const cardHeight = heights[index];
        card.style.opacity = opacity.toFixed(3);
        card.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
        card.style.transform = `translate3d(${(-cardWidth / 2).toFixed(1)}px, ${(-cardHeight / 2).toFixed(1)}px, 0) translateZ(${(-R * 0.35).toFixed(1)}px) rotateY(${angle.toFixed(4)}rad) translateZ(${(-R * (1 + 0.25 * (1 - appear))).toFixed(1)}px)`;
      });
      if (visible && !document.hidden && !reducedMotion) frameId = requestAnimationFrame(render);
    };

    const wake = () => {
      if (!frameId && visible && !document.hidden) {
        last = 0;
        frameId = requestAnimationFrame(render);
      }
    };
    wakeRef.current = wake;
    const measure = () => {
      setPageWidth(document.documentElement.clientWidth);
      const rect = viewport.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const gap = height * 0.05;
      const baseHeights = shots.map(() => height * 0.74);
      const baseWidths = baseHeights.map(cardHeight => cardHeight * 4 / 3);
      const cycleLength = baseWidths.reduce((sum, item) => sum + item + gap, 0);
      const requiredCopies = Math.max(1, Math.ceil((Math.max(width * 0.8, 420) * 4.1 + Math.max(...baseWidths)) / cycleLength));
      setCopies(current => selectedRef.current !== null ? Math.max(current, requiredCopies) : requiredCopies);
      heights = wallShots.map((_, index) => baseHeights[index % shots.length]);
      widths = wallShots.map((_, index) => baseWidths[index % shots.length]);
      total = widths.reduce((sum, item) => sum + item + gap, 0);
      widths.forEach((cardWidth, index) => {
        const card = cardRefs.current[index];
        if (card) {
          card.style.width = `${cardWidth}px`;
          card.style.height = `${heights[index]}px`;
        }
      });
      wake();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(document.documentElement);
    measure();
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });
    intersection.observe(viewport);
    const onVisibilityChange = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(frameId);
      wakeRef.current = undefined;
    };
  }, [reducedMotion, wallShots]);

  useEffect(() => () => {
    centering.current?.stop();
    if (pendingExpand.current !== undefined) cancelAnimationFrame(pendingExpand.current);
  }, []);

  useEffect(() => {
    if (!previewOpen) return;
    const updateFrame = () => setPreviewFrames(frames => frames ? { ...frames, to: getExpandedFrame() } : frames);
    window.addEventListener('resize', updateFrame);
    return () => window.removeEventListener('resize', updateFrame);
  }, [previewOpen]);

  const selectShot = (index: number, button: HTMLButtonElement) => {
    if (selectedRef.current !== null) return;
    centering.current?.stop();
    selectedButton.current = button;
    selectedRef.current = index;
    setSelectedIndex(index);
    velocity.current = 0;
    const target = spin.current - (angles.current[index] || 0);
    const expand = () => {
      const { left, top, width, height } = button.getBoundingClientRect();
      setPreviewFrames({ from: { left, top, width, height }, to: getExpandedFrame() });
      setPreviewOpen(true);
    };
    if (reducedMotion) {
      spin.current = target;
      wakeRef.current?.();
      pendingExpand.current = requestAnimationFrame(() => {
        pendingExpand.current = undefined;
        expand();
      });
      return;
    }
    centering.current = animate(spin.current, target, {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: value => { spin.current = value; wakeRef.current?.(); },
      onComplete: expand,
    });
  };

  const finishPreview = () => {
    setPreviewFrames(null);
    setSelectedIndex(null);
    selectedRef.current = null;
    wakeRef.current?.();
    requestAnimationFrame(() => selectedButton.current?.focus({ preventScroll: true }));
  };

  const closePreview = () => {
    centering.current?.stop();
    if (pendingExpand.current !== undefined) {
      cancelAnimationFrame(pendingExpand.current);
      pendingExpand.current = undefined;
    }
    setPreviewOpen(false);
    if (!previewOpen && !previewFrames) finishPreview();
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || selectedRef.current !== null) return;
    suppressClick.current = false;
    velocity.current = 0;
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      moved: false,
    };
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    if (!current.moved) {
      if (Math.abs(event.clientX - current.x) < 6) return;
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const elapsed = event.timeStamp - current.lastTime;
    const distance = event.clientX - current.lastX;
    if (elapsed > 0) {
      const nextVelocity = distance / radius.current / (elapsed / 1000);
      velocity.current += (nextVelocity - velocity.current) * (1 - Math.exp(-elapsed / 40));
    }
    spin.current += distance / radius.current;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;
    wakeRef.current?.();
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === 'lostpointercapture' && event.target !== event.currentTarget) return;
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    drag.current = null;
    suppressClick.current = current.moved;
    if (event.type !== 'pointerup' || event.timeStamp - current.lastTime >= 100 || reducedMotion) velocity.current = 0;
    wakeRef.current?.();
  };

  return (
    <div className="relative left-1/2 -translate-x-1/2 [overflow-x:clip] [overflow-y:visible]" style={{ width: pageWidth }}>
      <div role="region" aria-roledescription="carousel" aria-label="Design shots and photography">
        <div
          ref={viewportRef}
          className="relative h-[clamp(280px,80vw,360px)] cursor-grab touch-pan-y active:cursor-grabbing md:h-[clamp(180px,36vw,380px)]"
          style={{ perspective: 'max(520px, 62vw)' }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClickCapture={event => {
            if (suppressClick.current && event.detail !== 0) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}
          onKeyDown={event => {
            if (selectedIndex !== null) {
              if (event.key === 'Escape') closePreview();
              return;
            }
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            spin.current += event.key === 'ArrowRight' ? -0.3 : 0.3;
            wakeRef.current?.();
          }}
          onFocusCapture={event => { keyboardFocus.current = event.target.matches(':focus-visible'); }}
          onBlurCapture={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              keyboardFocus.current = false;
              wakeRef.current?.();
            }
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">
            {wallShots.map((shot, index) => (
              <button
                key={`${shot.src}-${index}`}
                ref={element => { cardRefs.current[index] = element; }}
                type="button"
                aria-label={`Show details: ${shot.alt}`}
                aria-haspopup="dialog"
                onClick={event => selectShot(index, event.currentTarget)}
                className="group absolute left-0 top-0 cursor-grab text-left [backface-visibility:hidden] [transform-style:preserve-3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:cursor-grabbing"
                style={{ opacity: 0 }}
              >
                <span
                  className="absolute inset-0 block overflow-hidden rounded-[10px] border border-border bg-card shadow-xl transition-transform [transition-duration:450ms] [transition-timing-function:cubic-bezier(.2,.7,.2,1)] group-hover:[transform:translateZ(60px)] group-focus-visible:[transform:translateZ(60px)] motion-reduce:transition-none"
                  style={{ visibility: selectedIndex === index && previewFrames ? 'hidden' : undefined }}
                >
                  <GalleryMedia shot={shot} preview={false} reducedMotion={reducedMotion} />
                </span>
              </button>
            ))}
          </div>
        </div>

        <Dialog open={previewOpen} onOpenChange={open => { if (!open) closePreview(); }}>
          <DialogPrimitive.Portal forceMount>
            <AnimatePresence onExitComplete={finishPreview}>
              {previewOpen && (
                <DialogPrimitive.Overlay key="backdrop" forceMount asChild>
                  <motion.div
                    className="fixed inset-0 z-50 bg-background"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.5 }}
                  />
                </DialogPrimitive.Overlay>
              )}
              {previewOpen && selectedShot && previewFrames && (
                <DialogPrimitive.Content
                  key="preview"
                  forceMount
                  asChild
                  onCloseAutoFocus={event => event.preventDefault()}
                >
                  <motion.div className="fixed inset-0 z-50 text-foreground outline-none" style={{ pointerEvents: 'none' }} onClick={closePreview}>
                    <motion.div
                      className="pointer-events-auto fixed overflow-hidden bg-card"
                      initial={reducedMotion ? previewFrames.to : previewFrames.from}
                      animate={previewFrames.to}
                      exit={previewFrames.from}
                      transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                      onClick={event => event.stopPropagation()}
                    >
                      <GalleryMedia shot={selectedShot} preview reducedMotion={reducedMotion} />
                    </motion.div>
                    <motion.div
                      className="pointer-events-auto fixed overflow-y-auto"
                      style={{
                        left: previewFrames.to.left,
                        top: previewFrames.to.top + previewFrames.to.height + 24,
                        width: previewFrames.to.width,
                        bottom: 24,
                      }}
                      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                    >
                      <DialogHeader className="gap-3 text-left">
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">{selectedShot.label}</p>
                        <DialogTitle className="font-playfair text-2xl font-light leading-tight sm:text-3xl">{selectedShot.alt}</DialogTitle>
                        <DialogDescription className="max-w-3xl text-base leading-7 text-foreground">{selectedShot.description}</DialogDescription>
                      </DialogHeader>
                    </motion.div>
                    <DialogPrimitive.Close className="pointer-events-auto fixed right-5 top-5 p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <X className="h-6 w-6" aria-hidden="true" />
                      <span className="sr-only">Close preview</span>
                    </DialogPrimitive.Close>
                  </motion.div>
                </DialogPrimitive.Content>
              )}
            </AnimatePresence>
          </DialogPrimitive.Portal>
        </Dialog>
      </div>
    </div>
  );
};

export default PanoramicGallery;
