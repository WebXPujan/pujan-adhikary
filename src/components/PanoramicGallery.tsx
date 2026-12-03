import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const shots = [
  { src: '/qeleo-case-study/image1.png', alt: 'Qeleo Prompt IDE workspace', label: 'Design shot · Prompt IDE', design: true },
  { src: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=1000&auto=format&fit=crop', alt: 'Books in a library', label: 'Stock photo · Placeholder' },
  { src: '/qeleo-case-study/image2.png', alt: 'Qeleo Chat conversation', label: 'Design shot · Qeleo Chat', design: true },
  { src: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1000&auto=format&fit=crop', alt: 'Person using a virtual reality headset', label: 'Stock photo · Placeholder' },
  { src: '/qeleo-case-study/image4.png', alt: 'Qeleo Developer Hub overview', label: 'Design shot · Developer Hub', design: true },
  { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', alt: 'Data displayed on a screen', label: 'Stock photo · Placeholder' },
  { src: '/qeleo-case-study/image8.png', alt: 'Qeleo Cloud model catalog', label: 'Design shot · Qeleo Cloud', design: true },
  { src: 'https://images.unsplash.com/photo-1607798748738-b15c40d33d57?q=80&w=1000&auto=format&fit=crop', alt: 'Computer workspace', label: 'Stock photo · Placeholder' },
];

function GalleryCard({ index, progress, spacing }: { index: number; progress: MotionValue<number>; spacing: number }) {
  const offset = useTransform(progress, (value) => {
    const wrapped = ((index - value + shots.length / 2) % shots.length + shots.length) % shots.length - shots.length / 2;
    return wrapped - 0.5;
  });
  const x = useTransform(offset, (value) => value * spacing);
  const rotateY = useTransform(offset, (value) => -value * 12);
  const scale = useTransform(offset, (value) => {
    const distance = Math.min(Math.abs(value), 2.5);
    return 0.9 + 0.04 * distance * distance;
  });
  const opacity = useTransform(offset, (value) => Math.abs(value) > 3 ? 0 : 1);
  const zIndex = useTransform(offset, (value) => 10 - Math.round(Math.abs(value)));
  const shot = shots[index];

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 h-0 w-0"
      style={{ x, rotateY, scale, opacity, zIndex, transformPerspective: 1200 }}
    >
      <figure className="relative aspect-[4/3] w-[42vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-foreground/20 bg-card shadow-lg sm:aspect-[4/3] sm:w-[23vw]">
        <img src={shot.src} alt="" draggable={false} loading="lazy" className={`h-full w-full ${shot.design ? 'object-contain p-3 sm:p-5' : 'object-cover'}`} />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-10 text-xs text-white sm:px-4 sm:text-sm">
          {shot.label}
        </figcaption>
      </figure>
    </motion.div>
  );
}

const PanoramicGallery = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; x: number; start: number; lastX: number; lastTime: number; velocity: number } | null>(null);
  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 140, damping: 22, mass: 0.8 });
  const reducedMotion = useReducedMotion();
  const progress = reducedMotion ? target : spring;
  const [spacing, setSpacing] = useState(300);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateSpacing = () => {
      const width = viewport.getBoundingClientRect().width;
      setSpacing(width * (width < 640 ? 0.46 : 0.25));
    };
    updateSpacing();
    const observer = new ResizeObserver(updateSpacing);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const moveTo = (position: number) => {
    target.set(position);
    setActiveIndex(((position % shots.length) + shots.length) % shots.length);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      start: target.get(),
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    const elapsed = event.timeStamp - current.lastTime;
    if (elapsed > 0) current.velocity = (event.clientX - current.lastX) / elapsed;
    current.lastX = event.clientX;
    current.lastTime = event.timeStamp;
    target.set(current.start + (event.clientX - current.x) / spacing);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    drag.current = null;
    const velocity = event.timeStamp - current.lastTime < 100 ? current.velocity : 0;
    const momentum = reducedMotion ? 0 : Math.max(-1, Math.min(1, velocity * 200 / spacing));
    moveTo(Math.round(target.get() + momentum));
  };

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden">
      <div role="region" aria-roledescription="carousel" aria-label="Design shots and photography">
        <div
          ref={viewportRef}
          className="relative h-[260px] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing sm:h-[340px] md:h-[420px] lg:h-[520px]"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <div aria-hidden="true">
            {shots.map((shot, index) => <GalleryCard key={shot.src} index={index} progress={progress} spacing={spacing} />)}
          </div>
        </div>

        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between gap-5 px-6">
          <div>
            <p className="text-sm text-muted-foreground">Drag to rotate · moves in the opposite direction</p>
            <p aria-live="polite" aria-atomic="true" className="mt-1 text-sm font-medium">
              {String(activeIndex + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')} · {shots[activeIndex].alt}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous image" onClick={() => moveTo(Math.round(target.get()) - 1)} className="rounded-full border border-foreground/30 p-3 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next image" onClick={() => moveTo(Math.round(target.get()) + 1)} className="rounded-full border border-foreground/30 p-3 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PanoramicGallery;
