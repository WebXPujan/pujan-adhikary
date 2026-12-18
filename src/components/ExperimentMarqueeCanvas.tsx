import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { useReducedMotion } from 'framer-motion';

type MarqueeMedia = { id: string; title: string; image: string; video?: string };

type Props<T extends MarqueeMedia> = {
  items: T[];
  paused: boolean;
  onSelect: (item: T) => void;
  onUnavailable: () => void;
};

const CARD_WIDTH = 360;
const CARD_HEIGHT = 270;
const STEP = 388;
const PITCH = 298;
const ATLAS_WIDTH = 320;
const ATLAS_HEIGHT = 240;
const ATLAS_COLUMNS = 4;

const vertexShader = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// The curvature, depth and chromatic smear follow the supplied Cycloto marquee.
const fragmentShader = `
precision highp float;
uniform vec2 resolution;
uniform float pixelRatio;
uniform vec3 offsets;
uniform float clock;
uniform float itemCount;
uniform float atlasRows;
uniform sampler2D atlas;

float offsetFor(float row) {
  if (row < 0.5) return offsets.x;
  if (row < 1.5) return offsets.y;
  return offsets.z;
}

vec4 sampleCard(vec2 point) {
  vec2 relative = point - resolution * 0.5;
  float row = floor(relative.y / ${PITCH}.0 + 1.5);
  if (row < 0.0 || row > 2.0) return vec4(0.0);
  float column = relative.x / ${STEP}.0 + offsetFor(row);
  float slot = floor(column + 0.5);
  vec2 local = vec2((column - slot) * ${STEP}.0, relative.y - (row - 1.0) * ${PITCH}.0);
  vec2 corner = abs(local) - vec2(${CARD_WIDTH / 2 - 22}.0, ${CARD_HEIGHT / 2 - 22}.0);
  float distance = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - 22.0;
  float alpha = 1.0 - smoothstep(-1.0, 1.0, distance);
  if (alpha <= 0.0) return vec4(0.0);
  float index = mod(slot + row * 4.0, itemCount);
  vec2 cell = vec2(mod(index, 4.0), floor(index / 4.0));
  vec2 uv = clamp(local / vec2(${CARD_WIDTH}.0, ${CARD_HEIGHT}.0) + 0.5, 0.002, 0.998);
  return vec4(texture2D(atlas, (cell + uv) / vec2(4.0, atlasRows)).rgb * alpha, alpha);
}

vec2 distort(vec2 p, float edge, float strength) {
  float squared = edge * edge;
  float depth = 1.0 + 0.7 * squared * strength;
  float yAmount = min(abs(p.y) / (resolution.y * 0.5), 1.2);
  vec2 result = vec2(
    p.x * (1.0 - 0.55 * squared * strength * 0.35) / depth,
    p.y / (depth * (1.0 + 1.4 * squared * strength * (0.55 + 0.45 * yAmount)))
  );
  result.x += 3.6 * edge * sin(p.y * 6.0 / ${CARD_HEIGHT}.0 + clock * 1.3);
  result.y += 1.62 * edge * sin(p.x * 4.0 / ${CARD_WIDTH}.0 - clock * 1.1);
  return resolution * 0.5 + result;
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, resolution.y * pixelRatio - gl_FragCoord.y) / pixelRatio;
  vec2 p = pixel - resolution * 0.5;
  float edgeSpan = max(resolution.x * 0.5, 300.0);
  float x = p.x / edgeSpan;
  p.y /= 1.0 + 0.9 * x * x;
  float edge = smoothstep(0.52, 1.1, abs(x));
  vec4 color;
  if (edge < 0.003) {
    color = sampleCard(resolution * 0.5 + p);
  } else {
    vec3 sum = vec3(0.0);
    vec3 weights = vec3(0.0);
    float alpha = 0.0;
    for (int i = 0; i < 12; i++) {
      float t = float(i) / 11.0;
      float strength = 1.0 + (t - 0.5) * 0.675;
      vec2 jitter = vec2((t - 0.5) * 36.0 * edge * sign(p.x), (fract(t * 7.13) - 0.5) * 12.6 * edge);
      vec4 sampleColor = sampleCard(distort(p + jitter, edge, strength));
      vec3 spectrum = vec3(1.0 - smoothstep(0.0, 0.55, t), 1.0 - abs(t - 0.5) * 1.8, smoothstep(0.45, 1.0, t));
      vec3 weight = mix(vec3(1.0), max(spectrum, 0.0), 0.75);
      sum += sampleColor.rgb * weight;
      weights += weight;
      alpha += sampleColor.a;
    }
    color = vec4(sum / max(weights, vec3(0.0001)), alpha / 12.0);
  }
  vec2 fade = min(pixel / resolution, 1.0 - pixel / resolution);
  color *= smoothstep(0.0, 0.04, fade.x) * smoothstep(0.0, 0.06, fade.y);
  gl_FragColor = color;
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Unable to allocate marquee shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Unable to compile marquee shader: ${message}`);
  }
  return shader;
}

function smoothstep(start: number, end: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export default function ExperimentMarqueeCanvas<T extends MarqueeMedia>({ items, paused, onSelect, onUnavailable }: Props<T>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRef = useRef<(HTMLImageElement | HTMLVideoElement | null)[]>([]);
  const positions = useRef([0.15, 0.55, 0.35]);
  const velocities = useRef([0, 0, 0]);
  const clockRef = useRef(0);
  const drag = useRef<{ pointer: number; row: number; x: number; start: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null>(null);
  const pausedRef = useRef(paused);
  const reducedMotion = useReducedMotion();
  const reducedRef = useRef(reducedMotion);
  const [inView, setInView] = useState(false);
  const [failedMedia, setFailedMedia] = useState<string[]>([]);
  pausedRef.current = paused;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaElements = mediaRef.current.slice();
    const update = () => {
      for (const media of mediaElements) {
        if (!(media instanceof HTMLVideoElement)) continue;
        if (paused || reducedMotion || !inView || document.hidden) {
          media.pause();
        } else {
          media.play().catch((error: unknown) => {
            if (error instanceof DOMException && error.name === 'AbortError') return;
            console.error('Unable to play experiment marquee video:', error);
          });
        }
      }
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
      mediaElements.forEach(media => { if (media instanceof HTMLVideoElement) media.pause(); });
    };
  }, [paused, reducedMotion, inView]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
    if (!gl) {
      console.error('WebGL is unavailable; using the flat experiment marquee.');
      onUnavailable();
      return;
    }
    let vertex: WebGLShader | null = null;
    let fragment: WebGLShader | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let texture: WebGLTexture | null = null;
    let frame = 0;
    let previous = 0;
    let lastUpload = 0;
    let textureInitialized = false;
    const atlas = document.createElement('canvas');
    atlas.width = ATLAS_COLUMNS * ATLAS_WIDTH;
    atlas.height = Math.ceil(items.length / ATLAS_COLUMNS) * ATLAS_HEIGHT;
    const context = atlas.getContext('2d');

    const cleanup = () => {
      cancelAnimationFrame(frame);
      if (texture) gl.deleteTexture(texture);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
    };
    try {
      if (!context) throw new Error('Unable to create the marquee media atlas.');
      vertex = compile(gl, gl.VERTEX_SHADER, vertexShader);
      fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
      program = gl.createProgram();
      if (!program) throw new Error('Unable to allocate marquee program.');
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Unable to link marquee program: ${gl.getProgramInfoLog(program)}`);
      gl.useProgram(program);
      buffer = gl.createBuffer();
      texture = gl.createTexture();
      if (!buffer || !texture) throw new Error('Unable to allocate marquee graphics resources.');
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      const resolution = gl.getUniformLocation(program, 'resolution');
      const pixelRatio = gl.getUniformLocation(program, 'pixelRatio');
      const offsets = gl.getUniformLocation(program, 'offsets');
      const clock = gl.getUniformLocation(program, 'clock');
      const itemCount = gl.getUniformLocation(program, 'itemCount');
      const atlasRows = gl.getUniformLocation(program, 'atlasRows');
      gl.uniform1i(gl.getUniformLocation(program, 'atlas'), 0);
      gl.uniform1f(itemCount, items.length);
      gl.uniform1f(atlasRows, Math.ceil(items.length / ATLAS_COLUMNS));

      const draw = (time: number) => {
        if (!canvas.isConnected || gl.isContextLost()) return;
        if (!inView || document.hidden) {
          previous = 0;
          frame = requestAnimationFrame(draw);
          return;
        }
        const bounds = canvas.getBoundingClientRect();
        const width = Math.max(1, Math.round(bounds.width));
        const height = Math.max(1, Math.round(bounds.height));
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const pixelWidth = Math.round(width * ratio);
        const pixelHeight = Math.round(height * ratio);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
        const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
        previous = time;
        if (!pausedRef.current && !reducedRef.current) {
          positions.current = positions.current.map((value, row) => {
            if (row === drag.current?.row) return value;
            const target = (row === 1 ? 1 : -1) * 54 / STEP;
            velocities.current[row] += (target - velocities.current[row]) * (1 - Math.exp(-dt * 2.5));
            return value + velocities.current[row] * dt;
          });
        }
        if (time - lastUpload >= 1000 / 24) {
          lastUpload = time;
          context.clearRect(0, 0, atlas.width, atlas.height);
          mediaRef.current.forEach((media, index) => {
            const x = index % ATLAS_COLUMNS * ATLAS_WIDTH;
            const y = Math.floor(index / ATLAS_COLUMNS) * ATLAS_HEIGHT;
            context.fillStyle = '#808080';
            context.fillRect(x, y, ATLAS_WIDTH, ATLAS_HEIGHT);
            if (!media) return;
            const w = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
            const h = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
            if (!w || !h || (media instanceof HTMLVideoElement && media.readyState < 2)) return;
            const scale = Math.max(ATLAS_WIDTH / w, ATLAS_HEIGHT / h);
            context.save();
            context.beginPath();
            context.rect(x, y, ATLAS_WIDTH, ATLAS_HEIGHT);
            context.clip();
            context.drawImage(media, x + (ATLAS_WIDTH - w * scale) / 2, y + (ATLAS_HEIGHT - h * scale) / 2, w * scale, h * scale);
            context.restore();
          });
          gl.bindTexture(gl.TEXTURE_2D, texture);
          try {
            if (textureInitialized) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
            else {
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
              textureInitialized = true;
            }
          } catch (error) {
            console.error('Unable to upload experiment media to the marquee:', error);
            onUnavailable();
            return;
          }
        }
        gl.viewport(0, 0, pixelWidth, pixelHeight);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(resolution, width, height);
        gl.uniform1f(pixelRatio, ratio);
        gl.uniform3fv(offsets, positions.current);
        clockRef.current = reducedRef.current ? 0 : time / 1000;
        gl.uniform1f(clock, clockRef.current);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    } catch (error) {
      console.error('Unable to initialize the experiment marquee:', error);
      cleanup();
      onUnavailable();
      return;
    }
    const onContextLost = (event: Event) => {
      event.preventDefault();
      console.error('Experiment marquee graphics context was lost.');
      onUnavailable();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    return () => {
      canvas.removeEventListener('webglcontextlost', onContextLost);
      cleanup();
    };
  }, [items, inView, onUnavailable]);

  const pick = (clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const x = clientX - rect.left - rect.width / 2;
    let y = clientY - rect.top - rect.height / 2;
    const normalized = x / Math.max(rect.width / 2, 300);
    y /= 1 + 0.9 * normalized * normalized;
    const edge = smoothstep(0.52, 1.1, Math.abs(normalized));
    const squared = edge * edge;
    const depth = 1 + 0.7 * squared;
    const warpedX = x * (1 - 0.55 * squared * 0.35) / depth + 3.6 * edge * Math.sin(y * 6 / CARD_HEIGHT + clockRef.current * 1.3);
    const warpedY = y / (depth * (1 + 1.4 * squared * (0.55 + 0.45 * Math.min(Math.abs(y) / (rect.height / 2), 1.2))))
      + 1.62 * edge * Math.sin(x * 4 / CARD_WIDTH - clockRef.current * 1.1);
    const row = Math.floor(warpedY / PITCH + 1.5);
    if (row < 0 || row > 2) return null;
    const column = warpedX / STEP + positions.current[row];
    const slot = Math.floor(column + 0.5);
    const cornerX = Math.abs((column - slot) * STEP) - (CARD_WIDTH / 2 - 22);
    const cornerY = Math.abs(warpedY - (row - 1) * PITCH) - (CARD_HEIGHT / 2 - 22);
    if (Math.hypot(Math.max(cornerX, 0), Math.max(cornerY, 0)) + Math.min(Math.max(cornerX, cornerY), 0) > 22) return null;
    const index = ((slot + row * 4) % items.length + items.length) % items.length;
    return { row, item: items[index] };
  };

  const pointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const row = pick(event.clientX, event.clientY)?.row ?? Math.max(0, Math.min(2, Math.floor((event.clientY - rect.top - rect.height / 2) / PITCH + 1.5)));
    drag.current = { pointer: event.pointerId, row, x: event.clientX, start: positions.current[row], moved: false, lastX: event.clientX, lastTime: performance.now(), velocity: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="experiment-marquee__canvas"
        aria-label="Animated experiment gallery. Drag a row or use the arrow keys to move it."
        tabIndex={0}
        onPointerDown={pointerDown}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current || current.pointer !== event.pointerId) return;
          const distance = event.clientX - current.x;
          if (Math.abs(distance) > 5) current.moved = true;
          if (current.moved) {
            const now = performance.now();
            current.velocity = current.velocity * 0.4 - (event.clientX - current.lastX) / Math.max(1, now - current.lastTime) * 0.6 * 1000 / STEP;
            current.lastX = event.clientX;
            current.lastTime = now;
            positions.current[current.row] = current.start - distance / STEP;
          }
        }}
        onPointerUp={(event) => {
          const current = drag.current;
          if (!current || current.pointer !== event.pointerId) return;
          drag.current = null;
          if (!current.moved) {
            const hit = pick(event.clientX, event.clientY);
            if (hit) onSelect(hit.item);
          } else if (!reducedMotion) {
            velocities.current[current.row] = performance.now() - current.lastTime > 80 ? 0 : Math.max(-25, Math.min(25, current.velocity));
          }
        }}
        onPointerCancel={() => { drag.current = null; }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          const shift = event.key === 'ArrowRight' ? -0.5 : 0.5;
          positions.current = positions.current.map(value => value + shift);
        }}
      />
      <div className="experiment-marquee__media" aria-hidden="true">
        {items.map((item, index) => item.video ? (
          <video key={item.id} ref={node => { mediaRef.current[index] = node; }} crossOrigin="anonymous" src={item.video} muted loop playsInline preload="auto" onError={() => setFailedMedia(previous => [...previous, item.title])} />
        ) : (
          <img key={item.id} ref={node => { mediaRef.current[index] = node; }} crossOrigin="anonymous" src={item.image} alt="" onError={() => setFailedMedia(previous => [...previous, item.title])} />
        ))}
      </div>
      {failedMedia.length > 0 && <p className="sr-only" role="status">Unable to load media for {failedMedia.join(', ')}.</p>}
      <div className="experiment-marquee__accessible">
        <p>Choose an experiment:</p>
        {items.map(item => <button key={item.id} type="button" onClick={() => onSelect(item)}>{item.title} ({item.id})</button>)}
      </div>
    </>
  );
}
