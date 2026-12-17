import { useEffect, useRef, useState } from 'react';

export type PaperProject = {
  year: number;
  period: string;
  title: string;
  category: string;
  summary: string;
  link: string;
  image: string;
  color: string;
};

const VERTEX = `
attribute vec2 aPosition;
attribute vec2 aUv;
attribute vec2 aCrease;
uniform vec2 uViewport;
uniform float uWidth;
uniform float uC;
uniform float uSeed;
uniform vec2 uHover;
varying vec2 vUv;
varying vec3 vSurface;
varying float vAO;

void main() {
  vUv = aUv;
  vec2 p = aPosition;
  float c = clamp(uC, 0.0, 1.0);
  float bend = sin(3.14159265 * c);
  float r = length(p);
  float edge = r / 0.8004;
  float angle = atan(p.y + 0.00001, p.x + 0.00001);
  float shrink = 1.0 - 0.17 * smoothstep(0.0, 0.7, c);
  float wrap = max(mix(0.0, 2.8, smoothstep(0.04, 0.9, c)), 0.0015);
  float lump = 1.0 + c * (0.09 * sin(3.0 * angle + uSeed * 6.283) + 0.06 * sin(5.0 * angle - uSeed * 17.0));
  float phi = wrap * edge * lump;
  float radius = 0.8004 * shrink / wrap;
  float twist = (uSeed - 0.5) * 2.6 * bend * edge;
  vec2 turned = vec2(p.x * cos(twist) - p.y * sin(twist), p.x * sin(twist) + p.y * cos(twist));
  vec2 dir = turned / max(r, 0.00001);
  float s = sin(phi);
  float sinc = phi < 0.0001 ? 1.0 : s / phi;
  vec3 surface = vec3(turned * shrink * lump * sinc, -2.0 * radius * pow(sin(phi * 0.5), 2.0));
  vec3 normal = vec3(dir * s, cos(phi));
  float seed = uSeed * 40.0;
  float buckle = bend * 0.075 * (sin(p.x * 7.0 + seed) * cos(p.y * 5.0 - seed * 0.7) + 0.6 * sin((p.x + p.y) * 11.0 + seed * 1.3));
  float ball = smoothstep(0.35, 1.0, c);
  float crease = aCrease.x * 0.05 * smoothstep(0.0, 0.3, c) * (1.0 - 0.65 * ball) + aCrease.y * 0.095 * ball;
  float roll = smoothstep(0.5, 1.0, edge) * bend * 0.16 * (0.6 + 0.4 * sin(angle * 4.0 + seed));
  vec2 hd = p - uHover;
  float touch = exp(-dot(hd, hd) / 0.03) * (1.0 - c) * step(-1.0, uHover.x);
  surface += normal * (buckle - roll + crease + aCrease.x * 0.022 * touch - 0.024 * touch);
  surface.z += radius * smoothstep(0.3, 1.0, c);
  float rotation = (uSeed < 0.5 ? -1.0 : 1.0) * (0.35 + uSeed * 0.85) * c * c * (3.0 - 2.0 * c);
  surface.xy = mat2(cos(rotation), sin(rotation), -sin(rotation), cos(rotation)) * surface.xy;
  float tilt = (uSeed < 0.5 ? -1.0 : 1.0) * 0.45 * bend;
  surface.xz = mat2(cos(tilt), sin(tilt), -sin(tilt), cos(tilt)) * surface.xz;
  vSurface = surface;
  vAO = 1.0 - 0.55 * clamp(-mix(aCrease.x, aCrease.y, ball) * 1.7, 0.0, 1.0) * smoothstep(0.0, 0.5, c + touch * 0.4)
    - 0.22 * smoothstep(1.6, 3.0, phi) * c;
  float perspective = 1.0 / (1.0 - surface.z * 0.28);
  gl_Position = vec4(surface.xy * perspective * uWidth * 2.0 / uViewport, 0.0, 1.0);
}
`;

const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D uMap;
uniform float uC;
varying vec2 vUv;
varying vec3 vSurface;
varying float vAO;
void main() {
  vec4 paper = texture2D(uMap, vUv);
  vec3 normal = normalize(cross(dFdx(vSurface), dFdy(vSurface)));
  vec3 light = normalize(vec3(-0.42, 0.58, 0.72));
  float lighting = (0.3 + 0.7 * max(dot(normal, light), 0.0) + 0.12 * max(dot(normal, vec3(0.6, -0.3, 0.5)), 0.0)) / (0.3 + 0.7 * light.z);
  vec3 base = gl_FrontFacing ? paper.rgb : mix(vec3(0.93, 0.92, 0.9), paper.rgb, 0.14);
  gl_FragColor = vec4(base * mix(1.0, lighting * vAO, smoothstep(0.0, 0.25, uC)), paper.a);
}
`;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const result = gl.createShader(type);
  if (!result) throw new Error('Could not allocate paper shader.');
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(result);
    gl.deleteShader(result);
    throw new Error(`Could not compile paper shader: ${message}`);
  }
  return result;
}

function drawPoster(project: PaperProject, index: number, image: HTMLImageElement | undefined) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1000;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create project artwork.');
  ctx.fillStyle = project.color;
  ctx.fillRect(0, 0, 800, 1000);
  ctx.fillStyle = '#292929';
  ctx.font = '600 19px sans-serif';
  ctx.fillText('SELECTED WORK', 55, 66);
  ctx.fillText('PUJAN ADHIKARY', 55, 91);
  ctx.textAlign = 'right';
  ctx.fillText(project.period, 745, 66);
  ctx.textAlign = 'left';
  ctx.font = '600 18px sans-serif';
  ctx.fillText(project.category.toUpperCase(), 55, 208, 690);
  ctx.font = '96px Georgia, serif';
  const lines: string[] = [];
  let line = '';
  for (const word of project.title.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > 690) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  lines.forEach((text, i) => ctx.fillText(text, 55, 300 + i * 95));
  const imageTop = 570;
  const imageHeight = 315;
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(55, imageTop, 690, imageHeight);
  if (image?.naturalWidth && image.naturalHeight) {
    const scale = Math.max(690 / image.naturalWidth, imageHeight / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(55, imageTop, 690, imageHeight);
    ctx.clip();
    ctx.drawImage(image, 55 + (690 - w) / 2, imageTop + (imageHeight - h) / 2, w, h);
    ctx.restore();
  }
  ctx.fillStyle = '#292929';
  ctx.font = '600 19px sans-serif';
  ctx.fillText(`PROJECT ${String(index + 1).padStart(2, '0')}`, 55, 945);
  ctx.textAlign = 'right';
  ctx.fillText('DESIGN ARCHIVE', 745, 945);
  return canvas;
}

function mesh() {
  const cols = 80;
  const rows = 100;
  const data: number[] = [];
  const indices: number[] = [];
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      const px = x / cols - 0.5;
      const py = (y / rows - 0.5) * 1.25;
      let fine = 0;
      let coarse = 0;
      for (let i = 0; i < 32; i++) {
        const angle = i * 2.39996;
        const offset = Math.sin(i * 78.233) * 0.42;
        const fold = Math.abs(px * Math.cos(angle) + py * Math.sin(angle) - offset);
        const ridge = Math.max(0, 1 - fold * (i < 8 ? 12 : 35));
        if (i < 8) coarse += ridge * (i % 2 ? 1 : -1);
        else fine += ridge * (i % 2 ? 1 : -1);
      }
      data.push(px, py, x / cols, 1 - y / rows, fine * 0.45, coarse * 0.45);
      if (x < cols && y < rows) {
        const a = y * (cols + 1) + x;
        indices.push(a, a + 1, a + cols + 1, a + 1, a + cols + 2, a + cols + 1);
      }
    }
  }
  return { data: new Float32Array(data), indices: new Uint16Array(indices) };
}

type Props = {
  projects: PaperProject[];
  index: number;
  crumple: number;
  hover: [number, number];
};

export default function ProjectPaper({ projects, index, crumple, hover }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ index, crumple, hover });
  const renderRef = useRef<() => void>(() => {});
  const [fallback, setFallback] = useState(false);
  stateRef.current = { index, crumple, hover };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl || !gl.getExtension('OES_standard_derivatives')) {
      console.error('WebGL paper rendering is unavailable; showing the static project artwork.');
      setFallback(true);
      return;
    }
    let vertex: WebGLShader | null = null;
    let fragment: WebGLShader | null = null;
    let program: WebGLProgram | null = null;
    let vertexBuffer: WebGLBuffer | null = null;
    let indexBuffer: WebGLBuffer | null = null;
    let texture: WebGLTexture | null = null;
    const images: (HTMLImageElement | undefined)[] = [];
    let disposed = false;
    let uploadedIndex = -1;
    const cleanup = () => {
      disposed = true;
      images.forEach(image => { if (image) { image.onload = null; image.onerror = null; } });
      if (texture) gl.deleteTexture(texture);
      if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
      if (indexBuffer) gl.deleteBuffer(indexBuffer);
      if (program) gl.deleteProgram(program);
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
    };

    try {
      vertex = shader(gl, gl.VERTEX_SHADER, VERTEX);
      fragment = shader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
      program = gl.createProgram();
      if (!program) throw new Error('Could not allocate paper program.');
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Could not link paper program: ${gl.getProgramInfoLog(program)}`);
      gl.useProgram(program);
      const geometry = mesh();
      vertexBuffer = gl.createBuffer();
      indexBuffer = gl.createBuffer();
      texture = gl.createTexture();
      if (!vertexBuffer || !indexBuffer || !texture) throw new Error('Could not allocate paper geometry.');
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, geometry.data, gl.STATIC_DRAW);
      for (const [name, offset] of [['aPosition', 0], ['aUv', 8], ['aCrease', 16]] as const) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 24, offset);
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const viewport = gl.getUniformLocation(program, 'uViewport');
      const width = gl.getUniformLocation(program, 'uWidth');
      const amount = gl.getUniformLocation(program, 'uC');
      const seed = gl.getUniformLocation(program, 'uSeed');
      const hoverPosition = gl.getUniformLocation(program, 'uHover');
      gl.uniform1i(gl.getUniformLocation(program, 'uMap'), 0);

      const render = () => {
        if (disposed || gl.isContextLost()) return;
        const rect = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.max(1, Math.round(rect.width * ratio));
        const pixelHeight = Math.max(1, Math.round(rect.height * ratio));
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
        }
        const current = stateRef.current;
        if (uploadedIndex !== current.index) {
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawPoster(projects[current.index], current.index, images[current.index]));
          uploadedIndex = current.index;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(viewport, canvas.width, canvas.height);
        gl.uniform1f(width, Math.min(canvas.width * 0.82, canvas.height * 0.75 / 1.25));
        gl.uniform1f(amount, current.crumple);
        gl.uniform1f(seed, [0.27, 0.62, 0.84][current.index % 3]);
        gl.uniform2f(hoverPosition, current.hover[0], current.hover[1]);
        gl.drawElements(gl.TRIANGLES, geometry.indices.length, gl.UNSIGNED_SHORT, 0);
      };
      renderRef.current = render;
      projects.forEach((project, i) => {
        const image = new Image();
        images[i] = image;
        image.onload = () => { if (disposed) return; if (stateRef.current.index === i) { uploadedIndex = -1; render(); } };
        image.onerror = () => console.error(`Could not load project artwork: ${project.image}`);
        image.src = project.image;
      });
      const observer = new ResizeObserver(render);
      observer.observe(canvas);
      const onContextLost = (event: Event) => {
        event.preventDefault();
        console.error('Project paper graphics context was lost; showing static artwork.');
        setFallback(true);
      };
      canvas.addEventListener('webglcontextlost', onContextLost);
      render();
      return () => {
        observer.disconnect();
        canvas.removeEventListener('webglcontextlost', onContextLost);
        renderRef.current = () => {};
        cleanup();
      };
    } catch (error) {
      console.error('Could not initialize project paper; showing static artwork:', error);
      cleanup();
      setFallback(true);
    }
  }, [projects]);

  useEffect(() => { renderRef.current(); }, [index, crumple, hover]);

  const project = projects[index];
  return (
    <>
      <canvas ref={canvasRef} className="project-paper__canvas" aria-hidden="true" />
      {fallback && (
        <div className="project-paper__fallback" style={{ backgroundColor: project.color }} aria-hidden="true">
          <div className="project-paper__fallback-meta"><span>Selected work<br />Pujan Adhikary</span><span>{project.period}</span></div>
          <div><small>{project.category}</small><p>{project.title}</p></div>
          <img src={project.image} alt="" />
          <div className="project-paper__fallback-meta"><span>Project {String(index + 1).padStart(2, '0')}</span><span>Design archive</span></div>
        </div>
      )}
    </>
  );
}
