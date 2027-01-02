'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

export interface LightRaysBackgroundProps {
  className?: string;
  /** Optional Background Studio exported looping video (MP4/WebM) */
  videoSrc?: string;
  /** Intensity multiplier for the cobalt light rays (default 1) */
  intensity?: number;
}

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Volumetric Cobalt Light Rays + Topographic Aurora Ridgeline inspired by React Bits Background Studio
const FRAGMENT_SHADER = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_intensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p *= 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = v_uv;
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;

  // Origin drifts gently with pointer
  vec2 origin = vec2(0.32 + (u_mouse.x - 0.5) * 0.25, 0.62 + (0.5 - u_mouse.y) * 0.16);
  vec2 delta = p - origin;
  float angle = atan(delta.y, delta.x);
  float dist = length(delta);

  // Sweeping light rays
  float rayWave1 = sin(angle * 7.0 + u_time * 0.45 + fbm(vec2(angle * 2.0, u_time * 0.18)) * 2.4);
  float rayWave2 = sin(angle * 13.0 - u_time * 0.32 + dist * 3.0);
  float rays = pow(max(0.0, rayWave1 * 0.55 + rayWave2 * 0.45 + 0.35), 2.3);
  rays *= exp(-dist * 1.15);

  // Subtle flowing ridgeline wave across bottom
  float ridgeNoise = fbm(vec2(uv.x * 3.2 + u_time * 0.08, uv.y * 2.0 - u_time * 0.05));
  float ridge = smoothstep(0.18, 0.62, ridgeNoise) * smoothstep(0.95, 0.15, uv.y);

  // Topographic contour lines
  float contour = abs(fract(ridgeNoise * 7.0) - 0.5);
  float contourLine = (1.0 - smoothstep(0.0, 0.045, contour)) * 0.18 * smoothstep(0.85, 0.1, uv.y);

  // Hardware Shop midnight-cobalt palette
  vec3 baseDeep = vec3(0.035, 0.055, 0.145);   // #090e25
  vec3 cobalt = vec3(0.075, 0.205, 0.62);      // #13349e
  vec3 electric = vec3(0.32, 0.52, 0.98);      // #5285fa
  vec3 ice = vec3(0.72, 0.78, 1.0);            // #b8c4ff
  vec3 emberAccent = vec3(0.95, 0.44, 0.22);   // subtle tertiary hardware warmth

  vec3 col = baseDeep;
  col += cobalt * ridge * 0.85;
  col += electric * rays * 0.92 * u_intensity;
  col += ice * pow(rays, 2.2) * 0.45 * u_intensity;
  col += ice * contourLine;

  // Subtle warm hardware highlight near lower-left corner
  float emberGlow = exp(-length(p - vec2(-0.62, -0.35)) * 2.8) * 0.22;
  col += emberAccent * emberGlow;

  // Vignette for crisp typography contrast
  float vignette = smoothstep(1.35, 0.25, length((uv - 0.5) * vec2(1.15, 1.25)));
  col *= mix(0.62, 1.0, vignette);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function LightRaysBackground({
  className,
  videoSrc,
  intensity = 1,
}: LightRaysBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    if (videoSrc) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const intensityLoc = gl.getUniformLocation(program, 'u_intensity');

    const mouse = { x: 0.65, y: 0.35, tx: 0.65, ty: 0.35 };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.tx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      mouse.ty = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl!.viewport(0, 0, width, height);
      }
    };

    resize();
    setWebglReady(true);

    const startTime = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      const elapsed = (now - startTime) * 0.001;

      gl!.uniform1f(timeLoc, elapsed);
      gl!.uniform2f(resLoc, canvas.width, canvas.height);
      gl!.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl!.uniform1f(intensityLoc, intensity);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(startTime);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      gl?.deleteProgram(program);
      gl?.deleteShader(vs);
      gl?.deleteShader(fs);
      gl?.deleteBuffer(buffer);
    };
  }, [intensity, videoSrc]);

  if (videoSrc) {
    return (
      <video
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={cn('absolute inset-0 w-full h-full object-cover pointer-events-none', className)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 overflow-hidden pointer-events-none',
        'bg-[radial-gradient(ellipse_at_75%_20%,rgba(59,130,246,0.42),transparent_55%),radial-gradient(ellipse_at_15%_85%,rgba(234,88,12,0.18),transparent_48%),linear-gradient(135deg,#080d22_0%,#0f1d4d_52%,#090e24_100%)]',
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className={cn(
          'w-full h-full block transition-opacity duration-500',
          webglReady ? 'opacity-100' : 'opacity-0'
        )}
      />
    </div>
  );
}
