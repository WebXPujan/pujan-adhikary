import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import ProjectPaper, { type PaperProject } from '@/components/ProjectPaper';
import './Projects.css';

const projects: PaperProject[] = [
  {
    year: 2021,
    period: '2021',
    title: 'DG Learning',
    category: 'EdTech · E-learning',
    summary: 'A more intuitive learning journey, from discovery to certification.',
    link: '/project/dg-learning',
    image: '/dg-case-study/banner.png',
    color: '#dce5d8',
  },
  {
    year: 2022,
    period: '2022 – 2024',
    title: 'Qeleo AI ecosystem',
    category: 'AI Product Design',
    summary: 'Four connected products for exploring and building with AI.',
    link: '/project/qeleo',
    image: '/qeleo-case-study/image8.png',
    color: '#dce3f3',
  },
  {
    year: 2024,
    period: '2024 – 2026',
    title: '7en.ai — Designing for Agentic AI',
    category: 'AI UX · Agentic AI',
    summary: 'Making multi-agent orchestration feel intuitive and controllable.',
    link: '/project/7en',
    image: '/7en-case-study/banner.png',
    color: '#e8dcd4',
  },
];

const firstYear = projects[0].year;
const lastYear = projects[projects.length - 1].year;
const timelineTicks = 36;
const clamp = (value: number) => Math.max(firstYear, Math.min(lastYear, value));

function viewAt(year: number) {
  for (let i = 0; i < projects.length - 1; i++) {
    if (year <= projects[i + 1].year) {
      const progress = (year - projects[i].year) / (projects[i + 1].year - projects[i].year);
      return progress < 0.5
        ? { index: i, crumple: progress * 2 }
        : { index: i + 1, crumple: (1 - progress) * 2 };
    }
  }
  return { index: projects.length - 1, crumple: 0 };
}

function positionAt(year: number) {
  for (let i = 0; i < projects.length - 1; i++) {
    if (year <= projects[i + 1].year) {
      return i + (year - projects[i].year) / (projects[i + 1].year - projects[i].year);
    }
  }
  return projects.length - 1;
}

function yearAt(position: number) {
  const clamped = Math.max(0, Math.min(projects.length - 1, position));
  const lower = Math.floor(clamped);
  if (lower === projects.length - 1) return lastYear;
  return projects[lower].year + (projects[lower + 1].year - projects[lower].year) * (clamped - lower);
}

export default function Projects() {
  const [year, setYear] = useState(lastYear);
  const [playing, setPlaying] = useState(false);
  const [intro, setIntro] = useState(0);
  const [hover, setHover] = useState<[number, number]>([-2, -2]);
  const reducedMotion = useReducedMotion();
  const yearRef = useRef(lastYear);
  const playingRef = useRef(false);
  const tween = useRef<gsap.core.Tween | null>(null);
  const timer = useRef<gsap.core.Tween | null>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gesture = useRef<{ id: number; x: number; y: number; year: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const audioContext = useRef<AudioContext | null>(null);
  const dragTick = useRef<number | null>(null);
  const lastTickTime = useRef(0);
  const { index, crumple } = viewAt(year);
  const project = projects[index];

  const prepareAudio = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) {
        console.warn('Timeline sound is unavailable in this browser.');
        return;
      }
      if (!audioContext.current || audioContext.current.state === 'closed') {
        audioContext.current = new AudioContextClass();
      }
      if (audioContext.current.state === 'suspended') {
        void audioContext.current.resume().catch(error => console.error('Could not start timeline sound:', error));
      }
    } catch (error) {
      console.error('Could not initialize timeline sound:', error);
    }
  };
  const tick = () => {
    const context = audioContext.current;
    if (!context || context.state !== 'running' || performance.now() - lastTickTime.current < 30) return;
    lastTickTime.current = performance.now();
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(1200, now);
    oscillator.frequency.exponentialRampToValueAtTime(650, now + 0.02);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.025);
  };

  const updateYear = useCallback((value: number) => {
    yearRef.current = clamp(value);
    setYear(yearRef.current);
  }, []);
  const stopPlaying = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    timer.current?.kill();
    timer.current = null;
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current);
    scrollTimer.current = null;
  }, []);
  const moveTo = useCallback((target: number, done?: () => void) => {
    tween.current?.kill();
    const state = { year: yearRef.current };
    if (reducedMotion || Math.abs(target - state.year) < 0.001) {
      updateYear(target);
      done?.();
      return;
    }
    tween.current = gsap.to(state, {
      year: target,
      duration: 1.05,
      ease: 'power2.inOut',
      onUpdate: () => updateYear(state.year),
      onComplete: done,
    });
  }, [reducedMotion, updateYear]);
  const select = (next: number) => {
    stopPlaying();
    moveTo(projects[Math.max(0, Math.min(projects.length - 1, next))].year);
  };
  const snap = useCallback(() => moveTo(projects[viewAt(yearRef.current).index].year), [moveTo]);
  const playStep = () => {
    if (!playingRef.current) return;
    const current = viewAt(yearRef.current).index;
    if (current >= projects.length - 1) {
      stopPlaying();
      return;
    }
    moveTo(projects[current + 1].year, () => {
      if (!playingRef.current) return;
      if (viewAt(yearRef.current).index === projects.length - 1) stopPlaying();
      else timer.current = gsap.delayedCall(1.15, playStep);
    });
  };
  const togglePlay = () => {
    if (playingRef.current) {
      stopPlaying();
      tween.current?.kill();
      snap();
      return;
    }
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current);
    scrollTimer.current = null;
    playingRef.current = true;
    setPlaying(true);
    if (index === projects.length - 1) {
      moveTo(firstYear, () => { timer.current = gsap.delayedCall(1.15, playStep); });
    } else playStep();
  };

  useEffect(() => {
    if (reducedMotion) return;
    const state = { value: 1 };
    setIntro(1);
    const entrance = gsap.to(state, {
      value: 0,
      duration: 1.4,
      ease: 'power3.out',
      delay: 0.25,
      onUpdate: () => setIntro(state.value),
    });
    return () => { entrance.kill(); };
  }, [reducedMotion]);

  useEffect(() => () => {
    tween.current?.kill();
    timer.current?.kill();
    if (scrollTimer.current !== null) clearTimeout(scrollTimer.current);
    if (audioContext.current && audioContext.current.state !== 'closed') {
      void audioContext.current.close().catch(error => console.error('Could not close timeline sound:', error));
      audioContext.current = null;
    }
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px) and (any-pointer: fine)');
    const onWheel = (event: WheelEvent) => {
      if (!desktop.matches || window.scrollY > 0 || event.defaultPrevented || event.ctrlKey || event.metaKey) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!delta) return;
      const pixels = delta * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1);
      const next = yearAt(positionAt(yearRef.current) - pixels / 160);
      if (next === yearRef.current) return;
      event.preventDefault();
      stopPlaying();
      tween.current?.kill();
      updateYear(next);
      scrollTimer.current = setTimeout(() => {
        scrollTimer.current = null;
        snap();
      }, 180);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (scrollTimer.current !== null) clearTimeout(scrollTimer.current);
      scrollTimer.current = null;
    };
  }, [snap, stopPlaying, updateYear]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next += 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next -= 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;
    else return;
    event.preventDefault();
    select(next);
  };
  const onPosterMove = (event: PointerEvent<HTMLButtonElement>) => {
    const start = gesture.current;
    if (!start) {
      if (event.pointerType === 'mouse') {
        const bounds = event.currentTarget.getBoundingClientRect();
        const paperWidth = Math.min(bounds.width * 0.82, bounds.height * 0.75 / 1.25);
        setHover([(event.clientX - bounds.left - bounds.width / 2) / paperWidth, -(event.clientY - bounds.top - bounds.height / 2) / paperWidth]);
      }
      return;
    }
    if (start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      start.moved = true;
      stopPlaying();
      tween.current?.kill();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (start.moved) {
      const origin = viewAt(start.year).index;
      const min = projects[Math.max(0, origin - 1)].year;
      const max = projects[Math.min(projects.length - 1, origin + 1)].year;
      updateYear(Math.max(min, Math.min(max, start.year - dx / event.currentTarget.clientWidth * (lastYear - firstYear))));
    }
  };

  return (
    <div className="projects-page bg-background text-foreground">
      <NavBarDemo />
      <main className="projects-experience">
        <h1 className="sr-only">Projects</h1>

        <section className="projects-showcase" aria-label="Projects timeline">
          <div className="project-paper-stage">
            <div className="project-paper__shadow" style={{ transform: `translate(-50%, -50%) scale(${1 - Math.max(crumple, intro) * 0.45})` }} aria-hidden="true" />
            <ProjectPaper projects={projects} index={index} crumple={reducedMotion ? 0 : Math.max(crumple, intro)} hover={hover} />
            <button
              type="button"
              className="project-paper__hit"
              aria-label={`${project.title}. Swipe or click for the next project.`}
              onPointerDown={(event) => {
                if (event.button !== 0) return;
                if (scrollTimer.current !== null) clearTimeout(scrollTimer.current);
                scrollTimer.current = null;
                suppressClick.current = false;
                gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, year: yearRef.current, moved: false };
              }}
              onPointerMove={onPosterMove}
              onPointerLeave={() => setHover([-2, -2])}
              onPointerUp={(event) => {
                const start = gesture.current;
                if (!start || start.id !== event.pointerId) return;
                gesture.current = null;
                if (start.moved) {
                  suppressClick.current = true;
                  snap();
                }
              }}
              onPointerCancel={() => { gesture.current = null; snap(); }}
              onClick={() => {
                if (suppressClick.current) { suppressClick.current = false; return; }
                select(index === projects.length - 1 ? 0 : index + 1);
              }}
            />
          </div>

          <div className="projects-meta" aria-live="polite" aria-atomic="true">
            <span className="projects-meta__pill">{project.period} · {project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <Link to={project.link}>View case study <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>

          <div className="project-timeline">
            <div className="project-timeline__track">
              <div className="project-timeline__ticks" aria-hidden="true">
                {Array.from({ length: timelineTicks + 1 }, (_, i) => {
                  const position = i / timelineTicks;
                  const current = (year - firstYear) / (lastYear - firstYear);
                  const proximity = Math.exp(-Math.pow((position - current) * 11, 2));
                  return <span key={i} style={{ height: `${8 + proximity * 21 + (i % 6 === 0 ? 6 : 0)}px`, opacity: 0.3 + proximity * 0.65 }} />;
                })}
              </div>
              <div className="project-timeline__knob" style={{ left: `${(year - firstYear) / (lastYear - firstYear) * 100}%` }} aria-hidden="true"><span>◀ ▶</span></div>
              <input
                type="range"
                min={firstYear}
                max={lastYear}
                step="0.01"
                value={year}
                aria-label="Project timeline"
                aria-valuetext={`${project.period}: ${project.title}`}
                onPointerDown={(event) => {
                  if (event.button !== 0) return;
                  stopPlaying();
                  tween.current?.kill();
                  dragTick.current = Math.round((yearRef.current - firstYear) / (lastYear - firstYear) * timelineTicks);
                  prepareAudio();
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (dragTick.current !== null) {
                    const nextTick = Math.round((next - firstYear) / (lastYear - firstYear) * timelineTicks);
                    if (nextTick !== dragTick.current) {
                      dragTick.current = nextTick;
                      tick();
                    }
                  }
                  updateYear(next);
                }}
                onPointerUp={() => { dragTick.current = null; snap(); }}
                onPointerCancel={() => { dragTick.current = null; snap(); }}
                onBlur={() => { dragTick.current = null; snap(); }}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="project-timeline__labels">
              {projects.map((item, i) => (
                <button key={item.link} type="button" onClick={() => select(i)} aria-current={index === i ? 'true' : undefined} style={{ left: `${(item.year - firstYear) / (lastYear - firstYear) * 100}%` }}>
                  {item.year}
                </button>
              ))}
            </div>
          </div>

          {/* <div className="projects-controls">
            <button type="button" onClick={togglePlay} className="projects-controls__play">
              {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
              {playing ? 'Pause' : index === projects.length - 1 ? 'Play from the beginning' : 'Play projects'}
            </button>
            <span className="projects-controls__hint">Scroll through projects · continue for footer</span>
            <div className="projects-controls__arrows">
              <button type="button" onClick={() => select(index - 1)} disabled={index === 0} aria-label="Previous project"><ArrowLeft size={16} /></button>
              <button type="button" onClick={() => select(index + 1)} disabled={index === projects.length - 1} aria-label="Next project"><ArrowRight size={16} /></button>
            </div>
          </div> */}
        </section>
      </main>
      <Footer />
    </div>
  );
}
