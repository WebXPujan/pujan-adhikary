import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls, type MotionValue } from 'framer-motion';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const shots = [
  { src: '/beyond-case/qeleo.webp', alt: 'Qeleo Prompt IDE workspace', label: 'Design shot · Prompt IDE', design: true, description: 'Bring prompt configuration and output into one workspace. The split-panel layout keeps inputs, variants, and results in view together, making it easier to compare changes without losing context.' },
  { src: '/beyond-case/cinqsnipe.gif', alt: 'Cinqsnipe logo and branding', label: 'Logo · Branding', description: 'Logo Branding project for Cinqsnipe.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/7en.mp4', alt: '7en walkthrough', label: 'Design shot · 7en', design: true, description: 'Keep different forms of AI interaction inside a familiar conversation. Text, generated images, and code share a workspace so users can move between them without switching products.' },
  { src: '/beyond-case/low-poly.gif', alt: 'Person using a virtual reality headset', label: 'Stock photo · Placeholder', description: 'A visual reference for immersive experiences and interfaces that extend beyond a flat screen. This stock photograph is a placeholder rather than a completed product concept.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/dg.mp4', alt: 'Qeleo Developer Hub overview', label: 'Design shot · Developer Hub', design: true, description: 'Give developers a clear starting point for understanding their workspace. Operational status, API activity, credentials, and resources are grouped into a modular overview that supports scanning and investigation.' },
  { src: '/beyond-case/sunbi-tattoo.webp', alt: 'Data displayed on a screen', label: 'Stock photo · Placeholder', description: 'A visual reference for turning dense data into a readable hierarchy. This stock image illustrates the theme of analytics; it is not a screenshot of an original dashboard design.' },
  { src: '/qeleo-case-study/image8.png', alt: 'Qeleo Cloud model catalog', label: 'Design shot · Qeleo Cloud', design: true, description: 'Connect model discovery with the tools needed to use a model. The catalog brings model information, pricing, and contextual workspace links together, reducing the distance between exploration and experimentation.' },
  { src: '/beyond-case/xpertpool-logo.webp', alt: 'XpertsPool Logo', label: 'Logo', description: 'Xpertspool is a growing platform providing reliable and affordable tech Experts across the globe with more than 300+ Experts from Nepal, India, and Bangladesh.' },
  { src: '/beyond-case/gw-logo.webp', alt: 'Qeleo Shell and visual API Explorer', label: 'Design shot · API Explorer', design: true, description: 'Support different ways of exploring an API in the same workspace. A command-line Shell sits alongside a visual API Explorer, offering both direct commands and a more guided interaction.' },
  { src: 'https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/qeleo.mp4', alt: 'Qeleo UI', label: 'Design shot · AI Chat', design: true, description: 'Keep different forms of AI interaction inside a familiar conversation. Text, generated images, and code share a workspace so users can move between them without switching products.' },
  { src: '/beyond-case/ambigram.gif', alt: 'Pujan Ambigram calligraphy', label: 'Design shot · Calligraphy', description: 'Sometimes I do calligraphy as a creative outlet, exploring letterforms and artistic expression.' }
];

const panoramicShots = [...shots, ...shots];

function GalleryMedia({ shot, preview, reducedMotion }: { shot: typeof shots[number]; preview: boolean; reducedMotion: boolean | null }) {
  const [failed, setFailed] = useState(false);
  const className = `h-full w-full ${shot.design ? 'object-contain' : 'object-cover'}`;

  if (!/\.(?:mp4|webm)(?:[?#]|$)/i.test(shot.src)) {
    return <img src={shot.src} alt={preview ? shot.alt : ''} draggable={false} loading={preview ? undefined : 'lazy'} className={className} />;
  }

  return (
    <>
      <video
        src={shot.src}
        aria-label={preview ? shot.alt : undefined}
        aria-hidden={preview ? undefined : true}
        className={className}
        autoPlay={!reducedMotion}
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

function GalleryCard({ index, progress, cardWidth, hidden, onSelect }: { index: number; progress: MotionValue<number>; cardWidth: number; hidden: boolean; onSelect: (button: HTMLButtonElement) => void }) {
  const reducedMotion = useReducedMotion();
  const step = 2 * Math.PI / panoramicShots.length;
  const radius = cardWidth / (2 * Math.tan(step / 2));
  const angle = useTransform(progress, value => (index - value) * step);
  const x = useTransform(angle, value => Math.sin(value) * radius);
  const z = useTransform(angle, value => (1 - Math.cos(value)) * radius);
  const rotateY = useTransform(angle, value => -value * 180 / Math.PI);
  const opacity = useTransform(angle, value => {
    const facing = Math.cos(value);
    return Math.max(0, Math.min(1, (facing - 0.5) / 0.1));
  });
  const visibility = useTransform(angle, value => Math.cos(value) > 0.5 ? 'visible' : 'hidden');
  const shot = panoramicShots[index];

  return (
    <motion.button
      type="button"
      aria-label={`Show details: ${shot.alt}`}
      onClick={event => onSelect(event.currentTarget)}
      aria-haspopup="dialog"
      className="absolute left-1/2 top-1/2 aspect-[4/3] cursor-grab text-left [backface-visibility:hidden] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:cursor-grabbing"
      style={{ x, z, rotateY, opacity, visibility: hidden ? 'hidden' : visibility, width: cardWidth, marginLeft: -cardWidth / 2, marginTop: -cardWidth * 3 / 8 }}
    >
      <span className="relative block h-full w-full overflow-hidden bg-card border border-border">
        <GalleryMedia shot={shot} preview={false} reducedMotion={reducedMotion} />
      </span>
    </motion.button>
  );
}

const PanoramicGallery = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; x: number; start: number; lastX: number; lastTime: number; velocity: number; moved: boolean } | null>(null);
  const speed = useRef(0.12);
  const direction = useRef(1);
  const suppressClick = useRef(false);
  const centering = useRef<AnimationPlaybackControls | null>(null);
  const selectedButton = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  const [cardWidth, setCardWidth] = useState(160);
  const [pageWidth, setPageWidth] = useState(() => document.documentElement.clientWidth);
  const radius = cardWidth / (2 * Math.tan(Math.PI / panoramicShots.length));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewFrames, setPreviewFrames] = useState<{ from: PreviewFrame; to: PreviewFrame } | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const selectedShot = selectedIndex !== null ? panoramicShots[selectedIndex] : null;

  useAnimationFrame((_, delta) => {
    if (reducedMotion || drag.current || !isPlaying || selectedIndex !== null) return;
    const seconds = Math.min(delta, 64) / 1000;
    const cruise = direction.current * 0.12;
    const decay = Math.exp(-seconds / 1.2);
    const distance = cruise * seconds + (speed.current - cruise) * 1.2 * (1 - decay);
    speed.current = cruise + (speed.current - cruise) * decay;
    progress.set(progress.get() + distance);
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateSpacing = () => {
      setPageWidth(document.documentElement.clientWidth);
      const width = viewport.getBoundingClientRect().width;
      const step = 2 * Math.PI / panoramicShots.length;
      // Bisect the projected outer panels at the viewport edges.
      const radius = window.innerWidth < 768
        ? width / (Math.tan(0.5 * step) + Math.tan(step))
        : width / (Math.tan(1.5 * step) + Math.tan(2.5 * step));
      setCardWidth(2 * radius * Math.tan(step / 2));
    };
    updateSpacing();
    const observer = new ResizeObserver(updateSpacing);
    observer.observe(viewport);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => centering.current?.stop(), []);

  useEffect(() => {
    if (!previewOpen) return;
    const updateFrame = () => setPreviewFrames(frames => frames ? { ...frames, to: getExpandedFrame() } : frames);
    window.addEventListener('resize', updateFrame);
    return () => window.removeEventListener('resize', updateFrame);
  }, [previewOpen]);

  const selectShot = (index: number, button: HTMLButtonElement) => {
    if (selectedIndex !== null) return;
    centering.current?.stop();
    selectedButton.current = button;
    setSelectedIndex(index);
    speed.current = direction.current * 0.12;
    const position = progress.get();
    const target = index + Math.round((position - index) / panoramicShots.length) * panoramicShots.length;
    const expand = () => {
      const { left, top, width, height } = button.getBoundingClientRect();
      setPreviewFrames({ from: { left, top, width, height }, to: getExpandedFrame() });
      setPreviewOpen(true);
    };
    if (reducedMotion) {
      progress.set(target);
      expand();
      return;
    }
    centering.current = animate(progress, target, {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      onComplete: expand,
    });
  };

  const finishPreview = () => {
    setPreviewFrames(null);
    setSelectedIndex(null);
    requestAnimationFrame(() => selectedButton.current?.focus({ preventScroll: true }));
  };

  const closePreview = () => {
    centering.current?.stop();
    setPreviewOpen(false);
    if (!previewOpen && !previewFrames) finishPreview();
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || selectedIndex !== null) return;
    suppressClick.current = false;
    const position = progress.get();
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      start: position,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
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
    if (elapsed > 0) {
      const velocity = (event.clientX - current.lastX) / elapsed;
      current.velocity += (velocity - current.velocity) * (1 - Math.exp(-elapsed / 40));
    }
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;
    const dragDirection = window.innerWidth < 768 ? -1 : 1;
    progress.set(current.start + dragDirection * (event.clientX - current.x) / cardWidth);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.type === 'lostpointercapture' && event.target !== event.currentTarget) return;
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    drag.current = null;
    suppressClick.current = current.moved;
    if (!current.moved) return;
    const velocity = event.timeStamp - current.lastTime < 100 ? current.velocity : 0;
    const dragDirection = window.innerWidth < 768 ? -1 : 1;
    const releaseVelocity = event.type === 'pointerup' && !reducedMotion ? dragDirection * velocity * 1000 / cardWidth : 0;
    speed.current = releaseVelocity;
    if (Math.abs(releaseVelocity) > 0.01) direction.current = Math.sign(releaseVelocity);
  };

  return (
    <div className="relative left-1/2 -translate-x-1/2 [overflow-x:clip] [overflow-y:visible]" style={{ width: pageWidth }}>
      <div role="region" aria-roledescription="carousel" aria-label="Design shots and photography">
        <div
          ref={viewportRef}
          className="relative cursor-grab touch-pan-y active:cursor-grabbing"
          style={{ perspective: radius, height: cardWidth * 0.8 + 64 }}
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
            const step = event.key === 'ArrowRight' ? 1 : -1;
            if (reducedMotion || !isPlaying) {
              progress.set(progress.get() + step);
            } else {
              direction.current = step;
              speed.current = step * 1.5;
            }
          }}
        >
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {panoramicShots.map((shot, index) => <GalleryCard key={`${shot.src}-${index}`} index={index} progress={progress} cardWidth={cardWidth} hidden={selectedIndex === index && previewFrames !== null} onSelect={button => selectShot(index, button)} />)}
          </div>
        </div>

        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-5 px-6">          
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
