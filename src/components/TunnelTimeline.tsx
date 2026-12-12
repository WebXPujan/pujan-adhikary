"use client";

import { type CSSProperties, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JourneyVideoMontage from "./JourneyVideoMontage";
import { toast } from "@/hooks/use-toast";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const monthOrder = {
  January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
  July: 7, August: 8, September: 9, October: 10, November: 11, December: 12,
} as const;

export type JourneyPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export type JourneyItem = {
  id: string;
  year: string;
  month: keyof typeof monthOrder;
  content: string;
  photos?: readonly JourneyPhoto[];
};

const defaultJourneyItems: readonly JourneyItem[] = [
  {
    id: "birth",
    year: "1993",
    month: "October",
    content: "Born and raised in the Country of Himalayas, Nepal. I was a creative spirit and full of curiosity from childhood.",
    photos: [
      {src:"/Timeline/birth-1.jpg",alt:"childhood memories"},
      {src:"/Timeline/birth-2.jpg",alt:"childhood memories"},
      {src:"/Timeline/birth-3.jpg",alt:"childhood memories"}
    ]
  },
  {
    id: "school",
    year: "2008",
    month: "May",
    content: "Passed SLC(School Leaving Certificate) with ~81% marks in 2008. I was actively involved in extracurricular activities and developed a keen interest in creative pursuits.",
    photos: [
      {src:"/Timeline/school-2.jpg",alt:"school memories"},
      {src:"/Timeline/school-1.jpg",alt:"school memories"},
      {src:"/Timeline/school-3.jpg",alt:"school memories"}
    ]
  },
  {
    id: "graphic-design",
    year: "2012",
    month: "September",
    content: "Achieved graphic designing and web designing certification. Since I was passionate about creative pursuits, I dedicated myself to honing my skills in these areas right after completing high school.",
    photos: [
      {src:"/Timeline/graphic-3.jpg",alt:"graphic design memories"},
      {src:"/Timeline/graphic-1.jpg",alt:"graphic design memories"},
      {src:"/Timeline/graphic-2.jpg",alt:"graphic design memories"},
      {src:"/Timeline/graphic-4.jpg",alt:"graphic design memories"},
      {src:"/Timeline/graphic-5.gif",alt:"graphic design memories"}
    ]
  },
  {
    id: "bachelor",
    year: "2015",
    month: "January",
    content: "Completed Diploma in Computing in 2015, gaining foundational knowledge in computer science and software development. I was hired as an Interaction designer in Sunbi Design Studio shortly after graduation.I was actively involved in college sports and various student activities.",
    photos: [
      {src:"/Timeline/bachelor-1.jpg",alt:"bachelor memories"},
      {src:"/Timeline/bachelor-2.jpg",alt:"bachelor memories"},
      {src:"/Timeline/bachelor-3.jpg",alt:"bachelor memories"},
      {src:"/Timeline/bachelor-4.jpg",alt:"bachelor memories"}
    ]
  },
  {
    id: "designpac",
    year: "2018",
    month: "January",
    content: "Joined DesignPac as a UI/UX Consultant. Life was going well as I immersed myself in various design projects and collaborated with talented teams.",
     photos: [
      {src:"/Timeline/designpac-1.jpg",alt:"designpac memories"},
      {src:"/Timeline/designpac-2.jpg",alt:"designpac memories"},
      {src:"/Timeline/designpac-3.jpg",alt:"designpac memories"},
      {src:"/Timeline/designpac-4.jpg",alt:"designpac memories"}
    ]
  },
  {
    id: "dg",
    year: "2020",
    month: "May",
    content: "Covid pandemic impacted work and life significantly. But I continued to adapt and find ways to contribute to design projects remotely. Side by side, I started YT channel to teach the fundamentals of design systems. I just dont want to stay idle during this period. I joined DG as a experience designer to reshape their e-learning platform. At that time I renovated my workspace too.",
    photos: [
      {src:"/Timeline/dg-1.jpg",alt:"dg memories"},
      {src:"/Timeline/dg-2.jpg",alt:"dg memories"},
      {src:"/Timeline/dg-3.jpg",alt:"dg memories"},
      {src:"/Timeline/dg-4.jpg",alt:"dg memories"}
    ]
  },
  {
    id: "qeleo",
    year: "2022",
    month: "April",
    content: "I usually hunt for contest in 99designs when I feel bored. One day I participated in a contest and ended up winning it, which led to more opportunities and eventually joining Qeleo as a senior UX designer. Life became more easier and started hitting gym and used to maintain a healthier lifestyle. I went for cycling bike riding whenever I have spare time. 99designs been a lifeline for me.",
    photos: [
      {src:"/Timeline/qeleo-1.jpg",alt:"qeleo memories"},
      {src:"/Timeline/qeleo-2.jpg",alt:"qeleo memories"},
      {src:"/Timeline/qeleo-3.jpg",alt:"qeleo memories"},
      {src:"/Timeline/qeleo-4.jpg",alt:"qeleo memories"},
      {src:"/Timeline/qeleo-5.jpg",alt:"qeleo memories"}
    ]
  },
  {
    id: "wedding",
    year: "2026",
    month: "September",
    content: "I got married and celebrated this special occasion with family and friends. It was a memorable event filled with joy, love, and happiness. After 8 years of secret love, we finally tied the knot.",
    photos: [
      {src:"/Timeline/wedding-1.jpg",alt:"wedding memories"},
      {src:"/Timeline/wedding-2.jpg",alt:"wedding memories"},
      {src:"/Timeline/wedding-3.jpg",alt:"wedding memories"},
      {src:"/Timeline/wedding-4.jpg",alt:"wedding memories"},
      {src:"/Timeline/wedding-5.jpg",alt:"wedding memories"},
      {src:"/Timeline/wedding-6.jpg",alt:"wedding memories"}
    ]
  },
];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function PhotoDeck({ item, insertingId, onInsert }: {
  item: JourneyItem;
  insertingId: string | null;
  onInsert: (item: JourneyItem, deck: HTMLDivElement) => void;
}) {
  const deckRef = useRef<HTMLDivElement>(null);
  const photos = item.photos ?? [];
  const cards = photos.length ? photos.slice(0, 3) : [undefined, undefined, undefined];

  return (
    <div
      ref={deckRef}
      className="journey-deck relative mx-auto w-full shrink-0 [perspective:800px]"
      role="group"
      aria-label={`${item.year} ${item.month} photos${photos.length ? "" : " (placeholders)"}`}
      aria-busy={insertingId === item.id}
    >
      {cards.map((photo, index) => {
        const offset = index - (cards.length - 1) / 2;
        return (
          <figure
            key={index}
            data-photo-card
            data-offset={offset}
            className="absolute left-1/2 top-2 w-[var(--journey-photo-width)] origin-bottom rounded-sm border border-border bg-card p-1.5 pb-2 text-card-foreground shadow-[0_8px_24px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            style={{
              marginLeft: "calc(var(--journey-photo-width) / -2)",
              transform: `translateX(${offset * 42}%) rotate(${offset * 12}deg)`,
              zIndex: index + 1,
            }}
          >
            {photo ? (
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="aspect-[4/3] w-full bg-muted object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-border bg-muted text-muted-foreground" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8" cy="8" r="1.5" />
                  <path d="m3 17 6-6 4 4 3-3 5 5" />
                </svg>
              </div>
            )}
            <figcaption className="mt-1.5 truncate text-center text-[10px] leading-tight sm:text-xs" title={photo?.caption}>
              {photo?.caption ?? (photo ? `${item.year} · ${index + 1}` : "Your photo here")}
            </figcaption>
          </figure>
        );
      })}
      {photos.length >= 3 && (
        <button
          type="button"
          className="journey-insert-button absolute z-30 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-lg transition-[opacity,transform] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait"
          aria-label={`Insert ${item.year} ${item.month} memories into the TV`}
          disabled={insertingId !== null}
          onClick={() => { if (deckRef.current) onInsert(item, deckRef.current); }}
        >
          {insertingId === item.id ? "Loading..." : "View in TV"}
        </button>
      )}
    </div>
  );
}

export default function TunnelTimeline({
  title = "My Journey",
  periodLabel,
  textColor = "hsl(var(--foreground))",
  mutedTextColor = "hsl(var(--muted-foreground))",
  activeColor = "hsl(var(--primary))",
  backgroundColor = "hsl(var(--background))",
  imageUrl = "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  imageAlt = "Life journey",
  milestones = defaultJourneyItems,
  duration,
  scrollDuration = 1.2,
}: {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  milestones?: readonly JourneyItem[];
  duration?: number;
  scrollDuration?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const tvScreenRef = useRef<HTMLDivElement>(null);
  const flightRef = useRef<{ timeline: gsap.core.Timeline; cleanup: () => void } | null>(null);
  const insertionSequence = useRef(0);
  const [insertingId, setInsertingId] = useState<string | null>(null);
  const [slideshow, setSlideshow] = useState<{ id: string; title: string; photos: readonly JourneyPhoto[] } | undefined>();
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion, getReducedMotionSnapshot, getServerReducedMotionSnapshot,
  );
  const items = useMemo(() => [...milestones].sort((a, b) =>
    Number(a.year) - Number(b.year) || monthOrder[a.month] - monthOrder[b.month],
  ), [milestones]);
  const normalizedDuration = Math.max(0.2, duration ?? scrollDuration);
  const resolvedPeriod = periodLabel ?? (items.length ? `${items[0].year}-${items[items.length - 1].year}` : "");
  const sectionStyle: CSSProperties = { color: textColor, backgroundColor};

  useLayoutEffect(() => () => {
    flightRef.current?.timeline.kill();
    flightRef.current?.cleanup();
    flightRef.current = null;
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) flightRef.current?.timeline.progress(1);
  }, [reducedMotion]);

  const insertMemories = (item: JourneyItem, deck: HTMLDivElement) => {
    if (flightRef.current) return;
    const photos = item.photos ?? [];
    if (photos.length < 3) return;
    const screen = tvScreenRef.current;
    if (!screen) {
      console.error("[TunnelTimeline] The TV screen is not ready for insertion.");
      toast({ title: "The TV is not ready", description: "Please try inserting your memories again.", variant: "destructive" });
      return;
    }
    const playSlideshow = () => {
      setSlideshow({ id: `${item.id}-${++insertionSequence.current}`, title: `${item.year} ${item.month}`, photos });
      setInsertingId(null);
    };
    if (reducedMotion) {
      playSlideshow();
      return;
    }
    const target = screen.getBoundingClientRect();
    const sources = Array.from(deck.querySelectorAll<HTMLElement>("[data-photo-card]"));
    const visibility = sources.map((source) => source.style.visibility);
    const clones = sources.map((source) => {
      const clone = document.createElement("figure");
      clone.className = source.className;
      source.childNodes.forEach((node) => clone.appendChild(node.cloneNode(true)));
      clone.setAttribute("aria-hidden", "true");
      clone.dataset.flyingMemory = "true";
      const origin = source.getBoundingClientRect();
      gsap.set(clone, {
        position: "fixed", left: origin.left + origin.width / 2, top: origin.top + origin.height / 2,
        width: source.offsetWidth, height: source.offsetHeight, margin: 0,
        xPercent: -50, yPercent: -50, transformOrigin: "50% 50%", rotation: gsap.getProperty(source, "rotation"),
        opacity: 0, zIndex: 1000, pointerEvents: "none",
      });
      document.body.appendChild(clone);
      return clone;
    });
    const cleanup = () => {
      clones.forEach((clone) => clone.remove());
      sources.forEach((source, index) => { source.style.visibility = visibility[index]; });
    };
    setInsertingId(item.id);
    const timeline = gsap.timeline({
      onComplete: () => {
        cleanup();
        flightRef.current = null;
        playSlideshow();
      },
    });
    flightRef.current = { timeline, cleanup };
    clones.forEach((clone, index) => {
      const origin = sources[index].getBoundingClientRect();
      const targetX = target.left + target.width / 2;
      const targetY = target.top + target.height / 2;
      timeline
        .set(sources[index], { visibility: "hidden" }, index * 0.22)
        .set(clone, { opacity: 1 }, index * 0.22)
        .to(clone, {
          left: (origin.left + origin.width / 2 + targetX) / 2,
          top: Math.min(origin.top, targetY) - 60,
          rotation: index % 2 === 0 ? -18 : 18, scale: 0.85,
          duration: 0.45, ease: "power2.out",
        }, index * 0.22)
        .to(clone, {
          left: targetX, top: targetY, rotation: 0,
          scale: Math.min(0.65, target.width / sources[index].offsetWidth * 0.55),
          opacity: 0, duration: 0.5, ease: "power3.in",
        }, index * 0.22 + 0.45);
    });
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const slider = wholeSliderRef.current;
    if (!section || !slider || reducedMotion) return;

    const media = gsap.matchMedia();
    media.add({
      horizontal: "(min-width: 768px) and (min-height: 700px)",
      vertical: "(max-width: 767px), (max-height: 699px)",
    }, (context) => {
      const horizontal = context.conditions?.horizontal === true;
      const distance = () => Math.max(0, slider.scrollWidth - section.clientWidth);
      const travel = horizontal ? gsap.to(slider, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      }) : undefined;

      const floaters = Array.from(section.querySelectorAll<HTMLElement>(".journey-content")).map((element, index) => ({
        direction: index % 2 === 0 ? 1 : -1,
        rotate: gsap.quickTo(element, "rotation", { duration: 0.7, ease: "power3.out" }),
        drift: gsap.quickTo(element, "y", { duration: 0.8, ease: "power3.out" }),
      }));
      const settle = gsap.delayedCall(0.15, () => {
        floaters.forEach(({ rotate, drift }) => {
          rotate(0);
          drift(0);
        });
      }).pause();
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (trigger) => {
          const velocity = gsap.utils.clamp(-1, 1, trigger.getVelocity() / 1800);
          floaters.forEach(({ direction, rotate, drift }) => {
            rotate(velocity * direction * 3);
            drift(velocity * direction * 14);
          });
          settle.restart(true);
        },
      });

      section.querySelectorAll<HTMLElement>("[data-milestone]").forEach((milestone, index) => {
        const cards = milestone.querySelectorAll<HTMLElement>("[data-photo-card]");
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: milestone,
            containerAnimation: travel,
            start: horizontal ? "left 95%" : "top 90%",
            end: horizontal ? "left 55%" : "top 45%",
            scrub: 0.6,
          },
        });
        reveal
          .fromTo(milestone.querySelector(".journey-copy"), { opacity: 0, y: 40, rotation: index % 2 === 0 ? -3 : 3 }, {
            opacity: 1, y: 0, rotation: 0, duration: normalizedDuration, ease: "power3.out",
          })
          .fromTo(cards, {
            opacity: 0, x: 0, xPercent: 0, y: 50, scale: 0.65, rotation: 0, rotationY: -20,
          }, {
            opacity: 1,
            xPercent: (_, card: HTMLElement) => Number(card.dataset.offset) * 42,
            y: (_, card: HTMLElement) => Math.abs(Number(card.dataset.offset)) * 8,
            scale: 1,
            rotation: (_, card: HTMLElement) => Number(card.dataset.offset) * 12,
            rotationY: 0,
            stagger: normalizedDuration * 0.14,
            duration: normalizedDuration,
            ease: "back.out(1.4)",
          }, `-=${normalizedDuration * 0.35}`);
      });
    }, section);

    return () => media.revert();
  }, [items, normalizedDuration, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="tunnel-timeline relative isolate w-full"
      data-reduced-motion={reducedMotion}
      style={{
        ...sectionStyle,
        "--journey-background": backgroundColor,
        "--journey-scroll-height": `${Math.max(2, items.length * 0.85) * 100}vh`,
      } as CSSProperties}
    >
      <div className="journey-backdrop bg-[#130237]">
        <JourneyVideoMontage
          posterUrl={imageUrl}
          posterAlt={imageAlt}
          reducedMotion={reducedMotion}
          screenRef={tvScreenRef}
          slideshow={slideshow}
        />
        <img
          src="/memory-overlay.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="journey-memory-overlay"
        />
      </div>
      <div className="journey-viewport">
        <header className="journey-header mb-6 flex flex-wrap items-end justify-between gap-4 px-[6vw]">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.25em]" style={{ color: mutedTextColor }}>Life, one chapter at a time</p>
            <h2 className="font-playfair text-3xl sm:text-5xl">{title}</h2>
          </div>
          <p className="shrink-0 text-sm" style={{ color: mutedTextColor }}>{resolvedPeriod}</p>
        </header>
        <div className="journey-rail">
          <div
            ref={wholeSliderRef}
            className="journey-slider"
          >
            <div className="journey-track relative flex">
              {items.map((item, index) => {
                const isTop = index % 2 === 0;
                return (
                  <article
                    key={item.id}
                    data-milestone
                    className={`journey-milestone relative shrink-0 ${isTop ? "journey-milestone-top" : "journey-milestone-bottom"}`}
                    aria-label={`${item.year} ${item.month}: ${item.content}`}
                  >
                    <div className="journey-content relative flex flex-col justify-center gap-2">
                      <div className="journey-copy p-6">
                        <h3 className="font-playfair text-2xl leading-none sm:text-[clamp(24px,2.4vw,36px)]">{item.year}</h3>
                        <p className="mb-2 mt-1 text-[10px] uppercase tracking-[0.2em]" style={{ color: activeColor }}>{item.month}</p>
                        <p className="max-w-[32ch] text-sm leading-snug sm:text-base" style={{ color: mutedTextColor }}>{item.content}</p>
                      </div>
                      <PhotoDeck item={item} insertingId={insertingId} onInsert={insertMemories} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        {!reducedMotion && <p className="mt-4 px-[6vw] text-xs" style={{ color: mutedTextColor }}>Scroll to unfold the memories &rarr;</p>}
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {insertingId ? "Inserting memories into the TV." : slideshow ? `${slideshow.title} memories are playing on the TV.` : ""}
      </span>
    </section>
  );
}
