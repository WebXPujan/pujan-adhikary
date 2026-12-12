"use client";

import { type CSSProperties, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import JourneyVideoMontage from "./JourneyVideoMontage";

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
      {src:"/Timeline/school-1.jpg",alt:"school memories"}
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
      {src:"/Timeline/graphic-2.jpg",alt:"graphic design memories"}
    ]
  },
  {
    id: "bachelor",
    year: "2015",
    month: "May",
    content: "Redesigned DG Learning platform, increased completion by 35%",
  },
  {
    id: "2022-qeleo",
    year: "2022",
    month: "March",
    content: "Became Senior Product Designer at Qeleo Inc, led AI product design",
  },
  {
    id: "2023-lead",
    year: "2023",
    month: "October",
    content: "Evolved into design lead role, mentored 10+ junior designers",
  },
  {
    id: "2024-innovation",
    year: "2024",
    month: "January",
    content: "Leading innovation strategy and design for emerging AI features",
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

function PhotoDeck({ item }: { item: JourneyItem }) {
  const photos = item.photos ?? [];
  const cards = photos.length ? photos : [undefined, undefined, undefined];

  return (
    <div
      className="journey-deck relative mx-auto w-full shrink-0 [perspective:800px]"
      role="group"
      aria-label={`${item.year} ${item.month} photos${photos.length ? "" : " (placeholders)"}`}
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
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion, getReducedMotionSnapshot, getServerReducedMotionSnapshot,
  );
  const items = useMemo(() => [...milestones].sort((a, b) =>
    Number(a.year) - Number(b.year) || monthOrder[a.month] - monthOrder[b.month],
  ), [milestones]);
  const normalizedDuration = Math.max(0.2, duration ?? scrollDuration);
  const resolvedPeriod = periodLabel ?? (items.length ? `${items[0].year}-${items[items.length - 1].year}` : "");
  const sectionStyle: CSSProperties = { color: textColor, backgroundColor};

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
        <JourneyVideoMontage posterUrl={imageUrl} posterAlt={imageAlt} reducedMotion={reducedMotion} />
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
                      <PhotoDeck item={item} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        {!reducedMotion && <p className="mt-4 px-[6vw] text-xs" style={{ color: mutedTextColor }}>Scroll to unfold the memories &rarr;</p>}
      </div>
    </section>
  );
}
