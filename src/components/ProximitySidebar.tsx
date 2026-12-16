import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

type Side = 'left' | 'right';
type SectionKind = 'title' | 'subtitle' | 'section' | 'body';
type SectionLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type ProximitySection = {
  id: string;
  label: string;
  kind?: SectionKind;
  level?: SectionLevel;
};

type DashPreset = {
  base: number;
  bump: number;
  thickness: number;
  className: string;
};

type DashProps = {
  active: boolean;
  mouseY: MotionValue<number>;
  onSelect: (id: string) => void;
  preview: boolean;
  registerDash: (id: string, node: HTMLButtonElement | null) => void;
  section: ProximitySection;
  sectionKind: SectionKind;
  side: Side;
};

type ProximitySidebarProps = {
  activeOffset?: number;
  className?: string;
  sections: ProximitySection[];
  side?: Side;
};

const RADIUS = 40;
const MAX_DASH_WIDTH = 110;
const SCROLL_IDLE_RESET_DELAY = 80;

const DASH_PRESETS: Record<SectionKind, DashPreset> = {
  title: {
    base: 40,
    bump: 70,
    thickness: 1,
    className: 'bg-foreground',
  },
  subtitle: {
    base: 36,
    bump: 64,
    thickness: 1,
    className: 'bg-foreground',
  },
  section: {
    base: 30,
    bump: 56,
    thickness: 1,
    className: 'bg-foreground/60 dark:bg-muted-foreground/40',
  },
  body: {
    base: 24,
    bump: 50,
    thickness: 1,
    className: 'bg-foreground/60 dark:bg-muted-foreground/40',
  },
};

const getSectionElement = (id: string) => document.getElementById(id);

const getSectionKind = (section: ProximitySection): SectionKind => {
  if (section.kind) return section.kind;
  if (section.level === 1) return 'title';
  if (section.level === 2) return 'subtitle';
  if (section.level === 3) return 'section';
  return 'body';
};

const getElementSectionKind = (id: string): SectionKind | undefined => {
  const heading = getSectionElement(id)?.querySelector('h1, h2, h3, h4, h5, h6');
  const tagName = heading?.tagName.toLowerCase();

  if (tagName === 'h1') return 'title';
  if (tagName === 'h2') return 'subtitle';
  if (tagName === 'h3') return 'section';
  if (tagName) return 'body';
};

const getScrollParent = (element: HTMLElement) => {
  let parent = element.parentElement;

  while (parent) {
    const { overflowY } = window.getComputedStyle(parent);
    if (/(auto|scroll|overlay)/.test(overflowY)) return parent;
    parent = parent.parentElement;
  }

  return window;
};

function Dash({
  active,
  mouseY,
  onSelect,
  preview,
  registerDash,
  section,
  sectionKind,
  side,
}: DashProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const preset = DASH_PRESETS[sectionKind];
  const activeWidth = preset.base + preset.bump;

  useEffect(() => {
    registerDash(section.id, ref.current);
    return () => registerDash(section.id, null);
  }, [registerDash, section.id]);

  const distance = useTransform(mouseY, (y) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return RADIUS;
    return y - (rect.top + rect.height / 2);
  });

  const targetScaleX = useTransform(
    distance,
    [-RADIUS, 0, RADIUS],
    [
      preset.base / MAX_DASH_WIDTH,
      activeWidth / MAX_DASH_WIDTH,
      preset.base / MAX_DASH_WIDTH,
    ],
    { clamp: true },
  );
  const scaleX = useSpring(targetScaleX, {
    stiffness: 320,
    damping: 34,
    mass: 0.7,
  });

  return (
    <button
      ref={ref}
      type="button"
      aria-current={active ? 'location' : undefined}
      aria-label={`Go to ${section.label}`}
      className="group relative flex h-7 w-11 items-center border-0 bg-transparent p-0 outline-none md:w-[110px]"
      onClick={() => onSelect(section.id)}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 z-10 w-max max-w-[calc(100vw-5rem)] -translate-y-1/2 bg-background/95 px-2 py-1 text-xs font-medium text-foreground transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${side === 'right' ? 'right-full mr-2 text-right' : 'left-full ml-2 text-left'} ${preview ? 'opacity-100' : 'opacity-0'}`}
      >
        {section.label}
      </span>
      <motion.span
        className={`absolute block transition-colors duration-150 ease-out group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 ${side === 'right' ? 'right-0' : 'left-0'} ${active ? 'bg-primary' : preset.className}`}
        style={{
          height: preset.thickness,
          scaleX,
          transformOrigin: side === 'left' ? 'left center' : 'right center',
          width: MAX_DASH_WIDTH,
        }}
      />
    </button>
  );
}

export default function ProximitySidebar({
  activeOffset = 0.4,
  className = '',
  side = 'left',
  sections,
}: ProximitySidebarProps) {
  const mouseY = useMotionValue(Infinity);
  const shouldReduceMotion = useReducedMotion();
  const dashRefs = useRef(new Map<string, HTMLButtonElement>());
  const pointerInside = useRef(false);
  const resetTimer = useRef<number | null>(null);
  const touchPointer = useRef<number | null>(null);
  const touchSelection = useRef<string | null>(null);
  const suppressClick = useRef(false);
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [detectedKinds, setDetectedKinds] = useState<Record<string, SectionKind>>({});
  const sectionIds = useMemo(() => sections.map(({ id }) => id).join('|'), [sections]);

  const registerDash = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) {
      dashRefs.current.set(id, node);
    } else {
      dashRefs.current.delete(id);
    }
  }, []);

  const setMouseToDash = useCallback((id?: string) => {
    if (!id) {
      mouseY.set(Infinity);
      return;
    }

    const node = dashRefs.current.get(id);
    if (!node) return;
    const rect = node.getBoundingClientRect();
    mouseY.set(rect.top + rect.height / 2);
  }, [mouseY]);

  const clearPendingReset = useCallback(() => {
    if (resetTimer.current === null) return;
    window.clearTimeout(resetTimer.current);
    resetTimer.current = null;
  }, []);

  const pulseDash = useCallback((id?: string) => {
    setMouseToDash(id);
    clearPendingReset();
    if (!id || pointerInside.current) return;
    resetTimer.current = window.setTimeout(() => {
      mouseY.set(Infinity);
      resetTimer.current = null;
    }, SCROLL_IDLE_RESET_DELAY);
  }, [clearPendingReset, mouseY, setMouseToDash]);

  const selectSection = useCallback((id: string) => {
    const element = getSectionElement(id);
    if (!element) return;

    element.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${id}`);
    setActiveId(id);
    pulseDash(id);
  }, [pulseDash, shouldReduceMotion]);

  useEffect(() => () => clearPendingReset(), [clearPendingReset]);

  useEffect(() => {
    const kinds = sections.reduce<Record<string, SectionKind>>((nextKinds, section) => {
      nextKinds[section.id] = section.kind || section.level
        ? getSectionKind(section)
        : getElementSectionKind(section.id) || getSectionKind(section);
      return nextKinds;
    }, {});
    setDetectedKinds(kinds);
  }, [sectionIds, sections]);

  useEffect(() => {
    if (!sections.length) return;

    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const anchorY = window.innerHeight * activeOffset;
      let nextActiveId = sections[0]?.id;
      let shortestDistance = Number.POSITIVE_INFINITY;

      for (const section of sections) {
        const element = getSectionElement(section.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const containsAnchor = rect.top <= anchorY && rect.bottom >= anchorY;
        const distance = containsAnchor
          ? 0
          : Math.min(Math.abs(rect.top - anchorY), Math.abs(rect.bottom - anchorY));

        if (distance < shortestDistance) {
          shortestDistance = distance;
          nextActiveId = section.id;
        }
      }

      setActiveId(nextActiveId);
      if (!pointerInside.current) pulseDash(nextActiveId);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActiveSection);
    };
    const scrollParents = new Set<EventTarget>([window]);

    for (const section of sections) {
      const element = getSectionElement(section.id);
      if (element) scrollParents.add(getScrollParent(element));
    }

    updateActiveSection();
    for (const parent of scrollParents) {
      parent.addEventListener('scroll', scheduleUpdate, { passive: true });
    }
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      for (const parent of scrollParents) parent.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [activeOffset, pulseDash, sectionIds, sections]);

  const previewTouchSection = (clientY: number) => {
    let nearestId: string | null = null;
    let nearestDistance = Infinity;
    for (const [id, node] of dashRefs.current) {
      const rect = node.getBoundingClientRect();
      const distance = Math.abs(clientY - (rect.top + rect.height / 2));
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestId = id;
      }
    }
    touchSelection.current = nearestId;
    setPreviewId(nearestId);
    mouseY.set(clientY);
  };

  return (
    <nav
      aria-label="Case study sections"
      className={`relative flex min-h-0 items-center ${
        side === 'left' ? 'justify-start' : 'justify-end'
      } ${className}`}
      onClickCapture={(event) => {
        if (!suppressClick.current) return;
        suppressClick.current = false;
        event.preventDefault();
        event.stopPropagation();
      }}
      onKeyDown={() => { suppressClick.current = false; }}
    >
      <div
        className={`flex touch-none flex-col rounded-l-lg bg-background/80 py-2 backdrop-blur-sm ${side === 'right' ? 'items-end' : 'items-start'}`}
        style={{ gap: 4 }}
        onPointerDown={(event) => {
          if (event.pointerType !== 'touch') {
            suppressClick.current = false;
            return;
          }
          touchPointer.current = event.pointerId;
          suppressClick.current = true;
          pointerInside.current = true;
          clearPendingReset();
          event.currentTarget.setPointerCapture(event.pointerId);
          previewTouchSection(event.clientY);
        }}
        onPointerMove={(event) => {
          if (event.pointerType === 'touch') {
            if (touchPointer.current === event.pointerId) previewTouchSection(event.clientY);
            return;
          }
          clearPendingReset();
          pointerInside.current = true;
          mouseY.set(event.clientY);
        }}
        onPointerUp={(event) => {
          if (touchPointer.current !== event.pointerId) return;
          touchPointer.current = null;
          pointerInside.current = false;
          setPreviewId(null);
          if (touchSelection.current) selectSection(touchSelection.current);
          touchSelection.current = null;
        }}
        onPointerCancel={(event) => {
          if (touchPointer.current !== event.pointerId) return;
          touchPointer.current = null;
          touchSelection.current = null;
          pointerInside.current = false;
          suppressClick.current = false;
          setPreviewId(null);
          mouseY.set(Infinity);
        }}
        onPointerLeave={() => {
          if (touchPointer.current !== null) return;
          pointerInside.current = false;
          mouseY.set(Infinity);
        }}
      >
        {sections.map((section) => (
          <Dash
            key={section.id}
            active={section.id === activeId}
            mouseY={mouseY}
            onSelect={selectSection}
            preview={section.id === previewId}
            registerDash={registerDash}
            section={section}
            sectionKind={detectedKinds[section.id] ?? getSectionKind(section)}
            side={side}
          />
        ))}
      </div>
    </nav>
  );
}
