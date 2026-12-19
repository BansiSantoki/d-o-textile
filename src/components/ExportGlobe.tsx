import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import worldData from 'world-atlas/countries-110m.json';

type LonLat = [number, number];
type Vec3 = [number, number, number];

interface ExportRoute {
  name: string;
  coords: LonLat;
  lift: number;
  speed: number;
  phase: number;
}

interface TopoGeometry {
  type: 'Polygon' | 'MultiPolygon';
  id?: string;
  properties?: { name?: string };
  arcs: number[][] | number[][][];
}

interface TopoWorld {
  transform: { scale: [number, number]; translate: [number, number] };
  arcs: number[][][];
  objects: {
    countries: {
      geometries: TopoGeometry[];
    };
  };
}

interface CountryShape {
  id: string;
  isIndia: boolean;
  rings: LonLat[][];
}

function buildCountryShapes(): CountryShape[] {
  const topo = worldData as unknown as TopoWorld;
  const [sx, sy] = topo.transform.scale;
  const [tx, ty] = topo.transform.translate;

  const decodedArcs: LonLat[][] = topo.arcs.map((arc) => {
    const pts: LonLat[] = [];
    let x = 0;
    let y = 0;
    for (const [dx, dy] of arc) {
      x += dx;
      y += dy;
      pts.push([x * sx + tx, y * sy + ty]);
    }
    return pts;
  });

  const decodeRing = (arcIndices: number[]): LonLat[] => {
    const ring: LonLat[] = [];
    for (const idx of arcIndices) {
      const pts = idx < 0 ? [...decodedArcs[~idx]].reverse() : decodedArcs[idx];
      if (ring.length > 0) {
        for (let i = 1; i < pts.length; i++) ring.push(pts[i]);
      } else {
        for (const p of pts) ring.push(p);
      }
    }
    return ring;
  };

  const shapes: CountryShape[] = [];
  for (const g of topo.objects.countries.geometries) {
    const rings: LonLat[][] = [];
    if (g.type === 'Polygon') {
      const polyArcs = g.arcs as number[][];
      if (polyArcs.length > 0) rings.push(decodeRing(polyArcs[0]));
    } else if (g.type === 'MultiPolygon') {
      const multiArcs = g.arcs as number[][][];
      for (const polyArcs of multiArcs) {
        if (polyArcs.length > 0) rings.push(decodeRing(polyArcs[0]));
      }
    }
    shapes.push({
      id: g.id ?? g.properties?.name ?? '',
      isIndia: g.id === '356' || g.properties?.name === 'India',
      rings,
    });
  }
  return shapes;
}

const WORLD_COUNTRIES = buildCountryShapes();

const ORIGIN_SURAT: LonLat = [72.83, 21.17];

const EXPORT_ROUTES: ExportRoute[] = [
  { name: 'Dubai', coords: [55.27, 25.2], lift: 0.14, speed: 0.42, phase: 0.05 },
  { name: 'Riyadh', coords: [46.67, 24.71], lift: 0.16, speed: 0.36, phase: 0.32 },
  { name: 'Istanbul', coords: [28.97, 41.01], lift: 0.24, speed: 0.33, phase: 0.58 },
  { name: 'Cairo', coords: [31.23, 30.04], lift: 0.22, speed: 0.35, phase: 0.18 },
  { name: 'Milan', coords: [9.19, 45.46], lift: 0.28, speed: 0.31, phase: 0.74 },
  { name: 'Frankfurt', coords: [8.68, 50.11], lift: 0.3, speed: 0.29, phase: 0.45 },
  { name: 'London', coords: [-0.12, 51.5], lift: 0.32, speed: 0.28, phase: 0.88 },
  { name: 'Casablanca', coords: [-7.59, 33.57], lift: 0.3, speed: 0.3, phase: 0.12 },
  { name: 'Lagos', coords: [3.38, 6.52], lift: 0.29, speed: 0.31, phase: 0.63 },
  { name: 'Nairobi', coords: [36.82, -1.29], lift: 0.21, speed: 0.37, phase: 0.41 },
  { name: 'Johannesburg', coords: [28.04, -26.2], lift: 0.27, speed: 0.32, phase: 0.79 },
  { name: 'Colombo', coords: [79.86, 6.93], lift: 0.1, speed: 0.48, phase: 0.26 },
  { name: 'Dhaka', coords: [90.41, 23.81], lift: 0.12, speed: 0.44, phase: 0.52 },
  { name: 'Bangkok', coords: [100.5, 13.75], lift: 0.17, speed: 0.39, phase: 0.69 },
  { name: 'Singapore', coords: [103.82, 1.35], lift: 0.19, speed: 0.38, phase: 0.15 },
  { name: 'Tokyo', coords: [139.69, 35.69], lift: 0.28, speed: 0.31, phase: 0.84 },
  { name: 'Sydney', coords: [151.21, -33.87], lift: 0.34, speed: 0.27, phase: 0.37 },
  { name: 'New York', coords: [-74.0, 40.71], lift: 0.38, speed: 0.25, phase: 0.55 },
  { name: 'São Paulo', coords: [-46.63, -23.55], lift: 0.4, speed: 0.24, phase: 0.92 },
];

const DEG2RAD = Math.PI / 180;

function lonLatToUnit(lon: number, lat: number): Vec3 {
  const rLon = lon * DEG2RAD;
  const rLat = lat * DEG2RAD;
  const cosLat = Math.cos(rLat);
  return [cosLat * Math.sin(rLon), Math.sin(rLat), cosLat * Math.cos(rLon)];
}

/** Rotate a unit vector into camera space centered at (lon0, lat0) */
function toViewSpace(lon: number, lat: number, lon0: number, lat0: number): Vec3 {
  const dLon = (lon - lon0) * DEG2RAD;
  const rLat = lat * DEG2RAD;
  const rLat0 = lat0 * DEG2RAD;
  const cosLat = Math.cos(rLat);
  const sinLat = Math.sin(rLat);
  const cosLat0 = Math.cos(rLat0);
  const sinLat0 = Math.sin(rLat0);

  const x = cosLat * Math.sin(dLon);
  const y = cosLat0 * sinLat - sinLat0 * cosLat * Math.cos(dLon);
  const z = sinLat0 * sinLat + cosLat0 * cosLat * Math.cos(dLon);
  return [x, y, z];
}

function worldVecToViewSpace(v: Vec3, lon0: number, lat0: number): Vec3 {
  const rLon0 = lon0 * DEG2RAD;
  const rLat0 = lat0 * DEG2RAD;
  const cosLon0 = Math.cos(rLon0);
  const sinLon0 = Math.sin(rLon0);
  const cosLat0 = Math.cos(rLat0);
  const sinLat0 = Math.sin(rLat0);

  const x1 = v[0] * cosLon0 - v[2] * sinLon0;
  const y1 = v[1];
  const z1 = v[0] * sinLon0 + v[2] * cosLon0;

  const x2 = x1;
  const y2 = y1 * cosLat0 - z1 * sinLat0;
  const z2 = y1 * sinLat0 + z1 * cosLat0;
  return [x2, y2, z2];
}

/** Sutherland-Hodgman clip against z >= 0 horizon plane */
function clipPolygonToHorizon(verts: Vec3[]): Vec3[] {
  if (verts.length < 3) return [];
  const out: Vec3[] = [];
  for (let i = 0; i < verts.length; i++) {
    const a = verts[i];
    const b = verts[(i + 1) % verts.length];
    const aIn = a[2] >= 0;
    const bIn = b[2] >= 0;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = a[2] / (a[2] - b[2]);
      const ix = a[0] + t * (b[0] - a[0]);
      const iy = a[1] + t * (b[1] - a[1]);
      const len = Math.hypot(ix, iy) || 1;
      out.push([ix / len, iy / len, 0]);
    } else if (!aIn && bIn) {
      const t = a[2] / (a[2] - b[2]);
      const ix = a[0] + t * (b[0] - a[0]);
      const iy = a[1] + t * (b[1] - a[1]);
      const len = Math.hypot(ix, iy) || 1;
      out.push([ix / len, iy / len, 0]);
      out.push(b);
    }
  }
  return out;
}

function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 0.0001) return a;
  const sinO = Math.sin(omega);
  const w1 = Math.sin((1 - t) * omega) / sinO;
  const w2 = Math.sin(t * omega) / sinO;
  return [a[0] * w1 + b[0] * w2, a[1] * w1 + b[1] * w2, a[2] * w1 + b[2] * w2];
}

export function ExportGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lon0 = 56;
    let lat0 = 19;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastTime = performance.now();

    const originVec = lonLatToUnit(ORIGIN_SURAT[0], ORIGIN_SURAT[1]);
    const routeEndVecs = EXPORT_ROUTES.map((r) => lonLatToUnit(r.coords[0], r.coords[1]));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      lon0 -= dx * 0.35;
      lat0 = Math.max(-45, Math.min(55, lat0 + dy * 0.25));
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reduce && !dragging) {
        lon0 = (lon0 + dt * 11.5) % 360;
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.45;

      // Clip interior of sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Clear 3D Ocean Sphere shading
      const ocean = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.32, R * 0.08, cx, cy, R * 1.05);
      ocean.addColorStop(0, '#465a6e');
      ocean.addColorStop(0.45, '#2a3948');
      ocean.addColorStop(0.82, '#18222d');
      ocean.addColorStop(1, '#101720');
      ctx.fillStyle = ocean;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Subtle latitude / longitude graticule
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 0.7;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const [vx, vy, vz] = toViewSpace(lon, lat, lon0, lat0);
          if (vz >= 0) {
            const sx = cx + vx * R;
            const sy = cy - vy * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -150; lon <= 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const [vx, vy, vz] = toViewSpace(lon, lat, lon0, lat0);
          if (vz >= 0) {
            const sx = cx + vx * R;
            const sy = cy - vy * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Draw all 177 real world countries with accurate borders
      let indiaCountry: CountryShape | null = null;
      for (const country of WORLD_COUNTRIES) {
        if (country.isIndia) {
          indiaCountry = country;
          continue;
        }
        for (const ring of country.rings) {
          const viewVerts = ring.map(([lon, lat]) => toViewSpace(lon, lat, lon0, lat0));
          const clipped = clipPolygonToHorizon(viewVerts);
          if (clipped.length < 3) continue;

          ctx.beginPath();
          clipped.forEach(([vx, vy], idx) => {
            const sx = cx + vx * R;
            const sy = cy - vy * R;
            if (idx === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.closePath();
          ctx.fillStyle = 'rgba(176, 192, 206, 0.36)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(218, 193, 146, 0.56)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Draw India on top in glowing cyan
      if (indiaCountry) {
        for (const ring of indiaCountry.rings) {
          const viewVerts = ring.map(([lon, lat]) => toViewSpace(lon, lat, lon0, lat0));
          const clipped = clipPolygonToHorizon(viewVerts);
          if (clipped.length < 3) continue;

          ctx.beginPath();
          clipped.forEach(([vx, vy], idx) => {
            const sx = cx + vx * R;
            const sy = cy - vy * R;
            if (idx === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.closePath();
          ctx.fillStyle = 'rgba(64, 212, 228, 0.68)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(148, 244, 252, 0.96)';
          ctx.lineWidth = 1.3;
          ctx.stroke();
        }
      }

      ctx.restore(); // end sphere clip

      // Crisp sphere edge ring
      ctx.strokeStyle = 'rgba(170, 200, 225, 0.32)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // 3D Elevated Export Arcs from Surat, India
      const timeSec = now / 1000;
      const steps = 44;

      EXPORT_ROUTES.forEach((route, idx) => {
        const endVec = routeEndVecs[idx];
        const pts: Array<{ sx: number; sy: number; visible: boolean; t: number }> = [];

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const p = slerp(originVec, endVec, t);
          const v = worldVecToViewSpace(p, lon0, lat0);
          const alt = 1 + route.lift * Math.sin(Math.PI * t);
          const vx = v[0] * alt;
          const vy = v[1] * alt;
          const vz = v[2] * alt;
          const radial2D = Math.hypot(vx, vy);
          const visible = vz >= 0 || radial2D >= 1.0;
          pts.push({ sx: cx + vx * R, sy: cy - vy * R, visible, t });
        }

        ctx.save();
        ctx.beginPath();
        let penDown = false;
        for (const pt of pts) {
          if (pt.visible) {
            if (!penDown) {
              ctx.moveTo(pt.sx, pt.sy);
              penDown = true;
            } else {
              ctx.lineTo(pt.sx, pt.sy);
            }
          } else {
            penDown = false;
          }
        }
        ctx.strokeStyle = 'rgba(218, 192, 132, 0.52)';
        ctx.lineWidth = 1.05;
        ctx.stroke();

        if (!reduce) {
          const headT = (timeSec * route.speed + route.phase) % 1;
          const tailLen = 0.22;
          ctx.beginPath();
          let pulseDown = false;
          for (const pt of pts) {
            const dist = headT - pt.t;
            if (pt.visible && dist >= 0 && dist <= tailLen) {
              if (!pulseDown) {
                ctx.moveTo(pt.sx, pt.sy);
                pulseDown = true;
              } else {
                ctx.lineTo(pt.sx, pt.sy);
              }
            } else {
              pulseDown = false;
            }
          }
          ctx.strokeStyle = 'rgba(255, 232, 168, 0.92)';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          const headP = slerp(originVec, endVec, headT);
          const hv = worldVecToViewSpace(headP, lon0, lat0);
          const hAlt = 1 + route.lift * Math.sin(Math.PI * headT);
          const hvx = hv[0] * hAlt;
          const hvy = hv[1] * hAlt;
          const hvz = hv[2] * hAlt;
          if (hvz >= 0 || Math.hypot(hvx, hvy) >= 1.0) {
            ctx.fillStyle = '#FFF5D1';
            ctx.beginPath();
            ctx.arc(cx + hvx * R, cy - hvy * R, 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        const endView = worldVecToViewSpace(endVec, lon0, lat0);
        if (endView[2] > 0.02) {
          const ex = cx + endView[0] * R;
          const ey = cy - endView[1] * R;
          ctx.fillStyle = 'rgba(245, 224, 168, 0.35)';
          ctx.beginPath();
          ctx.arc(ex, ey, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFF7DF';
          ctx.beginPath();
          ctx.arc(ex, ey, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Surat, India origin hub pulse
      const origView = worldVecToViewSpace(originVec, lon0, lat0);
      if (origView[2] > 0) {
        const ox = cx + origView[0] * R;
        const oy = cy - origView[1] * R;
        const pulse = reduce ? 1 : 0.75 + 0.35 * Math.sin(timeSec * 3.2);
        ctx.save();
        ctx.fillStyle = 'rgba(130, 245, 255, 0.32)';
        ctx.beginPath();
        ctx.arc(ox, oy, 8.5 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 232, 168, 0.65)';
        ctx.beginPath();
        ctx.arc(ox, oy, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ox, oy, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, [reduce]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#161616] p-3 shadow-card sm:p-4">
      <div className="relative aspect-square w-full max-h-[420px]">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive rotating 3D globe showing export reach from Surat, India to all global countries"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />
      </div>
    </div>
  );
}
