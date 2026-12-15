"use client";

/*
 * Closing scene, ported from floo.design: a field of work tiles on the inside of a slowly
 * turning sphere, with a "Let's build yours" call to action.
 * Based on the Marquee portfolio by Andrii Boichuk.
 * Â© 2026 Andrii Boichuk Â· https://aboichuk.com Â· Code: MIT License, keep this notice
 * (https://aboichuk.com/privacy/#license) Â· ref ab-fbf82ebd
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type ClosingTile = { src: string; video?: string; title?: string; tag?: string; experiment?: any };

export type ClosingTilesProps = {
  title?: string;
  ctaLabel?: string;
  ctaSub?: string;
  href?: string;
  onCtaClick?: () => void;
  onTileClick?: (experiment: any) => void;
  /** Avatar inside the button: an image URL or any node. */
  avatar?: ReactNode;
  tiles?: ClosingTile[];
  /** Turning speed; 1.3 is the original. */
  speed?: number;
  /** Speed multiplier while the pointer is on the button. */
  boost?: number;
  /** Rows of tiles across the view (more rows, smaller tiles). */
  rows?: number;
  /** Field of view in degrees. */
  fov?: number;
  /** How much of each cell a tile fills (0.4 to 0.9). */
  fill?: number;
  /** Mix tile order independently in each row. */
  shuffleTiles?: boolean;
  /** Smooth the sphere's response to pointer movement. */
  smoothDrag?: boolean;
  /** Scene background. */
  background?: string;
  /** Section height, any CSS length. */
  height?: string;
  className?: string;
};

// Work tiles: floo.design shots. Add `title` and `tag` to show a caption when a tile is opened.
export const CLOSING_TILES: ClosingTile[] = [
  { src: "https://cdn.21st.dev/assets/mirror/30/30553e75bffdba3e04bfddae9195bf5b5854ada404db645a8441e651c9955c0f.webp" },
  { src: "https://cdn.21st.dev/assets/mirror/6d/6df651c6b211688ff468f22e38dc8dac70f20e606eb2dea5a2bdd220f28294ec.webp" }
];

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;
const clamp = (a: number, v: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp(0, (v - a) / (b - a), 1);
  return t * t * (3 - 2 * t);
};

type Rect = { x0: number; y0: number; x1: number; y1: number };
type Layout = { F: number; w: number; h: number; W: number; H: number; safe: Rect; lat: number[]; lon: number[]; img: number[] };

// Same grid as the original: a chessboard of cells on a sphere around the camera.
function layout(W: number, H: number, safe: Rect, rows: number, fov: number, fill: number, nImg: number, shuffleTiles: boolean): Layout {
  const F = Math.max(W, H * 1.2, 560) / 2 / Math.tan(clamp(25, fov, 65) * RAD);
  const span = 2 * Math.atan(Math.sqrt(W * H) / 2 / F);
  const l = clamp(0.7, Math.sqrt(W * H) / 1138, 1);
  const d = (span / clamp(2, rows * l, 16)) * 1.06;
  const c = clamp(0.4, fill, 0.9);
  const u = (safe.y1 - safe.y0) / 2;
  const p = Math.max(8, H / 2 - u);
  const big = F * d * c > 0.75 * p;
  const m = big ? Math.max(d, Math.atan((u + p / 2) / F)) : d;
  const h = big ? Math.min(0.6 * p, F * m * c) : F * m * c;
  const w = (h * 4) / 3;
  const I = Math.min(
    Math.floor((72 * RAD) / m),
    Math.max(1, Math.ceil((Math.atan((H / 2 + Math.abs(safe.y0 + safe.y1) / 2) / F) + h / F / 2) / m - 1e-9) - 1),
  );
  const B = Math.cos(Math.min(I * m + h / F / 2, Math.PI / 2 - 0.01));
  const D = 2 * Math.max(1, Math.floor((Math.PI * B) / ((m * 4) / 3)));
  const j = TAU / D;
  const lat: number[] = [];
  const lon: number[] = [];
  const img: number[] = [];
  for (let V = -I; V <= I; V++) {
    const order = shuffleTiles ? Array.from({ length: nImg }, (_, index) => index) : [];
    let seed = Math.imul(V + I + 1, 2654435761) >>> 0;
    for (let index = order.length - 1; index > 0; index--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const other = Math.floor((seed / 4294967296) * (index + 1));
      [order[index], order[other]] = [order[other], order[index]];
    }
    for (let L = V & 1; L < D; L += 2) {
      lat.push(V * m);
      lon.push(L * j);
      img.push(shuffleTiles ? order[(L >> 1) % nImg] : (((L >> 1) + (V + I) * 5) % nImg + nImg) % nImg);
    }
  }
  return { F, w, h, W, H, safe, lat, lon, img };
}

// Projected look of one tile: visible or not, and how washed out (near the copy, at the edges).
function wash(o: Layout, lat: number, lon: number) {
  const { F, w, h, W, H, safe } = o;
  const cl = Math.cos(lat);
  const sl = Math.sin(lat);
  const co = Math.cos(lon);
  const so = Math.sin(lon);
  const ctr = [F * cl * so, F * sl, F * cl * co];
  const ex = [co, 0, -so];
  const ey = [-sl * so, cl, -sl * co];
  const xs: number[] = [];
  const ys: number[] = [];
  for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const z = ctr[2] + (a * w * ex[2] + b * h * ey[2]) / 2;
    if (z < 0.15 * F) return 1;
    xs.push((F * (ctr[0] + (a * w * ex[0] + b * h * ey[0]) / 2)) / z);
    ys.push((-F * (ctr[1] + (a * w * ex[1] + b * h * ey[1]) / 2)) / z);
  }
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  if (x0 > W / 2 || x1 < -W / 2 || y0 > H / 2 || y1 < -H / 2) return 1;
  const A = cl * co;
  const mx = (F * cl * so) / A;
  const my = (-F * sl) / A;
  const k = 1.08;
  const bx0 = mx + (x0 - mx) * k;
  const bx1 = mx + (x1 - mx) * k;
  const by0 = my + (y0 - my) * k;
  const by1 = my + (y1 - my) * k;
  const ft = Math.max(
    smooth(0, 1.5 * w, Math.max(safe.x0 - 2 - bx1, bx0 - safe.x1 - 2)),
    smooth(0, 0.15 * h, Math.max(safe.y0 - 2 - by1, by0 - safe.y1 - 2)),
  );
  const X = 0.34 * smooth(0.7, 1.3, Math.hypot(mx / (W / 2), my / (H / 2)));
  const facing = cl * co - (w * Math.abs(so) + h * Math.abs(sl * co)) / 2 / F;
  return 1 - (1 - X) * ft * smooth(0.15, 0.32, facing);
}

const FLOO_MARK = (
  <svg viewBox="0 0 96 96" className="size-full" aria-hidden="true">
    <rect width="96" height="96" fill="#16161a" />
    <g transform="translate(22.4 22.4) scale(2.13)">
      <path
        fill="#fff"
        d="M10.94 19.31C10.67 19.27 10.4 19.05 10.31 18.81C10.27 18.7 10.27 18.57 10.26 16.59C10.25 14.3 10.26 14.41 10.12 14.3C9.95 14.17 9.79 14.18 9.49 14.36C9.18 14.54 8.71 14.77 8.49 14.84C7.94 15.02 7.7 15.04 6.47 15.03L5.46 15.02L5.31 14.96C5.15 14.88 4.99 14.72 4.91 14.56C4.86 14.45 4.86 14.42 4.85 13.63C4.84 12.68 4.85 12.62 5.02 12.41C5.1 12.31 5.16 12.26 5.3 12.19L5.48 12.1L6.55 12.09C7.47 12.08 7.64 12.07 7.76 12.04C8.19 11.91 8.59 11.59 8.77 11.23C8.89 10.98 8.9 10.93 8.92 9.98C8.94 9.04 8.96 8.85 9.07 8.39C9.57 6.42 11.37 4.9 13.55 4.6C13.92 4.55 14.81 4.55 15.09 4.59C15.61 4.67 15.74 4.71 16.14 4.88C16.66 5.1 17.03 5.4 17.34 5.86C17.55 6.18 17.65 6.41 17.76 6.86C17.9 7.4 17.9 7.17 17.9 11.95L17.9 18.73C17.9 19.05 17.63 19.31 17.3 19.31C17.04 19.28 16.78 19.23 16.53 19.15C15.45 18.8 14.78 18.01 14.58 16.85C14.55 16.63 14.54 16.29 14.53 12.39L14.52 8.17L14.47 8.06C14.4 7.91 14.21 7.74 14.08 7.69C13.7 7.56 13.17 7.67 12.79 7.96C12.53 8.16 12.35 8.44 12.25 8.81C12.18 9.06 12.18 9.69 12.24 9.94C12.33 10.3 12.45 10.65 12.61 10.94C12.69 11.11 12.84 11.4 12.93 11.57C13.02 11.75 13.16 12.06 13.24 12.26C13.45 12.79 13.53 13.11 13.61 13.68C13.64 13.91 13.64 18.66 13.61 18.78C13.58 18.9 13.46 19.07 13.36 19.14C13.14 19.28 13.11 19.3 12.87 19.32C12.58 19.34 11.08 19.34 10.94 19.31Z"
      />
    </g>
  </svg>
);

function MeetIcon() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 176 138" fill="none" className="h-auto w-[.9em] flex-none" aria-hidden="true">
      <path fill={`url(#${id}a)`} d="M102.015 81.88c-6.829-4.718-6.921-14.778-.179-19.62L157 22.643c7.94-5.701 19-.038 19 9.737v77.755c0 9.675-10.861 15.359-18.821 9.859Z" />
      <path fill={`url(#${id}b)`} d="M0 44C0 19.7 19.7 0 44 0h64c11.046 0 20 8.954 20 20v98c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20Z" />
      <mask id={`${id}e`} width="129" height="138" x="8" y="27" maskUnits="userSpaceOnUse">
        <path fill="#fff" d="M8 71c0-24.3 19.7-44 44-44h64c11.046 0 20 8.954 20 20v98c0 11.046-8.954 20-20 20H28c-11.046 0-20-8.954-20-20Z" />
      </mask>
      <g filter={`url(#${id}c)`} mask={`url(#${id}e)`} transform="translate(-8 -27)">
        <path fill={`url(#${id}f)`} d="M73.906 99.198 183.906 36v124Z" />
      </g>
      <circle cx="30" cy="108" r="14" fill="#fff" />
      <defs>
        <linearGradient id={`${id}a`} x1="128.8" x2="227.2" y1="104.44" y2="104.44" gradientUnits="userSpaceOnUse" gradientTransform="translate(-8 -27)">
          <stop stopColor="#f6a100" />
          <stop offset="1" stopColor="#ffbe00" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="136.22" x2="78.5" y1="91.32" y2="91.19" gradientUnits="userSpaceOnUse">
          <stop offset=".15" stopColor="#ffb5e8" />
          <stop offset="1" stopColor="#ffdbf5" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}b`} cx="0" cy="0" r="1" gradientTransform="matrix(-159.725 0 0 -135.852 152.325 69)" gradientUnits="userSpaceOnUse">
          <stop offset=".15" stopColor="#ffe921" />
          <stop offset="1" stopColor="#fec700" />
        </radialGradient>
        <filter id={`${id}c`} width="166" height="180" x="45.91" y="8" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
    </svg>
  );
}

// Button light: palette (page, two greys, white), timing and lens from floo.design.
const FX = { colors: ["#ffffff", "#eceef3", "#d8dbe3", "#ffffff"], speed: 1, boost: 4, scale: 0.4, intensity: 1, rim: 1, lens: 1.4, follow: 8, fill: 0.6 };
const FX_SHADER = `precision mediump float;
uniform vec2 R,Q,E;uniform vec3 A,B,C,D;uniform float T,H,K,M,P,S,I,Z,W,L,O,X;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return .5*n(p)+.25*n(p*2.)+.125*n(p*4.)+.0625*n(p*8.);}
void main(){
float a=R.x/R.y,t=T,r=O;
vec2 u=gl_FragCoord.xy/R,p=(2.*gl_FragCoord.xy-R)/R.y,d=abs(p)-vec2(a-r,1.-r);
float e=clamp(r-length(max(d,0.))-min(max(d.x,d.y),0.),0.,1.);
vec2 q=p*S;
for(float j=2.;j<5.;j++)q+=.6*sin(q.yx*j*2.5+t*vec2(1.,-.7)+j*vec2(1.7,2.9))/j;
float v0=.5+.5*sin(length(q)*2.4-t*.4);
vec2 w=u*vec2(2.,1.)*2.;
float n1=fb(w+t*.5),n2=fb(w+n1+vec2(t,t*1.2)*.5),b=smoothstep(.2,1.,u.x);
float e2=abs(e-X),fo=X>0.?smoothstep(0.,X,e):1.;
float rim=smoothstep((mix(.15,.35,n2)*mix(1.,1.4,H)+K*.15)*W,0.,e2)*mix(.6,1.5,b)*fo;
float sp=smoothstep(.03,0.,abs(e-X-.12+n1*.08))*mix(.5,2.,b)*W;
float l=smoothstep(L,0.,length(p-Q)),k=smoothstep(L*2.5,0.,length(p-Q));
vec3 c=mix(mix(A,B,smoothstep(.65,0.,u.y)),C,smoothstep(.15,.95,v0)*l*I*mix(.6,1.,H))-(A-C)*rim*(.15+.6*k)+D*sp*.2*k;
c+=C*K*exp(-length(u-.5)*6.)*.6;
gl_FragColor=vec4(c,1.);}`;

const FONTS = `@font-face{font-family:"DM Sans Variable";font-style:normal;font-display:swap;font-weight:100 1000;src:url(https://cdn.21st.dev/assets/mirror/ca/ca72d2bcea8f4daa783dbdfa2d9b46068c3ce38168e05918fb867aa453b4f890.woff2) format("woff2-variations")}
@font-face{font-family:"DM Mono";font-style:normal;font-display:swap;font-weight:400;src:url(https://cdn.21st.dev/assets/mirror/e1/e1896b13b2b1bb112fac2f9571bd6c40e118746e77a4511edbf43fbb41bf3e1e.woff2) format("woff2")}
`;

const CSS = `
.ct-btn{--h:min(clamp(80px,calc(3vw + 52px),116px),calc((100vw - 40px) / 4.5));--a:#fff;--b:#f3f4f7;height:var(--h);padding:0 calc(var(--h) * .515 - 8px) 0 8px;gap:16px;
background:linear-gradient(180deg,var(--a) 0%,var(--a) 35%,var(--b) 100%);box-shadow:inset 0 1px #ffffffe6,inset 0 -3px 8px -2px #1416281a,0 12px 32px -12px #0009;
transition:background-color .28s cubic-bezier(.4,0,.2,1),box-shadow .28s cubic-bezier(.4,0,.2,1),transform .28s cubic-bezier(.4,0,.2,1),--a .28s cubic-bezier(.4,0,.2,1),--b .28s cubic-bezier(.4,0,.2,1);-webkit-tap-highlight-color:transparent;user-select:none}
.ct-btn:hover{--a:#e8eaf0;--b:#dfe2ea}
.ct-btn:active{transform:scale(.97);transition-duration:.12s}
.ct-btn:focus-visible{outline:2px solid #16161a;outline-offset:3px}
.ct-btn:after{content:"";position:absolute;inset:0;z-index:1;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px #ffffffe6,inset 0 -3px 8px -2px #1416281a}
.ct-btn>:not(.ct-fx){position:relative;z-index:2}
.ct-fx{position:absolute;inset:0;z-index:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .4s cubic-bezier(.22,1,.36,1)}
.ct-btn.is-gl .ct-fx{opacity:1}
.ct-btn .ct-av{width:calc(var(--h) - 16px);height:calc(var(--h) - 16px);border:calc(var(--h) * .035) solid #e8eaf0;box-shadow:0 1px 3px #1416282e}
.ct-btn .ct-lab{font:500 round(calc(var(--h) * .27),1px)/1.25 "DM Sans Variable","DM Sans",ui-sans-serif,system-ui,sans-serif;letter-spacing:-.02em;color:#101013}
.ct-btn .ct-sub{font:400 min(16px,round(calc(var(--h) * .18),1px))/1.25 "DM Mono",ui-monospace,monospace;color:#5a5c75}
@property --a{syntax:"<color>";inherits:true;initial-value:#fff}
@property --b{syntax:"<color>";inherits:true;initial-value:#f3f4f7}
.ct-tile{position:absolute;overflow:hidden;border-radius:6px;background:#111;backface-visibility:hidden;will-change:transform,opacity}
.ct-tile img,.ct-tile video{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none}
@keyframes ct-in{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
`;

export function ClosingTiles({
  title = "Letâ€™s build yours",
  ctaLabel = "Book a call",
  ctaSub = "One call, a clear next step",
  href = "#",
  onCtaClick,
  onTileClick,
  avatar,
  tiles = CLOSING_TILES,
  speed = 1.3,
  boost = 2.5,
  rows = 10,
  fov = 47,
  fill = 0.9,
  shuffleTiles = false,
  smoothDrag = false,
  background = "#050505",
  height = "100svh",
  className = "",
}: ClosingTilesProps) {
  const rootRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const tileEls = useRef<(HTMLDivElement | null)[]>([]);
  const [lay, setLay] = useState<Layout | null>(null);
  const [focus, setFocus] = useState(-1);
  const live = useRef({ speed, boost, focus: -1, hot: false });
  live.current.speed = speed;
  live.current.boost = boost;
  live.current.focus = focus;

  // Lay out the grid from the section size and where the copy sits.
  useEffect(() => {
    const root = rootRef.current;
    const copy = copyRef.current;
    if (!root || !copy || !tiles.length) return;
    const run = () => {
      const r = root.getBoundingClientRect();
      const c = copy.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const mg = r.width < 768 ? 32 / 3 : 16;
      const safe = { x0: c.left - cx - mg, y0: c.top - cy - mg, x1: c.right - cx + mg, y1: c.bottom - cy + mg };
      setLay(layout(r.width, r.height, safe, rows, fov, fill, tiles.length, shuffleTiles));
    };
    run();
    const ro = new ResizeObserver(run);
    ro.observe(root);
    ro.observe(copy);
    return () => ro.disconnect();
  }, [rows, fov, fill, tiles.length, shuffleTiles]);

  // Turn the sphere: autoplay spin, drag with inertia, boost while the button is hovered.
  useEffect(() => {
    const field = fieldRef.current;
    if (!lay || !field) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    let drag = 0;
    let targetDrag = 0;
    let vel = 0;
    let rate = reduce ? 1 : live.current.boost;
    let last = performance.now();
    let raf = 0;
    let down: { x: number; id: number; moved: boolean; lastMove: number; velocity: number } | null = null;

    const frame = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      const target = live.current.hot ? live.current.boost : 1;
      rate += (target - rate) * (1 - Math.exp(-dt / (target > rate ? 0.23 : 1.17)));
      if (!reduce && !down && live.current.focus < 0) t += dt * live.current.speed * rate;
      if (!down) {
        const decay = Math.exp(-5 * dt);
        targetDrag += vel * (1 - decay) / 5;
        vel *= decay;
      }
      drag = smoothDrag && !reduce
        ? drag + (targetDrag - drag) * (1 - Math.exp(-dt / 0.04))
        : targetDrag;
      for (let i = 0; i < lay.lat.length; i++) {
        const el = tileEls.current[i];
        if (!el) continue;
        let lon = (lay.lon[i] + 4 * RAD * t + drag) % TAU;
        if (lon < 0) lon += TAU;
        if (lon > Math.PI) lon -= TAU;
        const lat = lay.lat[i];
        const wsh = Math.abs(lon) > 1.45 ? 1 : wash(lay, lat, lon);
        if (wsh >= 0.995) {
          if (el.style.visibility !== "hidden") {
            el.style.visibility = "hidden";
            el.querySelector("video")?.pause();
          }
          continue;
        }
        if (el.style.visibility === "hidden") {
          el.style.visibility = "visible";
          const video = el.querySelector("video");
          if (video) {
            video.play().catch((error: unknown) => {
              if (!(error instanceof DOMException && error.name === "AbortError")) {
                console.error("Could not play sphere tile video:", error);
              }
            });
          }
        }
        el.style.opacity = (1 - wsh).toFixed(3);
        el.style.pointerEvents = wsh > 0.6 ? "none" : "auto";
        el.style.transform = `translateZ(${lay.F}px) rotateY(${-lon}rad) rotateX(${-lat}rad) translateZ(${-lay.F}px)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = { x: e.clientX, id: e.pointerId, moved: false, lastMove: e.timeStamp, velocity: 0 };
      vel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x;
      if (!down.moved && Math.abs(dx) < 4) return;
      if (!down.moved) {
        down.moved = true;
        field.setPointerCapture(e.pointerId);
        field.style.cursor = "grabbing";
      }
      const elapsed = Math.max((e.timeStamp - down.lastMove) / 1000, 1 / 120);
      down.velocity = clamp(-2.5, (dx / lay.F) / elapsed, 2.5);
      down.x = e.clientX;
      down.lastMove = e.timeStamp;
      targetDrag += dx / lay.F;
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const moved = down.moved;
      vel = !reduce && moved && e.type === "pointerup" && e.timeStamp - down.lastMove < 100
        ? down.velocity
        : 0;
      down = null;
      field.style.cursor = "";
      if (field.hasPointerCapture(e.pointerId)) field.releasePointerCapture(e.pointerId);
      if (!moved) {
        const hit = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest("[data-tile]");
        if (hit && field.contains(hit)) {
          // Only show internal preview if onTileClick is not provided
          if (!onTileClick) {
            setFocus(Number((hit as HTMLElement).dataset.tile));
          }
        }
      }
    };
    field.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      field.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [lay, smoothDrag]);

  useEffect(() => {
    if (focus < 0) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFocus(-1);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focus]);

  // The button's WebGL hover light, ported from floo.design (mode 3, light palette).
  useEffect(() => {
    const el = btnRef.current, cv = fxRef.current;
    if (!el || !cv) return;
    const enter = () => (live.current.hot = true);
    const leave = () => (live.current.hot = false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focus", enter);
    el.addEventListener("blur", leave);
    const off = () => {
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focus", enter);
      el.removeEventListener("blur", leave);
    };
    if (matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return off;
    const gl = cv.getContext("webgl", { antialias: false, depth: false, alpha: false });
    if (!gl) return off;
    const sh = (type: number, src: string) => {
      const x = gl.createShader(type)!;
      gl.shaderSource(x, src);
      gl.compileShader(x);
      return x;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FX_SHADER));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return off;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U: Record<string, WebGLUniformLocation | null> = {};
    for (const c of "RQEABCDTHKMPSIZWLOX") U[c] = gl.getUniformLocation(prog, c);
    const cols = FX.colors.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(1 + i, 3 + i), 16) / 255));
    const s = { t: Math.random() * 20, h: 0, k: 0, p: 0, x: 0, y: 0, tx: 0, ty: 0, ex: 0, ey: 0 };
    const at = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return [((e.clientX - r.left) / r.height) * 2 - r.width / r.height, 1 - ((e.clientY - r.top) / r.height) * 2];
    };
    const penter = (e: PointerEvent) => {
      [s.tx, s.ty] = at(e);
      if (s.p < 0.01) [s.ex, s.ey] = at(e);
    };
    const pmove = (e: PointerEvent) => ([s.tx, s.ty] = at(e));
    const pdown = () => (s.k = 1);
    el.addEventListener("pointerenter", penter);
    el.addEventListener("pointermove", pmove);
    el.addEventListener("pointerdown", pdown);
    let raf = 0, last = 0, on = false;
    const frame = (now: number) => {
      const o = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(el.clientWidth * dpr), h = Math.round(el.clientHeight * dpr);
      if (w && h) {
        const hot = el.matches(":hover, :focus-visible") ? 1 : 0;
        s.h += (hot - s.h) * (1 - Math.exp(-o * 8));
        s.k *= Math.exp(-o * 4);
        s.t += o * FX.speed * (1 + (FX.boost - 1) * s.h);
        if (!el.matches(":hover")) {
          s.tx = hot ? 0 : Math.sin(s.t * 0.6) * (w / h - 1) * 0.8;
          s.ty = hot ? 0 : Math.cos(s.t * 0.45) * 0.35;
          if (hot && s.p < 0.01) s.ex = s.ey = 0;
        }
        const f = 1 - Math.exp(-o * FX.follow);
        s.x += (s.tx - s.x) * f;
        s.y += (s.ty - s.y) * f;
        s.p = Math.min(1, Math.max(0, s.p + (hot ? o : -o * 1.6) / FX.fill));
        if (cv.width !== w || cv.height !== h) {
          cv.width = w;
          cv.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.uniform2f(U.R, w, h);
        gl.uniform2f(U.Q, s.x, s.y);
        gl.uniform2f(U.E, s.ex, s.ey);
        "ABCD".split("").forEach((c, m) => gl.uniform3f(U[c], cols[m][0], cols[m][1], cols[m][2]));
        const v = [s.t, s.h, s.k, 3, s.p * s.p * (3 - 2 * s.p), FX.scale, FX.intensity, 0, FX.rim, FX.lens, 1, 0];
        [..."THKMPSIZWLOX"].forEach((c, m) => gl.uniform1f(U[c], v[m]));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        el.classList.add("is-gl");
      }
      raf = on ? requestAnimationFrame(frame) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      off();
      el.removeEventListener("pointerenter", penter);
      el.removeEventListener("pointermove", pmove);
      el.removeEventListener("pointerdown", pdown);
      el.classList.remove("is-gl");
    };
  }, []);

  const focused = focus >= 0 && lay ? tiles[lay.img[focus]] : null;

  return (
    <section
      ref={rootRef}
      className={`relative flex min-h-[560px] w-full items-center justify-center overflow-hidden px-5 text-white ${className}`}
      style={{ height, background, fontFamily: '"DM Sans Variable","DM Sans",ui-sans-serif,system-ui,sans-serif' }}
    >
      <style>{FONTS + CSS}</style>

      <div
        ref={fieldRef}
        className="absolute inset-0 cursor-grab touch-pan-y select-none transition-opacity duration-700"
        style={{ perspective: lay ? `${lay.F}px` : undefined, opacity: lay ? 1 : 0, zIndex: focused ? 4 : 1 }}
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {lay?.lat.map((_, i) => {
            const tile = tiles[lay.img[i]];
            return (
              <div
                key={i}
                ref={(el) => {
                  tileEls.current[i] = el;
                }}
                data-tile={i}
                className="ct-tile"
                onClick={() => onTileClick?.(tile.experiment)}
                style={{ width: lay.w, height: lay.h, left: -lay.w / 2, top: -lay.h / 2, visibility: "hidden", cursor: "pointer" }}
              >
                {tile.video ? (
                  <video src={tile.video} poster={tile.src || undefined} preload="none" muted loop playsInline />
                ) : (
                  <img src={tile.src} alt="" draggable={false} decoding="async" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {focused && (
        <div
          className="absolute inset-0 z-[5] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-black/70 p-6 backdrop-blur-[2px]"
          onClick={() => setFocus(-1)}
          role="dialog"
          aria-label={focused.title || "Work preview"}
        >
          {focused.video ? (
            <video
              src={focused.video}
              poster={focused.src || undefined}
              aria-label={focused.title || "Work preview"}
              className="w-[min(720px,86vw)] rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)]"
              style={{ animation: "ct-in .42s cubic-bezier(.22,1,.36,1) both" }}
              autoPlay muted loop playsInline
            />
          ) : (
            <img
              src={focused.src}
              alt={focused.title || ""}
              className="w-[min(720px,86vw)] rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)]"
              style={{ animation: "ct-in .42s cubic-bezier(.22,1,.36,1) both" }}
            />
          )}
          {(focused.title || focused.tag) && (
            <div className="text-center" style={{ animation: "ct-in .42s cubic-bezier(.22,1,.36,1) .06s both" }}>
              {focused.title && <div className="text-[15px] font-medium text-white">{focused.title}</div>}
              {focused.tag && (
                <div className="mt-1 text-[12px] tracking-[.02em] text-white/60" style={{ fontFamily: '"DM Mono",ui-monospace,monospace' }}>
                  {focused.tag}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div
        ref={copyRef}
        className="relative z-[3] flex flex-col items-center gap-6 text-center transition-opacity duration-300"
        style={{ opacity: focused ? 0 : 1, pointerEvents: focused ? "none" : undefined }}
      >
        {title && <h2 className="m-0 text-[clamp(20px,calc(.6vw+15px),26px)] font-mono leading-[1.38] tracking-[-0.015em] text-foreground">{title}</h2>}
        
      </div>
    </section>
  );
}

export default ClosingTiles;
