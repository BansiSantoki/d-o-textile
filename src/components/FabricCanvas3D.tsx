import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FabricCanvas3DProps {
  className?: string;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

// Smooth 2D noise for organic silk drape
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fabricHeight(vec2 uv, float t, vec2 mouse) {
  float wave1 = sin(uv.x * 4.2 + uv.y * 2.1 + t * 0.45) * 0.45;
  float wave2 = cos(uv.x * 2.6 - uv.y * 3.8 + t * 0.32) * 0.35;
  float fold = sin((uv.x + uv.y * 0.7) * 7.5 - t * 0.55 + noise(uv * 2.5 + t * 0.08) * 2.4) * 0.22;

  float dist = length(uv - mouse);
  float ripple = exp(-dist * 3.2) * sin(dist * 12.0 - t * 1.4) * 0.14;

  return wave1 + wave2 + fold + ripple;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);

  float t = u_time;
  float eps = 0.015;
  float h = fabricHeight(p, t, m);
  float hx = fabricHeight(p + vec2(eps, 0.0), t, m);
  float hy = fabricHeight(p + vec2(0.0, eps), t, m);

  vec3 normal = normalize(vec3((h - hx) * 2.8, (h - hy) * 2.8, 1.0));
  vec3 lightDir = normalize(vec3(0.45 + (u_mouse.x - 0.5) * 0.5, 0.6 + (u_mouse.y - 0.5) * 0.4, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);

  float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
  float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 28.0);
  float rim = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.5);

  // Subtle twill micro-weave texture
  float weave = sin(uv.x * 360.0 + uv.y * 120.0) * 0.5 + sin(uv.y * 360.0 - uv.x * 90.0) * 0.5;
  float weaveMask = 0.96 + 0.04 * weave;

  vec3 deepNavy = vec3(0.078, 0.169, 0.212);    // #142B36
  vec3 charcoal = vec3(0.118, 0.145, 0.157);    // #1E2528
  vec3 navyLight = vec3(0.125, 0.245, 0.305);   // luminous navy ridge
  vec3 champGold = vec3(0.718, 0.604, 0.408);   // #B79A68

  vec3 base = mix(charcoal, deepNavy, clamp(h * 0.5 + 0.5, 0.0, 1.0));
  vec3 col = mix(base, navyLight, diff * 0.55) * weaveMask;
  col += champGold * spec * 0.32;
  col += champGold * rim * 0.12;

  // Soft editorial vignette
  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  col *= mix(0.76, 1.0, vig);

  outColor = vec4(col, 1.0);
}
`;

export function FabricCanvas3D({ className = '' }: FabricCanvas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return;

    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    let targetX = 0.65;
    let targetY = 0.45;
    let curX = 0.65;
    let curY = 0.45;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      if (!document.hidden) {
        resize();
        curX += (targetX - curX) * 0.05;
        curY += (targetY - curY) * 0.05;

        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(timeLoc, (now - start) * 0.001);
        gl.uniform2f(resLoc, canvas.width, canvas.height);
        gl.uniform2f(mouseLoc, curX, curY);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reduce]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 72% 38%, rgba(183,154,104,0.14) 0%, rgba(20,43,54,0.92) 52%, #1E2528 100%)',
        }}
      />
      {!reduce && (
        <canvas
          ref={canvasRef}
          className="h-full w-full opacity-95"
          style={{ display: 'block' }}
        />
      )}
    </div>
  );
}
