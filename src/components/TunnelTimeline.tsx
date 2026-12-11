"use client";

import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

interface JourneyItem {
  src: string;
  title: string;
  year: string;
  headline: string;
  fullStory: string[];
  highlights: string[];
}

const JOURNEY_ITEMS: JourneyItem[] = [
  {
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    title: "The Beginning",
    year: "2015",
    headline: "Discovering My Passion for Design",
    fullStory: [
      "In 2015, I took my first steps into the world of design. What started as curiosity about how things work visually quickly transformed into a deep passion for solving real problems for real people.",
      "Growing up in 7 different cities across Nepal taught me to observe and adapt. I learned that every place, every culture has its own design language.",
      "My first experiments were rough, but they taught me: design is about solving real problems for real people. Every pixel, every color choice has purpose."
    ],
    highlights: ["Started with fundamental UX principles", "Learned design tools independently", "Discovered passion for problem-solving", "Developed cultural sensitivity in design"]
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    title: "Academy of Art",
    year: "2017",
    headline: "Formal Training & Real Projects",
    fullStory: [
      "Graduating from Academy of Art University in Kathmandu was a turning point. The curriculum emphasized human-centered design methodologies, research, and iterative processes.",
      "The most significant project was my thesis with the Digital Gurkha team. We tackled a real-world problem: how to make learning more accessible to underprivileged students in Nepal.",
      "Working with Digital Gurkha taught me that design is a team sport. Collaboration, communication, and empathy towards users weren't just nice-to-have skills; they were essential."
    ],
    highlights: ["Studied human-centered design principles", "Collaborated with Digital Gurkha", "Developed research methodologies", "Learned to balance aesthetics with functionality"]
  },
  {
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    title: "First Professional Role",
    year: "2019",
    headline: "Joining the Startup World",
    fullStory: [
      "My first professional role was with an early-stage startup. The experience was intense, fast-paced, and incredibly educational.",
      "Working in a startup meant wearing multiple hats—I wasn't just designing interfaces, I was thinking about product strategy, user acquisition, and business viability.",
      "I shipped my first products that reached real users. The feedback loop was immediate and unforgiving. Each failure taught me something new about what users actually need."
    ],
    highlights: ["Shipped multiple products to real users", "Learned to balance stakeholder needs", "Developed rapid prototyping skills", "Built confidence in design decisions"]
  },
  {
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    title: "DG Learning Platform",
    year: "2020",
    headline: "Redesigning the Learning Journey",
    fullStory: [
      "In 2020, I took on a significant project: redesigning the entire DG Learning platform. This wasn't just a facelift—it was a complete rethinking of how students discover courses.",
      "The challenge was complex. We needed to serve different user personas: complete beginners, working professionals, and career switchers. Each had different needs and pain points.",
      "We conducted extensive user research, ran usability tests, and iterated ruthlessly. We reduced cart abandonment by 40% and increased course completion rates by 35%."
    ],
    highlights: ["Led user research across segments", "Designed mobile-first experience", "Increased completion rates by 35%", "Reduced cart abandonment by 40%"]
  },
  {
    src: "https://images.unsplash.com/photo-1677442d019cecf8d5c8a68c0db6b3f7?w=800&q=80",
    title: "Qeleo Inc",
    year: "2022",
    headline: "Leading Design at an AI Startup",
    fullStory: [
      "Joining Qeleo Inc in 2022 as a Senior Product Designer was stepping into the future. We were building AI products at a time when ChatGPT was just becoming mainstream.",
      "I designed across four interconnected products: the Prompt IDE for model testing, Qeleo Chat for conversations, Developer Hub for operations, and Qeleo Cloud for model discovery.",
      "Over four years at Qeleo, I grew from individual contributor to design lead, mentoring junior designers and establishing design patterns that scaled across the platform."
    ],
    highlights: ["Designed LLM interfaces at scale", "Built AI Developer Hub from scratch", "Mentored 5+ junior designers", "Scaled platform to millions of requests daily"]
  },
  {
    src: "https://images.unsplash.com/photo-1555099962-4199c1a92f10?w=800&q=80",
    title: "Innovation Lead",
    year: "2024",
    headline: "Leading Innovation & Design Strategy",
    fullStory: [
      "By 2024, I had evolved into a design leader tasked with shaping the entire product direction. The role wasn't just about making things beautiful—it was about defining how we thought about design problems.",
      "I lead the design for emerging AI features, guided the evolution of our design system, and worked closely with engineering and product to ensure design feasibility.",
      "The most rewarding part was seeing junior designers grow into confident, thoughtful designers who advocate strongly for users while understanding business realities."
    ],
    highlights: ["Led design strategy across 4 products", "Mentored 10+ designers", "Established design governance", "Pioneered AI/UX best practices"]
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    title: "Full Circle",
    year: "Today",
    headline: "From Student to Mentor",
    fullStory: [
      "I've come full circle. What started as curiosity in 2015 has become a life's work dedicated to solving meaningful problems and helping others do the same.",
      "Today, I offer pro-bono mentorship to anyone serious about breaking into UX design or switching careers. I've worked with 300+ designers one-on-one.",
      "Beyond mentorship, I remain deeply involved in product work. I believe designers don't have expiration dates—the best mentors are those actively solving problems and learning."
    ],
    highlights: ["300+ pro-bono mentorship sessions", "Trained 500+ designers on DEI", "Advocating for user-centric AI design", "Inspiring the next generation"]
  },
];

interface TunnelCardData {
  item: JourneyItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

const TUNNEL_CARDS: TunnelCardData[] = JOURNEY_ITEMS.map((item, i) => {
  const goldenAngle = i * 137.5 * (Math.PI / 180);
  const radiusFactorX = 0.28 + (i % 3) * 0.08;
  const radiusFactorY = 0.26 + (i % 2) * 0.09;

  return {
    item,
    angleCos: Math.cos(goldenAngle),
    angleSin: Math.sin(goldenAngle),
    radiusFactorX,
    radiusFactorY,
    rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
    index: i,
  };
});

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
  onSelect: (item: JourneyItem) => void;
}

function TunnelCard({ card, progress, pointer, total, stage, onSelect }: TunnelCardProps) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1200 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(localProgress, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);

  const cardWidth = stage.isMobile
    ? Math.max(130, Math.min(180, stage.width * 0.38))
    : Math.max(180, Math.min(270, stage.width * 0.18));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 20 : 45;

  const [isHovered, setIsHovered] = useState(false);

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  const waveVariants = {
    hover: {
      y: [0, -8, -4, -6, -2, -4, 0],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        repeatType: "loop" as const,
      },
    },
    normal: {
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        variants={waveVariants}
        animate={isHovered ? "hover" : "normal"}
        className="h-full w-full"
      >
        <div
          onClick={() => onSelect(card.item)}
          className="group relative h-full w-full overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-900 shadow-2xl shadow-neutral-950/20 dark:shadow-black/90 ring-1 ring-black/10 dark:ring-white/15 transition-all duration-500 hover:ring-indigo-500/70 dark:hover:ring-indigo-400/70 hover:shadow-indigo-500/25"
        >
          <img
            src={card.item.src}
            alt={card.item.title}
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col items-end justify-end p-4 sm:p-5">
            <div className="text-right">
              <p className="text-xs sm:text-sm font-mono tracking-widest uppercase text-primary/90 drop-shadow-md mb-1">
                {card.item.year}
              </p>
              <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-white/95 drop-shadow-md">
                {card.item.title}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface ExpandedViewProps {
  item: JourneyItem | null;
  onClose: () => void;
}

function ExpandedStoryView({ item, onClose }: ExpandedViewProps) {
  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <div className="relative h-full w-full flex items-center justify-center p-4 sm:p-6">
          <motion.div
            className="relative w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-64 sm:h-96 overflow-hidden bg-black">
              <motion.img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

              <motion.button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors z-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>

              <motion.div
                className="absolute bottom-6 left-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-block px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/40">
                  <p className="text-xs sm:text-sm font-mono tracking-widest uppercase text-primary/90 mb-1">
                    {item.year}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-playfair font-light text-white">
                    {item.title}
                  </h2>
                </div>
              </motion.div>
            </div>

            <div className="bg-background overflow-y-auto max-h-[calc(90vh-16rem)] sm:max-h-[calc(90vh-24rem)]">
              <div className="p-6 sm:p-10">
                <motion.h3
                  className="text-2xl sm:text-3xl md:text-4xl font-playfair font-light mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {item.headline}
                </motion.h3>

                <div className="space-y-4 mb-8">
                  {item.fullStory.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      className="text-base sm:text-lg leading-relaxed text-muted-foreground"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + idx * 0.15 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  className="mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <h4 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
                    Key Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.highlights.map((highlight, idx) => (
                      <motion.div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 border border-primary/10"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + idx * 0.1 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-sm text-foreground">{highlight}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  className="p-6 rounded-xl border border-primary/20 bg-primary/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <p className="text-sm text-muted-foreground italic">
                    Click outside or the X button to return to the tunnel.
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function TunnelTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null);

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.0001,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let touchStartY = 0;
    let touchStartX = 0;

    const handleWheel = (e: WheelEvent) => {
      if (selectedItem) return;
      e.preventDefault();
      const current = rawProgress.get();
      const delta = e.deltaY * 0.0008;
      const next = Math.min(1, Math.max(0, current + delta));
      rawProgress.set(next);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY || 0;
      touchStartX = e.touches[0]?.clientX || 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (selectedItem) return;
      
      const touchCurrentY = e.touches[0]?.clientY || 0;
      const touchCurrentX = e.touches[0]?.clientX || 0;
      
      const deltaY = touchStartY - touchCurrentY;
      const deltaX = touchStartX - touchCurrentX;
      
      // Only scroll when vertical movement is greater than horizontal (vertical swipe)
      if (Math.abs(deltaY) > Math.abs(deltaX)) {
        e.preventDefault();
        const current = rawProgress.get();
        const delta = deltaY * 0.0012;
        const next = Math.min(1, Math.max(0, current + delta));
        rawProgress.set(next);
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    
    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
    };
  }, [rawProgress, selectedItem]);

  const pointer = useCameraParallax(!reduce && !selectedItem);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.7, 1, 1.35]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.12, 0.85, 1], [0.25, 1, 1, 0]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);

  return (
    <>
      <div
        ref={containerRef}
        className="relative h-[100svh] w-screen overflow-hidden bg-background text-foreground select-none flex items-center justify-center"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)] opacity-30 dark:opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12)_0%,transparent_75%)]" />

        <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-primary/10 dark:border-primary/15" />
        <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-muted-foreground/30 dark:border-muted-foreground/20" />

        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-xl"
        >
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-primary mb-4">
            Life Journey Timeline
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-playfair font-light tracking-tighter leading-[0.9] bg-gradient-to-b from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
            MY
            <br />
            JOURNEY
          </h1>
          <p className="mt-4 max-w-[36ch] text-sm sm:text-base font-light text-muted-foreground">
            Scroll to explore. Click on any card to dive deeper into each chapter.
          </p>
        </motion.div>

        <motion.div
          style={{ opacity: promptOpacity }}
          className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span>Scroll to Explore</span>
          <div className="h-6 w-px bg-gradient-to-b from-primary to-transparent" />
        </motion.div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {TUNNEL_CARDS.map((card, i) => (
            <TunnelCard
              key={i}
              card={card}
              progress={smoothProgress}
              pointer={pointer}
              total={TUNNEL_CARDS.length}
              stage={stage}
              onSelect={setSelectedItem}
            />
          ))}
        </div>

        <div className="fixed top-6 right-6 z-50 text-sm text-muted-foreground font-mono">
          <motion.div
            animate={{
              opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.5, 1, 0.5]),
            }}
          >
            {Math.round(smoothProgress.get() * 100)}%
          </motion.div>
        </div>

        {/* Mobile Slider */}
        {stage.isMobile && (
          <div className="fixed bottom-6 left-6 right-6 z-50">
            <div className="bg-black/40 backdrop-blur-sm rounded-full p-4 border border-primary/20">
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(smoothProgress.get() * 100)}
                onChange={(e) => rawProgress.set(parseInt(e.target.value) / 100)}
                className="w-full h-2 bg-primary/20 rounded-full appearance-none cursor-pointer accent-primary"
              />
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Swipe vertically to explore · {Math.round(smoothProgress.get() * 100)}%
              </p>
            </div>
          </div>
        )}
      </div>

      <ExpandedStoryView item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
