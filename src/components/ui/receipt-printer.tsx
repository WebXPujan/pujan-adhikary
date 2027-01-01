"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX, Images } from "lucide-react";
import { cn } from "@/lib/utils";
import cameraArtwork from "@/assets/mwml-camera.png";
import aakulFont from "@/assets/mwml-aakul-4.ttf";
import mkaliFont from "@/assets/mwml-mkali.ttf";
import { MemoryClothesline } from "./memory-clothesline";

type Lettering = { date: string; dateLabel: string; title: string; message: string; footer: string };
export type Memory = { year: number; month: string; title: string; message: string; photo: string; photoAlt: string; lettering?: Lettering };

type Receipt = { id: number; memory: Memory };
const handwriting = '"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive';
const nepaliFooter = "सधैँ, तिमी र म ।";

// Legacy glyph strings are separate from Unicode text used by assistive technology.
function letteringFor(memory: Memory): Lettering {
  return memory.lettering ?? { date: `${memory.month} ${memory.year}`, dateLabel: `${memory.month} ${memory.year}`,
    title: memory.title, message: memory.message, footer: "Always, you & me. ♡" };
}

export function ReceiptPrinter({ memories, welcomePhoto }: {
  memories: Memory[]; welcomePhoto?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [printing, setPrinting] = useState(false);
  const [sound, setSound] = useState(false);
  const [audioError, setAudioError] = useState("");
  const [torn, setTorn] = useState<Receipt[] | null>(null);
  const [hungPhotos, setHungPhotos] = useState<Receipt[]>([]);
  const [tutorial, setTutorial] = useState(true);
  const [notice, setNotice] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [developed, setDeveloped] = useState(false);
  const [written, setWritten] = useState(0);
  const savingRef = useRef(false);
  const order = useRef(0);
  const feed = useMotionValue(0);
  const bulkPhotoId = useRef(-1);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);
  const motor = useRef<(() => void) | null>(null);
  const soundEnabled = useRef(false);
  const currentMemory = receipts[0]?.memory;
  const currentLettering = currentMemory ? letteringFor(currentMemory) : null;
  const writingLength = currentLettering ? currentLettering.date.length + currentLettering.title.length + currentLettering.message.length + currentLettering.footer.length : 0;
  const ready = !printing && developed && written >= writingLength;

  // Photo development — starts while printing
  useEffect(() => {
    if (!currentMemory) return;

    if (reducedMotion) {
      setDeveloped(true);
      return;
    }

    const develop = setTimeout(() => {
      setDeveloped(true);
    }, 200);

    return () => clearTimeout(develop);
  }, [currentMemory, reducedMotion]);

  // Handwriting — starts after printing
  useEffect(() => {
    if (!currentMemory || printing) return;

    if (reducedMotion) {
      setWritten(writingLength);
      return;
    }

    let progress = 0;
    const pen = setInterval(() => {
      setWritten(++progress);
      if (progress >= writingLength) clearInterval(pen);
    }, 15);

    return () => clearInterval(pen);
  }, [currentMemory, printing, reducedMotion, writingLength]);

  const stopMotor = () => {
    motor.current?.();
    motor.current = null;
  };

  useEffect(() => () => {
    animation.current?.stop();
    motor.current?.();
    if (audio.current) void audio.current.close();
  }, []);

  const playSound = async (effect: "button" | "feed" | "done" | "rip") => {
    if (!soundEnabled.current) return;
    const currentAnimation = animation.current;
    try {
      const context = audio.current?.state !== "closed" && audio.current ? audio.current : new AudioContext();
      if (context !== audio.current) master.current = null;
      audio.current = context;
      if (!master.current) {
        master.current = context.createGain();
        master.current.connect(context.destination);
      }
      await context.resume();
      if (!soundEnabled.current || context.state === "closed") return;
      const output = master.current;
      if (effect === "feed") {
        if (!currentAnimation || animation.current !== currentAnimation) return;
        stopMotor();
        motor.current = feedSound(context, output, Math.max(0.1, currentAnimation.duration - currentAnimation.time));
      } else if (effect === "button") {
        noise(context, output, 0.02, { freq: 1300, type: "bandpass", gain: 0.6 });
        tone(context, output, 230, 0.05, { gain: 0.08, to: 160 });
      } else if (effect === "done") {
        tone(context, output, 1568, 0.09, { gain: 0.03 });
        tone(context, output, 2093, 0.14, { at: 0.08, gain: 0.025 });
      } else {
        for (let i = 0; i < 12; i++) {
          noise(context, output, 0.018 + Math.random() * 0.02, {
            at: i * 0.02 + Math.random() * 0.01,
            freq: 2200 + Math.random() * 3000, type: "highpass", gain: 0.25 + Math.random() * 0.3,
          });
        }
      }
      setAudioError("");
    } catch (error) {
      console.error("Receipt printer audio could not start:", error);
      setAudioError("Sound unavailable in this browser.");
    }
  };

  const print = () => {
    if (receipts.length || printing || torn || savingRef.current) return;
    void playSound("button");
    const memory = memories[order.current % memories.length];
    if (!memory) {
      setDownloadError("No memories have been added yet.");
      return;
    }
    setNotice("");
    setDeveloped(false);
    setWritten(0);
    const receipt = { id: ++order.current, memory };
    setReceipts([receipt]);
    setPrinting(true);
    const controls = animate(feed, 1, { duration: reducedMotion ? 0 : 1.25, ease: "linear" });
    animation.current = controls;
    if (!reducedMotion) void playSound("feed");
    void controls.then(() => {
      if (animation.current !== controls) return;
      animation.current = null;
      stopMotor();
      setPrinting(false);
      void playSound("done");
    });
  };

  const tear = () => {
    if (!receipts.length || !ready || savingRef.current) return;
    animation.current?.stop();
    animation.current = null;
    stopMotor();
    void playSound("rip");
    setPrinting(false);
    setTorn(receipts);
    setReceipts([]);
    feed.set(0);
    setNotice("Hanging your memory among the lights…");
  };

  const hangAllMemories = () => {
    if (!memories.length || torn) return;

    const freshPhotos: Receipt[] = memories.map(memory => ({
      id: bulkPhotoId.current--,
      memory,
    }));

    setHungPhotos(freshPhotos);
    setNotice("All our memories, together again. ♡");
  };

  const save = async (receipt: Receipt) => {
    if (!ready || savingRef.current) return;
    savingRef.current = true;
    setSaving(true);
    setDownloadError("");
    try {
      await downloadMemoryPng(receipt.memory);
      setReceipts([]);
      feed.set(0);
      setNotice(`${receipt.memory.month} ${receipt.memory.year} saved. Ready for another memory.`);
    } catch (error) {
      console.error("Memory chit could not be downloaded:", error);
      setDownloadError("Could not save this memory. Please try again.");
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  };

  const saveSelected = () => {
    const receipt = receipts[0];
    if (receipt) void save(receipt);
  };

  const paper = (strip: Receipt[], complete = false) => (
    <div className="receipt-paper">
      {strip.map(receipt => {
        const letters = letteringFor(receipt.memory);
        const nepali = Boolean(receipt.memory.lettering);
        return (
        <div key={receipt.id} className="receipt-sheet" data-receipt-id={receipt.id} data-nepali={nepali}>
          <figure className="memory-polaroid">
            <div className="memory-image">
            <img className="memory-photo" style={{ opacity: developed || complete ? 1 : 0 }} src={receipt.memory.photo} alt={receipt.memory.photoAlt} draggable={false}
              onError={() => { console.error("Memory photo could not load:", receipt.memory.photo); setDownloadError("A memory photo could not load."); }} />
            </div>
            <figcaption>
              {nepali && <span className="sr-only" lang="ne">{letters.dateLabel}. {receipt.memory.title}. {receipt.memory.message} {nepaliFooter}</span>}
              <h2 aria-hidden={nepali}>{letters.date.slice(0, complete ? undefined : written)}</h2>
              <h3 aria-hidden={nepali}>{letters.title.slice(0, complete ? undefined : Math.max(0, written - letters.date.length))}</h3>
              <p aria-hidden={nepali} className="memory-message">{letters.message.slice(0, complete ? undefined : Math.max(0, written - letters.date.length - letters.title.length))}</p>
              <p aria-hidden={nepali} className="memory-footer">{letters.footer.slice(0, complete ? undefined : Math.max(0, written - letters.date.length - letters.title.length - letters.message.length))}</p>
            </figcaption>
          </figure>
        </div>
      ); })}
    </div>
  );

  return (
    <main className="receipt-preview">
      <style>{`
        @font-face { font-family:MWMLAakul; src:url("${aakulFont}") format("truetype"); font-weight:400; font-style:normal; font-display:block; }
        @font-face { font-family:MWMLKali; src:url("${mkaliFont}") format("truetype"); font-weight:400; font-style:normal; font-display:block; }
        .receipt-preview { min-height:100dvh; position:relative; display:grid; place-items:end center; overflow:hidden; color:#2b2a27; background:radial-gradient(ellipse at 50% 12%,#49392755,transparent 60%),radial-gradient(ellipse at 50% 95%,#29404b44,transparent 45%),#090d14; font-family:system-ui,sans-serif; }
        .receipt-stage { --unit:min(calc((100vw - 32px)/440),calc((100dvh - 64px)/1200)); width:calc(var(--unit)*440); height:calc(var(--unit)*1200); position:relative; transform: scale(1.4) }
        .receipt-slot-window { position:absolute; left:calc(var(--unit)*70); bottom:calc(var(--unit)*366); width:calc(var(--unit)*300); height:calc(var(--unit)*3000); clip-path:inset(-10000px -10000px 0); z-index:10; pointer-events:none; }
        .receipt-strip { position:absolute; top:100%; width:100%; pointer-events:auto; cursor:grab; touch-action:none; }
        .receipt-paper { background:white; box-shadow:0 10px 24px #28231940; }
        .receipt-sheet { aspect-ratio:2/3; padding:calc(var(--unit)*12); text-align:center; }
        .receipt-sheet h2 { font-family:${handwriting}; font-size:calc(var(--unit)*18); min-height:calc(var(--unit)*25); font-weight:700; margin:calc(var(--unit)*8) 0 calc(var(--unit)*3); transform:rotate(-2deg); }
        .memory-polaroid { margin:0; background:white; }
        .memory-image { aspect-ratio:1; background:#111; overflow:hidden; }
        .memory-photo { display:block; width:100%; aspect-ratio:1; object-fit:cover; transition:opacity 1.2s ease-in; }
        @media(prefers-reduced-motion:reduce) { .memory-photo { transition:none; } }
        .receipt-sheet h3 { font-family:${handwriting}; font-size:calc(var(--unit)*18); min-height:calc(var(--unit)*27); font-weight:700; margin:0 0 calc(var(--unit)*5); }
        .memory-message { font-family:${handwriting}; font-size:calc(var(--unit)*18); font-weight:400; line-height:1.4; margin:0; color:#453831; }
        .memory-footer { font-family:${handwriting}; color:#79594e; font-size:calc(var(--unit)*13); margin:calc(var(--unit)*6) 0 0; }
        .receipt-sheet[data-nepali=true] h2 { font-family:MWMLAakul; font-weight:400; font-synthesis:none; }
        .receipt-sheet[data-nepali=true] h3,.receipt-sheet[data-nepali=true] .memory-message,.receipt-sheet[data-nepali=true] .memory-footer { font-family:MWMLKali; font-weight:400; font-synthesis:none; }
        .memory-tutorial { position:fixed; inset:0; z-index:60; display:grid; place-items:center; padding:24px; background:#352a2440; backdrop-filter:blur(8px); }
        .memory-tutorial article { width:min(100%,420px); max-height:calc(100dvh - 48px); overflow-y:auto; padding:32px; border-radius:24px; background:#fbfaf6; text-align:center; box-shadow:0 20px 80px #352a2433; }
        .memory-welcome-photo { width:160px; height:120px; object-fit:cover; margin:0 auto 20px; border:8px solid white; box-shadow:0 4px 18px #352a2422; transform:rotate(-3deg); }
        .memory-tutorial h1 { font:32px Georgia,serif; margin-bottom:16px; }
        .memory-tutorial p { line-height:1.6; margin:12px 0; }
        .memory-demo { display:flex; justify-content:space-around; gap:16px; margin:24px 0; font-size:14px; }
        .memory-demo span { display:block; font-size:30px; color:#94746b; }
        .memory-controls { position:fixed; bottom:16px; left:16px; display:flex; gap:8px; flex-wrap:wrap; max-width:calc(100% - 90px); z-index:40; font-size:12px; }
        .memory-controls button,.memory-tutorial button { padding:10px 14px; border-radius:12px; background:#fff9; }
        .memory-tutorial button { background:#79594e; color:white; }
        .memory-controls button { background:#242936; color:#f0e8d5; border:1px solid #dac79722; }
        .memory-controls button:disabled { opacity:0.45; }
        .receipt-body { position:absolute; left:calc(var(--unit)*20); bottom:calc(var(--unit)*-40); width:calc(var(--unit)*400); aspect-ratio:660/750; transform:rotate(180deg); filter:drop-shadow(0 0 30px #6b92941f); }
        .camera-artwork { display:block; width:100%; height:100%; pointer-events:none; }
        .receipt-print { position:absolute; left:11.5%; top:52.5%; width:13%; aspect-ratio:1; border-radius:50%; background:transparent; cursor:pointer; }
        .receipt-print:active { background:#0002; }
        .receipt-print:disabled { cursor:not-allowed; background:#0003; }
        .receipt-light { position:absolute; left:77%; top:47%; width:calc(var(--unit)*6); height:calc(var(--unit)*6); border-radius:50%; background:#4fd27a; box-shadow:0 0 7px #4fd27a; }
        .receipt-light[data-printing=true] { background:#ffb340; box-shadow:0 0 8px #ffb340; }
        .receipt-hint { position:absolute; bottom:calc(var(--unit)*20); width:100%; text-align:center; font-size:calc(var(--unit)*16); color:#d8cba6; pointer-events:none; }
        .receipt-sound { position:fixed; right:20px; bottom:20px; border-radius:50%; padding:12px; background:#242936; color:#ffdf86; box-shadow:0 0 20px #ffd67415; z-index:40; }
        .receipt-hang-all {
            position: fixed;
            right: 20px;
            bottom: 72px;
            width: 42px;
            height: 42px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            border: 1px solid #dac79722;
            background: #242936;
            color: #ffdf86;
            box-shadow: 0 0 20px #ffd67415;
            cursor: pointer;
            z-index: 40;
            transition: transform 0.2s, background 0.2s;
          }

          .receipt-hang-all:hover {
            background: #353b49;
            transform: scale(1.08);
          }

          .receipt-hang-all:active {
            transform: scale(0.92);
          }

          .receipt-hang-all:disabled {
            opacity: 0.4;
            cursor: not-allowed;
          }
        .memory-music-player { position:fixed; left:50%; bottom:calc(80px + env(safe-area-inset-bottom, 0px)); transform:translateX(-50%) scale(0.75); width:min(320px,calc(100vw - 32px)); z-index:45; }
        .memory-music-error { color:#fff1af; font-size:11px; text-align:center; margin:4px 0 0; }
        @media(max-width:600px) { .memory-music-player { bottom:calc(108px + env(safe-area-inset-bottom, 0px)); } }
        .receipt-preview button:focus-visible,.receipt-strip:focus-visible { outline:2px solid #d4231a; outline-offset:4px; }
        .memory-wall { position:absolute; top:0px; left:0; width:100%; height:430px; overflow-x:auto; overflow-y:hidden; z-index:20; scrollbar-width:none; touch-action:pan-y; cursor:grab; }
        .memory-wall::-webkit-scrollbar { display:none; }
        .memory-wall:active { cursor:grabbing; }
        .memory-cord-scene { position:relative; height:320px; }
        .memory-cord-svg { position:absolute; inset:0; pointer-events:none; overflow:visible; }
        .memory-bulb { filter:drop-shadow(0 0 4px #ffdc73) drop-shadow(0 0 12px #ffc541) drop-shadow(0 0 26px #ffb52b); }
        .memory-cord-handle { position:absolute; top:28px; left:20px; right:20px; height:66px; cursor:grab; touch-action:none; }
        .memory-hung-anchor { position:absolute; top:0; left:0; z-index:2; }
        .memory-hung-photo { --unit:0.4px; width:120px; margin-left:-60px; padding-top:14px; transform-origin:50% 0; cursor:grab; touch-action:none; filter:drop-shadow(0 4px 14px #0008); }
        .memory-hung-photo .receipt-paper { box-shadow:0 0 16px #ffda781a; }
        .memory-peg { position:absolute; top:-5px; left:calc(50% - 5px); width:10px; height:26px; border-radius:2px; background:linear-gradient(90deg,#9b7348,#e6c590 40%,#aa8050 75%); box-shadow:1px 2px 3px #0008; z-index:3; }
        .memory-peg::after { content:""; position:absolute; top:13px; left:0; width:10px; height:2px; background:#6c5b4b; }
        .memory-wall-hint { position:absolute; top:125px; left:0; width:100%; text-align:center; color:#c3a96e; font:italic 15px Georgia,serif; pointer-events:none; }
        .memory-wall [role=button]:focus-visible { outline:2px solid #ffe08e; outline-offset:5px; }
        .memory-enlarged > button { top:-32px; right:0; color:#fff1af; opacity:1; }
      `}</style>
      {tutorial && <div className="memory-tutorial" role="dialog" aria-modal="true" aria-labelledby="memory-welcome"
        onKeyDown={event => {
          if (event.key === "Tab") event.preventDefault();
          if (event.key === "Escape") setTutorial(false);
        }}>
        <article>
          {welcomePhoto && <img className="memory-welcome-photo" src={welcomePhoto} alt="Welcome to our little story"
            onError={() => { console.error("MWML welcome photo could not load."); setDownloadError("The welcome photo could not load."); }} />}
          <h1 id="memory-welcome">Our little story</h1>
          <p>One click, one little piece of us.<br />Your instant camera holds our story.</p>
          <div className="memory-demo">
            <div><motion.span animate={{ x: reducedMotion ? 0 : [0, -12, 0] }} transition={{ duration: 1.8, repeat: reducedMotion ? 0 : Infinity }}>←</motion.span>Swipe left<br /><strong>Tear off photo</strong></div>
            <div><motion.span animate={{ x: reducedMotion ? 0 : [0, 12, 0] }} transition={{ duration: 1.8, repeat: reducedMotion ? 0 : Infinity }}>→</motion.span>Swipe right<br /><strong>Save photo</strong></div>
          </div>
          <p>Save or tear off your photo before taking the next one. Each memory deserves its own moment.</p>
          <p>Let the dark photo develop, then watch its little note appear. Tear it off to clip it onto the glowing string. Tap a hung photo to see it bigger. Pull down to sway; drag sideways to browse when the string fills up.</p>
          {welcomePhoto && downloadError && <p role="alert">{downloadError}</p>}
          <button type="button" autoFocus onClick={() => setTutorial(false)}>Let's make memories</button>
        </article>
      </div>}
      <div className="memory-controls">
        <button type="button" onClick={() => setTutorial(true)}>How to swipe</button>
        
      </div>
      <button className="receipt-sound" type="button" aria-label={sound ? "Turn sound off" : "Turn sound on"} aria-pressed={sound}
        onClick={() => {
          const enabled = !soundEnabled.current;
          soundEnabled.current = enabled;
          setSound(enabled);
          if (master.current) master.current.gain.value = enabled ? 1 : 0;
          stopMotor();
          if (enabled) {
            void playSound("button");
            if (printing && !reducedMotion) void playSound("feed");
          }
        }}>
        {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      <button
        className="receipt-hang-all"
        type="button"
        aria-label="Hang all memories"
        title="Hang all memories"
        disabled={!memories.length || Boolean(torn) || printing}
        onClick={hangAllMemories}
      >
        <Images size={18} />
      </button>
      {audioError && <p role="alert" className="receipt-preview-label" style={{ top: 40 }}>{audioError}</p>}
      {downloadError && <p role="alert" className="receipt-preview-label" style={{ top: 64 }}>{downloadError}</p>}
      <div hidden={tutorial}><MemoryMusicPlayer /></div>
      <MemoryClothesline photos={hungPhotos} renderPhoto={memory => paper([{ id: -1, memory }], true)}
        onDownload={downloadMemoryPng} inactive={tutorial} />
      <div className="receipt-stage" ref={element => {
        if (tutorial) element?.setAttribute("inert", "");
        else element?.removeAttribute("inert");
      }}>
        <div className="receipt-slot-window">
          {receipts.length > 0 && <motion.div className="receipt-strip" role="button" tabIndex={0}
            aria-label="Polaroid photo. Swipe right to save, left to tear. Arrow right saves; Enter tears."
            drag={ready && !saving} dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.3}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) saveSelected();
              else if (info.offset.x < -80 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) tear();
            }}
            onKeyDown={event => {
              if (event.key === "ArrowRight") { event.preventDefault(); saveSelected(); }
              else if (event.key === "Enter" || event.key === " " || event.key === "ArrowLeft") { event.preventDefault(); tear(); }
            }}>
            <FeedStrip feed={feed}>{paper(receipts)}</FeedStrip>
          </motion.div>}
        </div>
        <AnimatePresence>
          {torn && <motion.div key={torn[0]?.id} style={{ position: "absolute", left: "calc(var(--unit)*70)", bottom: "calc(var(--unit)*366)", width: "calc(var(--unit)*300)", zIndex: 30 }}
            initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: reducedMotion ? 0 : -250, scale: 0.5, rotate: reducedMotion ? 0 : -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.8 }} onAnimationComplete={() => {
              setHungPhotos(current => [...torn.filter(photo => !current.some(item => item.id === photo.id)), ...current]);
              setTorn(null);
              setNotice("A memory clipped to our string. Ready for another.");
            }}>
            {paper(torn, true)}
          </motion.div>}
        </AnimatePresence>
        <div className="receipt-body">
          <img className="camera-artwork" src={cameraArtwork} alt="Mint instant camera with a black lens and red shutter button"
            onError={() => { console.error("Camera artwork could not load."); setDownloadError("The camera artwork could not load."); }} />
          <span className="receipt-light" data-printing={printing} />
          <button className="receipt-print" type="button" aria-label="Take a photo" title="Take a photo" disabled={printing || receipts.length > 0 || Boolean(torn) || saving} onClick={print} />
        </div>
        <p className="receipt-hint" role="status">{printing ? "Your photo is coming out…" : receipts.length && !ready ? developed ? "Writing you a little note…" : "Give this little memory a moment…" : notice || (receipts.length ? "← Tear off · Save photo →" : "Click the shutter. Our story starts here.")}</p>
      </div>
    </main>
  );
}

async function downloadMemoryPng(memory: Memory): Promise<void> {
  const blob = await memoryPng(memory);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  try {
    link.href = url;
    link.download = `our-journey-${memory.year}-${memory.month.toLowerCase()}.png`;
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

async function memoryPng(memory: Memory): Promise<Blob> {
  const letters = letteringFor(memory);
  const nepali = Boolean(memory.lettering);
  const dateFont = nepali ? "MWMLAakul" : handwriting;
  const noteFont = nepali ? "MWMLKali" : handwriting;
  const weight = nepali ? "" : "bold ";
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = memory.photo;
  await image.decode();
  if (nepali) {
    const faces = await Promise.all([document.fonts.load(`54px ${dateFont}`, letters.date),
      document.fonts.load(`54px ${noteFont}`, letters.title + letters.message + letters.footer)]);
    if (faces.some(loaded => loaded.length === 0)) throw new Error("MWML fonts could not load");
  }
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is unavailable");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 900, 1350);
  ctx.textAlign = "center";
  const side = Math.min(image.naturalWidth, image.naturalHeight);
  ctx.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 36, 36, 828, 828);
  ctx.fillStyle = "#2b2a27";
  ctx.font = `${weight}54px ${dateFont}`;
  const wrap = (text: string, y: number, lineHeight: number) => {
    let line = "";
    for (const word of text.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width > 828 && line) { ctx.fillText(line, 450, y); y += lineHeight; line = word; }
      else line = candidate;
    }
    ctx.fillText(line, 450, y);
    return y + lineHeight;
  };
  const titleY = wrap(letters.date, 935, 60) + 9;
  ctx.fillStyle = "#2b2a27";
  ctx.font = `${weight}54px ${noteFont}`;
  const messageY = wrap(letters.title, titleY, 66) + 15;
  ctx.fillStyle = "#453831";
  ctx.font = `45px ${noteFont}`;
  const footerY = wrap(letters.message, messageY, 63) + 18;
  ctx.fillStyle = "#79594e";
  ctx.font = `30px ${noteFont}`;
  ctx.fillText(letters.footer, 450, footerY);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("PNG encoding failed")), "image/png"));
}

// Adapted from the WebAudio effects in Aakash Mehra's supplied Receipt Printer.
function tone(context: AudioContext, output: AudioNode, frequency: number, duration: number,
  options: { gain?: number; at?: number; to?: number } = {}) {
  const start = context.currentTime + (options.at ?? 0);
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.setValueAtTime(frequency, start);
  if (options.to) oscillator.frequency.exponentialRampToValueAtTime(options.to, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(options.gain ?? 0.15, start + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(output);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function noiseBuffer(context: AudioContext, duration: number) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

function noise(context: AudioContext, output: AudioNode, duration: number,
  options: { at?: number; gain?: number; freq?: number; type?: BiquadFilterType } = {}) {
  const start = context.currentTime + (options.at ?? 0);
  const source = context.createBufferSource();
  source.buffer = noiseBuffer(context, duration);
  const filter = context.createBiquadFilter();
  filter.type = options.type ?? "lowpass";
  filter.frequency.value = options.freq ?? 800;
  const gain = context.createGain();
  gain.gain.setValueAtTime(options.gain ?? 0.3, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter).connect(gain).connect(output);
  source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  source.start(start);
}

function feedSound(context: AudioContext, output: AudioNode, duration: number) {
  const start = context.currentTime;
  const out = context.createGain();
  out.gain.setValueAtTime(0.0001, start);
  out.gain.exponentialRampToValueAtTime(0.06, start + 0.06);
  out.gain.setValueAtTime(0.06, start + Math.max(0.07, duration - 0.1));
  out.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  out.connect(output);
  const chop = context.createGain();
  chop.gain.value = 0.58;
  chop.connect(out);
  const lfo = context.createOscillator();
  lfo.type = "square";
  lfo.frequency.value = 34;
  const depth = context.createGain();
  depth.gain.value = 0.42;
  lfo.connect(depth).connect(chop.gain);
  const motor = context.createOscillator();
  motor.type = "sawtooth";
  motor.frequency.setValueAtTime(290, start);
  motor.frequency.linearRampToValueAtTime(320, start + duration);
  const body = context.createBiquadFilter();
  body.type = "bandpass";
  body.frequency.value = 1300;
  body.Q.value = 1.4;
  motor.connect(body).connect(chop);
  const hiss = context.createBufferSource();
  hiss.buffer = noiseBuffer(context, duration);
  const air = context.createBiquadFilter();
  air.type = "bandpass";
  air.frequency.value = 5200;
  air.Q.value = 0.8;
  const hissGain = context.createGain();
  hissGain.gain.value = 0.35;
  hiss.connect(air).connect(hissGain).connect(chop);
  const sources = [lfo, motor, hiss];
  hiss.onended = () => {
    for (const node of [...sources, depth, body, air, hissGain, chop, out]) node.disconnect();
  };
  for (const source of sources) { source.start(start); source.stop(start + duration + 0.05); }
  return () => {
    const now = context.currentTime;
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), now);
    out.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    for (const source of sources) source.stop(now + 0.06);
  };
}

function FeedStrip({ feed, children }: { feed: ReturnType<typeof useMotionValue<number>>; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = (value: number) => {
      if (ref.current) ref.current.style.transform = `translateY(calc(var(--unit) * ${-450 * value}))`;
    };
    update(feed.get());
    return feed.on("change", update);
  }, [feed]);
  return <div ref={ref}>{children}</div>;
}


export type Track = {
  title: string;
  artist: string;
  // Two colours for the generated cover and the record's label: album art
  // is data here, so raw colours are the point.
  art: [string, string];
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SLIDE = { type: "spring", duration: 0.5, bounce: 0.15 } as const;
const SWAP = { duration: 0.28, ease: EASE_OUT } as const;

// A record turns at 33 1/3 rpm, 1.8s a turn; the equalizer bars bounce at
// three unrelated rates so they never fall into step.
const CSS = `
@keyframes np-spin { to { transform: rotate(360deg) } }
@keyframes np-eq { 0%, 100% { transform: scaleY(.3) } 50% { transform: scaleY(1) } }
@keyframes np-marquee { 0%, 18% { transform: translateX(0) } 62%, 80% { transform: translateX(var(--np-shift)) } 100% { transform: translateX(0) } }
`;

export function NowPlaying({
  track,
  playing,
  onPlayingChange,
  onSkip,
  paused = false,
  className,
}: {
  track: Track;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  onSkip?: () => void;
  // Freezes every loop, for idle previews.
  paused?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const still = paused || reduceMotion;
  const moving = playing && !still;

  return (
    <div
      className={cn(
        "group/np relative flex h-14 w-[min(320px,100%)] items-center rounded-full bg-[#fbfaf6] p-2 pr-3 shadow-[0_0_0_1px_oklch(0_0_0/0.06),0_1px_2px_oklch(0_0_0/0.06),0_6px_16px_-6px_oklch(0_0_0/0.12)] dark:shadow-[0_0_0_1px_oklch(1_0_0/0.08),0_1px_2px_oklch(0_0_0/0.4),0_6px_16px_-6px_oklch(0_0_0/0.6)]",
        className,
      )}
    >
      <style>{CSS}</style>
      <button
        type="button"
        onClick={() => onPlayingChange(!playing)}
        aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
        aria-pressed={playing}
        className="absolute inset-0 rounded-full outline-hidden focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground"
      />

      {/* Cover in front, the record behind it. Room is kept for the record
          whether it's out or tucked in, so the text never shifts. */}
      <div className="pointer-events-none relative h-10 w-[64px] shrink-0">
        <motion.div
          className="absolute top-0 left-0"
          initial={false}
          // Playing slides the record out; paused it only peeks.
          animate={{ x: playing ? 22 : 7 }}
          transition={reduceMotion ? { duration: 0 } : SLIDE}
        >
          <Vinyl label={track.art[0]} spinning={moving} />
        </motion.div>
        <div className="absolute top-0 left-0 size-10 overflow-hidden rounded-[9px] shadow-[0_1px_3px_oklch(0_0_0/0.25)]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={track.title}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={SWAP}
            >
              <Cover art={track.art} />
            </motion.div>
          </AnimatePresence>
          {/* Play and pause show on hover, over the art. */}
          <span className="absolute inset-0 grid place-items-center bg-black/35 text-white opacity-0 transition-opacity duration-150 ease-out group-hover/np:opacity-100">
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="currentColor"
              aria-hidden
            >
              {playing ? (
                <path d="M4.5 3h2.2v10H4.5zM9.3 3h2.2v10H9.3z" />
              ) : (
                <path d="M5 3.2v9.6a.5.5 0 0 0 .76.43l7.6-4.8a.5.5 0 0 0 0-.86l-7.6-4.8A.5.5 0 0 0 5 3.2Z" />
              )}
            </svg>
          </span>
        </div>
      </div>

      <div className="pointer-events-none ml-1 min-w-0 flex-1">
        <p className="text-[11px] leading-none font-medium tracking-wide text-[#79594e] uppercase">
          {playing ? "Listening to" : "Paused"}
        </p>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={track.title}
            initial={{ opacity: 0, y: 4, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{
              opacity: 0,
              y: -4,
              filter: "blur(4px)",
              transition: { duration: 0.15 },
            }}
            transition={SWAP}
            className="mt-1"
          >
            <Marquee running={moving}>
              <span className="text-[14px] font-medium text-[#2b2a27]">
                {track.title}
              </span>
              <span className="text-[14px] text-[#79594e]"> · {track.artist}</span>
            </Marquee>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* The equalizer and skip share one slot: bars at rest, skip on
          hover, so a hidden button never eats the title's room. */}
      <div className="relative ml-2 grid size-8 shrink-0 place-items-center">
        <span
          className={cn(
            "transition-[opacity] duration-150 ease-out",
            onSkip &&
              "group-hover/np:opacity-0 group-has-[:focus-visible]/np:opacity-0 [@media(hover:none)]:opacity-0",
          )}
        >
          <Equalizer moving={moving} playing={playing} />
        </span>
        {onSkip && (
          // Above the pill's own button, so skipping never also pauses.
          <button
            type="button"
            aria-label="Next track"
            onClick={onSkip}
            className="absolute inset-0 grid touch-manipulation place-items-center rounded-full text-[#79594e] opacity-0 outline-hidden transition-[opacity,color,scale] duration-150 ease-out group-hover/np:opacity-100 [@media(hover:none)]:opacity-100 hover:text-[#2b2a27] focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-foreground active:scale-[0.96]"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="currentColor"
              aria-hidden
            >
              <path d="M3.5 3.4v9.2a.5.5 0 0 0 .78.42L10.5 8.4a.5.5 0 0 0 0-.8L4.28 2.98a.5.5 0 0 0-.78.42ZM11.5 3h1.6v10h-1.6z" />
            </svg>
          </button>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {playing ? `Playing ${track.title} by ${track.artist}` : "Paused"}
      </span>
    </div>
  );
}

// A black record in either theme: fine grooves, a coloured label with a
// spindle hole, and a sheen that doesn't turn with it, so the spin reads as
// light sliding across the grooves.
function Vinyl({ label, spinning }: { label: string; spinning: boolean }) {
  return (
    <div className="relative size-10 rounded-full bg-[oklch(0.16_0_0)] shadow-[0_1px_3px_oklch(0_0_0/0.3),inset_0_0_0_1px_oklch(1_0_0/0.12)]">
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "repeating-radial-gradient(circle at center, oklch(0.2 0 0) 0 0.6px, oklch(0.14 0 0) 0.6px 1.6px)",
          animation: "np-spin 1.8s linear infinite",
          animationPlayState: spinning ? "running" : "paused",
        }}
      >
        <div
          className="absolute inset-[30%] rounded-full"
          style={{ background: label }}
        >
          {/* Off-centre print on the label, so the turn is visible. */}
          <span className="absolute top-[18%] left-[42%] h-[22%] w-[16%] rounded-full bg-white/60" />
          <span className="absolute inset-[42%] rounded-full bg-[oklch(0.16_0_0)]" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,transparent_0deg,oklch(1_0_0/0.14)_40deg,transparent_80deg,transparent_180deg,oklch(1_0_0/0.1)_220deg,transparent_260deg)]" />
    </div>
  );
}

// Generated art: a sun over a horizon, in the track's two colours.
function Cover({ art: [a, b] }: { art: [string, string] }) {
  return (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden>
      <rect width="40" height="40" fill={b} />
      <circle cx="20" cy="22" r="11" fill={a} />
      <rect y="24" width="40" height="16" fill={b} />
      <path
        d="M0 27h40M0 31h40M0 35h40"
        stroke={a}
        strokeWidth="1.4"
        opacity="0.7"
      />
    </svg>
  );
}

function Equalizer({ moving, playing }: { moving: boolean; playing: boolean }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none flex h-4 items-end gap-[3px]"
    >
      {[0.9, 0.7, 1.1].map((d, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-[#79594e] transition-[transform,opacity] duration-300 ease-out"
          style={{
            height: "100%",
            animation: moving
              ? `np-eq ${d}s ease-in-out ${i * -0.3}s infinite`
              : "none",
            // Paused, the bars settle low and dim instead of freezing mid-hop.
            transform: moving ? undefined : `scaleY(${[0.35, 0.55, 0.3][i]})`,
            opacity: playing ? 1 : 0.4,
          }}
        />
      ))}
    </span>
  );
}

// Scrolls a title that doesn't fit once to show its end, holds, and glides
// back, then rests. Short titles never move.
function Marquee({
  running,
  children,
}: {
  running: boolean;
  children: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => setShift(Math.max(0, i.scrollWidth - o.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outer}
      className={cn(
        "overflow-hidden",
        shift > 0 &&
          "[mask-image:linear-gradient(to_right,black_calc(100%-16px),transparent)]",
      )}
    >
      <div
        ref={inner}
        className="w-max whitespace-nowrap"
        style={
          {
            "--np-shift": `${-shift}px`,
            animation:
              running && shift > 0
                ? `np-marquee ${4 + shift / 30}s cubic-bezier(0.65,0,0.35,1) 1.2s 1 both`
                : "none",
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}


// Place licensed MP3 files in public/music. Edit these titles and paths.
const MUSIC_TRACKS: (Track & { src: string })[] = [
  { title: "All of me", artist: "John Legend", art: ["#e6b980", "#79594e"], src: `https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/all-of-me.mp3` },
  { title: "Thousand years", artist: "Christina Perri", art: ["#e9b4a7", "#3a2e4f"], src: `https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/thousand-years.mp3` },
  { title: "Love Story", artist: "Indilia", art: ["#e6b980", "#79594e"], src: `https://kdrhxcjcktwmqlebdgyc.supabase.co/storage/v1/object/public/pa-web/love-story.mp3` },
];

function MemoryMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const indexRef = useRef(0);
  const requestRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const play = async (next?: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const request = ++requestRef.current;
    setError("");
    if (next !== undefined) {
      indexRef.current = next;
      setIndex(next);
      audio.src = MUSIC_TRACKS[next].src;
    }
    audio.volume = 0.45;
    try { await audio.play(); }
    catch (err) {
      if (request !== requestRef.current) return;
      setPlaying(false);
      setError("Music could not play. Check the MP3 path and tap to retry.");
      console.error("Music playback failed:", err);
    }
  };
  const skip = () => void play((indexRef.current + 1) % MUSIC_TRACKS.length);
  return (
    <div className="memory-music-player">
      <audio ref={audioRef} src={MUSIC_TRACKS[0].src} preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={skip} onError={() => { setPlaying(false); setError("Music file unavailable. Check public/music."); }} />
      <NowPlaying track={MUSIC_TRACKS[index]} playing={playing}
        onPlayingChange={next => {
          if (next) void play();
          else { ++requestRef.current; audioRef.current?.pause(); }
        }} onSkip={skip} />
      {error && <p className="memory-music-error" role="alert">{error}</p>}
    </div>
  );
}
