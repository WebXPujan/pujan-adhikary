import { useEffect, useId, useRef, useState } from "react";

const videoSources = Object.entries(import.meta.glob<string>(
  "../assets/journey-videos/*.{mp4,webm}",
  { eager: true, query: "?url", import: "default" },
)).sort(([a], [b]) => a.localeCompare(b)).map(([, url]) => url);

const PLAYBACK_RATE = 2;
const CLIP_SECONDS = 30;
const CROSSFADE_MS = 500;
const TV_SCREEN_PATH = "M .102 .166 C .12 .112 .689 .112 .706 .166 C .727 .201 .727 .714 .706 .75 C .689 .803 .12 .803 .102 .75 C .082 .714 .082 .201 .102 .166 Z";

export default function JourneyVideoMontage({
  posterUrl,
  posterAlt,
  reducedMotion,
}: {
  posterUrl: string;
  posterAlt: string;
  reducedMotion: boolean;
}) {
  const tvId = useId();
  const screenClipId = `${tvId}-screen`;
  const frameClipId = `${tvId}-frame`;
  const phosphorFilterId = `${tvId}-phosphor`;
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);
  const [status, setStatus] = useState<"loading" | "playing" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (reducedMotion) return;
    const first = videosRef.current[0];
    const second = videosRef.current[1];
    if (!first || !second) return;
    const videos = [first, second];
    const sourceIndexes = [0, videoSources.length > 1 ? 1 : 0];
    const frameCallbacks: (number | undefined)[] = [undefined, undefined];
    let disposed = false;
    let failed = false;
    let activeSlot: number | undefined;
    let transitioning = false;
    let fadeTimeout: number | undefined;
    let playbackTimeout: number | undefined;
    const interval = window.setInterval(tick, 100);
    setStatus("loading");
    setErrorMessage("");

    const fail = (message: string, detail?: unknown) => {
      if (disposed || failed) return;
      failed = true;
      window.clearInterval(interval);
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(playbackTimeout);
      videos.forEach((video) => video.pause());
      console.error("[JourneyVideoMontage]", message, detail ?? "");
      setErrorMessage(message);
      setStatus("error");
    };
    if (!videoSources.length) {
      fail("No montage videos were found in the journey-videos folder.");
      return;
    }

    const prepare = (index: number, sourceIndex: number) => {
      const video = videos[index];
      sourceIndexes[index] = sourceIndex;
      video.pause();
      video.style.opacity = "0";
      video.style.zIndex = "0";
      video.muted = true;
      video.defaultMuted = true;
      video.playbackRate = PLAYBACK_RATE;
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.src = videoSources[sourceIndex];
      video.load();
    };
    const reveal = (index: number) => {
      if (disposed || failed) return;
      window.clearTimeout(playbackTimeout);
      frameCallbacks[index] = undefined;
      const previous = activeSlot;
      const incoming = videos[index];
      activeSlot = index;
      incoming.style.zIndex = "2";
      incoming.style.opacity = "1";
      if (previous !== undefined) videos[previous].style.zIndex = "1";
      setStatus("playing");
      // Keep the outgoing frame opaque underneath the entire incoming fade.
      fadeTimeout = window.setTimeout(() => {
        if (disposed || failed) return;
        if (previous !== undefined) {
          prepare(previous, (sourceIndexes[index] + 1) % videoSources.length);
        }
        transitioning = false;
      }, CROSSFADE_MS);
    };
    const start = (index: number) => {
      if (disposed || failed || transitioning) return;
      transitioning = true;
      const video = videos[index];
      video.muted = true;
      video.playbackRate = PLAYBACK_RATE;
      playbackTimeout = window.setTimeout(() => fail("The next montage video could not start playing."), 15000);
      video.play().then(() => {
        if (disposed || failed) return;
        if (typeof video.requestVideoFrameCallback === "function") {
          frameCallbacks[index] = video.requestVideoFrameCallback(() => reveal(index));
        } else {
          reveal(index);
        }
      }, (error: unknown) => fail("Video playback was blocked or the clip could not be played.", error));
    };
    const onError = (event: Event) => {
      const video = event.currentTarget;
      fail("A montage video could not be loaded.", video instanceof HTMLVideoElement ? video.error : event);
    };
    videos.forEach((video) => video.addEventListener("error", onError));
    prepare(0, 0);
    prepare(1, sourceIndexes[1]);
    start(0);
    function tick() {
      if (disposed || failed || transitioning || activeSlot === undefined) return;
      const video = videos[activeSlot];
      const end = Math.min(video.duration, CLIP_SECONDS);
      if (video.ended || (Number.isFinite(end) && end > 0 &&
        video.currentTime >= Math.max(0, end - PLAYBACK_RATE * CROSSFADE_MS / 1000))) {
        start(1 - activeSlot);
      }
    }

    return () => {
      disposed = true;
      window.clearInterval(interval);
      window.clearTimeout(fadeTimeout);
      window.clearTimeout(playbackTimeout);
      videos.forEach((video, index) => {
        const callback = frameCallbacks[index];
        if (callback !== undefined) video.cancelVideoFrameCallback(callback);
        video.removeEventListener("error", onError);
        video.pause();
        video.removeAttribute("src");
        video.load();
      });
    };
  }, [reducedMotion]);

  return (
    <div className="journey-intro journey-video relative isolate shrink-0 overflow-hidden rounded-2xl [container-type:size]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={screenClipId} clipPathUnits="objectBoundingBox">
            <path d={TV_SCREEN_PATH} />
          </clipPath>
          <clipPath id={frameClipId} clipPathUnits="objectBoundingBox">
            <path d={`M 0 0 H 1 V 1 H 0 Z ${TV_SCREEN_PATH}`} clipRule="evenodd" />
          </clipPath>
          <filter id={phosphorFilterId} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
            <feOffset in="SourceGraphic" dx="1" result="redShift" />
            <feColorMatrix in="redShift" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feOffset in="SourceGraphic" dx="-1" result="blueShift" />
            <feColorMatrix in="blueShift" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feBlend in="red" in2="green" mode="screen" result="redGreen" />
            <feBlend in="redGreen" in2="blue" mode="screen" />
          </filter>
        </defs>
      </svg>
      <div className="journey-tv-stage">
        <div className="absolute inset-0" style={{ clipPath: `url(#${screenClipId})` }}>
          <div className="absolute left-[8.4%] top-[12%] h-[67.4%] w-[64.2%] overflow-hidden bg-black">
            <div
              className={`journey-crt-picture absolute inset-0 ${!reducedMotion && status === "playing" ? "journey-crt-active" : ""}`}
              style={{ filter: reducedMotion ? "none" : `url(#${phosphorFilterId}) contrast(1.08) saturate(0.9)` }}
            >
              <img src={posterUrl} alt={posterAlt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
              {!reducedMotion && (
                <>
                  {[0, 1].map((index) => (
                    <video
                      key={index}
                      ref={(element) => { videosRef.current[index] = element; }}
                      muted
                      playsInline
                      controls={false}
                      disablePictureInPicture
                      controlsList="nodownload nofullscreen noremoteplayback"
                      preload="auto"
                      tabIndex={-1}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 h-full w-full object-fill opacity-0 transition-opacity duration-500 ease-linear ${status === "error" ? "invisible" : ""}`}
                    />
                  ))}
                </>
              )}
            </div>
            {!reducedMotion && status === "playing" && (
              <div className="journey-video-glitch pointer-events-none absolute inset-0 z-10" aria-hidden="true">
                <span className="journey-tv-tear journey-tv-tear-top" />
                <span className="journey-tv-tear journey-tv-tear-bottom" />
              </div>
            )}
          </div>
        </div>
        <img
          src={reducedMotion ? "/tv-still.png" : "/tv.gif"}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          style={{ clipPath: `url(#${frameClipId})` }}
        />
      </div>
      {!reducedMotion && status === "error" && (
        <p role="status" className="absolute inset-x-3 bottom-3 z-30 rounded-md bg-background/90 px-3 py-2 text-xs text-foreground">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
