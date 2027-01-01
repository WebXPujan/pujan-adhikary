import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Memory } from "./receipt-printer";
import { Dialog, DialogContent, DialogTitle } from "./dialog";

type HungPhoto = { id: number; memory: Memory };
const slideVariants = {
  enter: (direction: number) => ({ x: direction * 120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: -direction * 120, opacity: 0 }),
};

export function MemoryClothesline({ photos, renderPhoto, onDownload, inactive }: {
  photos: HungPhoto[];
  renderPhoto: (memory: Memory) => ReactNode;
  onDownload: (memory: Memory) => Promise<void>;
  inactive: boolean;
}) {
  const container = useRef<HTMLDivElement>(null);
  const lastDragX = useRef(0);
  const pan = useRef<{ pointer: number; x: number; scroll: number } | null>(null);
  const [viewportWidth, setViewportWidth] = useState(800);
  const [selected, setSelected] = useState<HungPhoto | null>(null);
  const [direction, setDirection] = useState(0);
  const selectedIndex = photos.findIndex(photo => photo.id === selected?.id);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const downloadingRef = useRef(false);
  const opener = useRef<HTMLElement | null>(null);
  const newestId = photos[0]?.id;
  const reducedMotion = useReducedMotion();
  const tugX = useMotionValue(0);
  const tugY = useMotionValue(0);
  const x = useSpring(tugX, { stiffness: 140, damping: 12 });
  const y = useSpring(tugY, { stiffness: 140, damping: 12 });
  const width = Math.max(viewportWidth, photos.length * 160 + 80);
  const bulbCount = Math.max(12, Math.floor(width / 70));
  const canPan = width > viewportWidth;
  const cord = useTransform([x, y], ([dx, dy]: number[]) =>
    `M20 40 Q${width / 2 + dx * 0.3} ${110 + dy * 0.4} ${width - 20} 40`);

  useEffect(() => {
    if (container.current) container.current.scrollLeft = 0;
  }, [newestId]);
  useEffect(() => {
    if (selected && selectedIndex < 0) setSelected(null);
  }, [selected, selectedIndex]);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setViewportWidth(element.clientWidth));
    observer.observe(element);
    setViewportWidth(element.clientWidth);
    return () => observer.disconnect();
  }, []);

  const tug = (dx: number, dy: number) => {
    if (canPan && Math.abs(dx) > Math.abs(dy)) {
      if (container.current) container.current.scrollLeft -= dx - lastDragX.current;
      lastDragX.current = dx;
      return;
    }
    lastDragX.current = dx;
    if (reducedMotion) return;
    tugX.set(Math.max(-120, Math.min(120, dx)));
    tugY.set(Math.max(-100, Math.min(160, dy)));
  };
  const release = () => { lastDragX.current = 0; tugX.set(0); tugY.set(0); };
  const navigatePhoto = (step: number) => {
    if (!selected || photos.length <= 1 || downloadingRef.current) return;
    setDirection(step);
    setDownloadError("");
    setSelected(current => {
      const index = photos.findIndex(photo => photo.id === current?.id);
      return index < 0 ? current : photos[(index + step + photos.length) % photos.length];
    });
  };
  const download = async () => {
    if (!selected || downloadingRef.current) return;
    downloadingRef.current = true;
    setDownloading(true);
    setDownloadError("");
    try {
      await onDownload(selected.memory);
    } catch (error) {
      console.error("Hanging memory could not be downloaded:", error);
      setDownloadError("Could not save this memory. Please try again.");
    } finally {
      downloadingRef.current = false;
      setDownloading(false);
    }
  };

  return (
    <>
    <section className="memory-wall" aria-label="Our hanging memories" ref={container} tabIndex={0}
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          container.current?.scrollBy({ left: event.key === "ArrowRight" ? 160 : -160, behavior: "auto" });
        }
      }}
      onPointerDown={event => {
        if (inactive || !canPan || event.button !== 0 || (event.target instanceof Element && event.target.closest("[role=button]"))) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        pan.current = { pointer: event.pointerId, x: event.clientX, scroll: event.currentTarget.scrollLeft };
      }}
      onPointerMove={event => {
        if (pan.current?.pointer === event.pointerId) event.currentTarget.scrollLeft = pan.current.scroll - (event.clientX - pan.current.x);
      }}
      onPointerUp={() => { pan.current = null; }}
      onPointerCancel={() => { pan.current = null; }}
      {...(inactive ? { inert: "" } : {})}>
      <div className="memory-cord-scene" style={{ width }}>
        <svg width={width} height="320" aria-hidden="true" className="memory-cord-svg">
          <motion.path d={cord} fill="none" stroke="#a38b58" strokeWidth="2" />
          {Array.from({ length: bulbCount }, (_, index) =>
            <Bulb key={index} t={(index + 0.5) / bulbCount} width={width} x={x} y={y} />)}
        </svg>
        <motion.div className="memory-cord-handle" role="button" tabIndex={0} aria-label="Gently tug the string"
          drag={!inactive && (!reducedMotion || canPan)} dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.3}
          onDrag={(_, info) => tug(info.offset.x, info.offset.y)} onDragEnd={release}
          onKeyDown={event => {
            if (event.key === "Enter" || event.key === " ") { event.preventDefault(); tug(0, 80); }
          }} onKeyUp={release} />
        {photos.map((photo, index) => (
          <ClippedPhoto key={photo.id} photo={photo} t={(index + 1) / (photos.length + 1)} width={width}
            x={x} y={y} reducedMotion={Boolean(reducedMotion)} inactive={inactive} canPan={canPan}
            tug={tug} release={release} renderPhoto={renderPhoto}
            onView={element => { opener.current = element; setDownloadError(""); setDirection(0); setSelected(photo); }} />
        ))}
      </div>
      {photos.length === 0 && <p className="memory-wall-hint">Tear off a photo to hang it among the lights.</p>}
    </section>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="memory-enlarged border-0 bg-transparent p-0 text-[#2b2a27] shadow-none"
        aria-describedby={undefined}
        style={{ width: "min(480px, calc(100vw - 48px), calc((100dvh - 240px)*2/3))", maxWidth: "none",
          "--unit": "min(1.6px, calc((100vw - 48px)/300), calc((100dvh - 240px)/450))" } as CSSProperties}
        onCloseAutoFocus={event => { event.preventDefault(); if (opener.current?.isConnected) opener.current.focus({ preventScroll: true }); else container.current?.focus({ preventScroll: true }); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault(); event.stopPropagation(); navigatePhoto(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        <DialogTitle className="sr-only">{selected ? `${selected.memory.month} ${selected.memory.year}: ${selected.memory.title}` : "Memory"}</DialogTitle>
        <div className="text-center text-xs tracking-widest text-[#fff1af]/70" aria-live="polite">
          {selectedIndex >= 0 ? `${selectedIndex + 1} / ${photos.length}` : ""}
        </div>
        <div className="relative w-full">
          <div className="relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              {selected && <motion.div key={selected.id} custom={direction}
                variants={reducedMotion ? undefined : slideVariants}
                initial={reducedMotion ? false : "enter"} animate="center" exit="exit"
                transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                drag={photos.length > 1 && !downloading ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2} dragMomentum={false}
                style={{ touchAction: "pan-y", cursor: photos.length > 1 ? "grab" : "default", userSelect: "none" }}
                onDragEnd={(_, info) => {
                  const swipe = Math.abs(info.offset.x) >= 60 ? info.offset.x : Math.abs(info.velocity.x) >= 500 ? info.velocity.x : 0;
                  if (swipe) navigatePhoto(swipe < 0 ? 1 : -1);
                }}>
                <div onDragStart={event => event.preventDefault()}>{renderPhoto(selected.memory)}</div>
              </motion.div>}
            </AnimatePresence>
          </div>
          {photos.length > 1 && <>
            <button type="button" aria-label="Previous memory" title="Previous memory" disabled={downloading}
              onClick={() => navigatePhoto(-1)} className="absolute -left-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-[#242936]/90 text-[#fff1af] shadow-lg backdrop-blur-md transition hover:bg-[#353b49] disabled:opacity-40 sm:-left-14"><ChevronLeft size={22} /></button>
            <button type="button" aria-label="Next memory" title="Next memory" disabled={downloading}
              onClick={() => navigatePhoto(1)} className="absolute -right-4 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-[#242936]/90 text-[#fff1af] shadow-lg backdrop-blur-md transition hover:bg-[#353b49] disabled:opacity-40 sm:-right-14"><ChevronRight size={22} /></button>
          </>}
        </div>
        {photos.length > 1 && <p className="text-center text-xs text-[#fff1af]/60">← Swipe to explore our memories →</p>}
        <div className="text-center">
          <button type="button" className="min-h-11 rounded-xl bg-[#fff1af] px-5 py-2 text-sm font-medium text-[#2b2a27] disabled:opacity-50"
            disabled={downloading} onClick={() => void download()}>{downloading ? "Downloading…" : "Download PNG"}</button>
          {downloadError && <p role="alert" className="mt-2 text-sm text-[#fff1af]">{downloadError}</p>}
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}

function useCordPoint(t: number, width: number, x: MotionValue<number>, y: MotionValue<number>) {
  const pointX = useTransform(x, dx => (1 - t) ** 2 * 20 + 2 * (1 - t) * t * (width / 2 + dx * 0.3) + t ** 2 * (width - 20));
  const pointY = useTransform(y, dy => (1 - t) ** 2 * 40 + 2 * (1 - t) * t * (110 + dy * 0.4) + t ** 2 * 40);
  return { x: pointX, y: pointY };
}

function Bulb({ t, width, x, y }: { t: number; width: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const point = useCordPoint(t, width, x, y);
  const bulbY = useTransform(point.y, value => value + 9);
  return (
    <motion.g style={{ x: point.x, y: bulbY }}>
      <path d="M0 -9V-3" stroke="#78663e" strokeWidth="2" />
      <circle r="5" fill="#fff1af" className="memory-bulb" />
    </motion.g>
  );
}

function ClippedPhoto({ photo, t, width, x, y, reducedMotion, inactive, canPan, tug, release, renderPhoto, onView }: {
  photo: HungPhoto; t: number; width: number; x: MotionValue<number>; y: MotionValue<number>;
  reducedMotion: boolean; inactive: boolean; canPan: boolean; tug: (x: number, y: number) => void; release: () => void;
  renderPhoto: (memory: Memory) => ReactNode;
  onView: (element: HTMLElement) => void;
}) {
  const gesture = useRef({ x: 0, y: 0, moved: false });
  const point = useCordPoint(t, width, x, y);
  const rotation = useTransform(x, value => (photo.id % 2 ? -4 : 4) + value * 0.06);
  return (
    <motion.div className="memory-hung-anchor" style={{ x: point.x, y: point.y }}>
      <motion.div className="memory-hung-photo" style={{ rotate: reducedMotion ? 0 : rotation }}
        role="button" tabIndex={0} aria-label={`Hanging memory: ${photo.memory.month} ${photo.memory.year}. Tap to enlarge; drag to sway or browse.`}
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.35 }}
        drag={!inactive && (!reducedMotion || canPan)} dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.45}
        onPointerDownCapture={event => { gesture.current = { x: event.clientX, y: event.clientY, moved: false }; }}
        onPointerMoveCapture={event => {
          if (Math.hypot(event.clientX - gesture.current.x, event.clientY - gesture.current.y) > 6) gesture.current.moved = true;
        }}
        onPointerCancel={() => { gesture.current.moved = true; }}
        onDragStart={() => { gesture.current.moved = true; }}
        onDrag={(_, info) => tug(info.offset.x, info.offset.y)} onDragEnd={release}
        onClick={event => { if (!inactive && !gesture.current.moved) onView(event.currentTarget); }}
        onKeyDown={event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); if (!inactive && !event.repeat) onView(event.currentTarget); }
        }}>
        <span className="memory-peg" aria-hidden="true" />
        {renderPhoto(photo.memory)}
      </motion.div>
    </motion.div>
  );
}
