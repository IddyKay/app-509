// Interactive 3D Rotating Architectural Pattern Wireframe of Loom 300 Heavyweight Tee
interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.42;
  const baseSpeed = 0.0075;
  let hoverBoost = 0;
  let rafId = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const onEnter = () => {
    hoverBoost = 0.018;
  };
  const onLeave = () => {
    hoverBoost = 0;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Horizontal torso rings (elliptical cross-section: rx wide, rz deep)
  const torsoRings = [
    { y: 0.72, rx: 0.25, rz: 0.16, accent: true }, // top bound collar
    { y: 0.63, rx: 0.27, rz: 0.17, accent: true }, // base of ribbed collar
    { y: 0.42, rx: 0.62, rz: 0.22, accent: false }, // upper chest / shoulder line
    { y: 0.12, rx: 0.6, rz: 0.23, accent: false }, // mid chest
    { y: -0.22, rx: 0.59, rz: 0.22, accent: false }, // waist
    { y: -0.58, rx: 0.58, rz: 0.21, accent: false }, // lower body
    { y: -0.78, rx: 0.58, rz: 0.2, accent: false }, // bottom hem
  ];

  // Build front/back silhouette outlines & left/right dropped sleeves
  const leftSleeveOuter: Vec3[] = [
    { x: -0.62, y: 0.48, z: 0 },
    { x: -0.96, y: 0.14, z: 0 },
  ];
  const leftSleeveInner: Vec3[] = [
    { x: -0.58, y: 0.12, z: 0 },
    { x: -0.74, y: -0.04, z: 0 },
  ];
  const rightSleeveOuter: Vec3[] = [
    { x: 0.62, y: 0.48, z: 0 },
    { x: 0.96, y: 0.14, z: 0 },
  ];
  const rightSleeveInner: Vec3[] = [
    { x: 0.58, y: 0.12, z: 0 },
    { x: 0.74, y: -0.04, z: 0 },
  ];

  const project = (pt: Vec3, cosT: number, sinT: number, cx: number, cy: number, scale: number) => {
    const rx = pt.x * cosT + pt.z * sinT;
    const rz = -pt.x * sinT + pt.z * cosT;
    const tilt = 0.22; // subtle architectural downward tilt
    const py = pt.y + rz * tilt;
    return {
      x: cx + rx * scale,
      y: cy - py * scale,
      z: rz,
    };
  };

  const drawSleeve = (
    outer: Vec3[],
    inner: Vec3[],
    cosT: number,
    sinT: number,
    cx: number,
    cy: number,
    scale: number,
    strokeMain: string,
    strokeAccent: string
  ) => {
    const segs = 12;
    const armMid0: Vec3 = {
      x: (outer[0].x + inner[0].x) * 0.5,
      y: (outer[0].y + inner[0].y) * 0.5,
      z: 0,
    };
    const armMid1: Vec3 = {
      x: (outer[1].x + inner[1].x) * 0.5,
      y: (outer[1].y + inner[1].y) * 0.5,
      z: 0,
    };

    const rx0 = (outer[0].x - inner[0].x) * 0.5;
    const ry0 = (outer[0].y - inner[0].y) * 0.5;
    const rx1 = (outer[1].x - inner[1].x) * 0.5;
    const ry1 = (outer[1].y - inner[1].y) * 0.5;
    const rz0 = 0.16;
    const rz1 = 0.13;

    // Shoulder seam ring & sleeve cuff ring
    const drawLoop = (mid: Vec3, dx: number, dy: number, dz: number, color: string) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      for (let i = 0; i <= segs; i++) {
        const phi = (i * Math.PI * 2) / segs;
        const p = project(
          {
            x: mid.x + Math.cos(phi) * dx,
            y: mid.y + Math.cos(phi) * dy,
            z: Math.sin(phi) * dz,
          },
          cosT,
          sinT,
          cx,
          cy,
          scale
        );
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    };

    drawLoop(armMid0, rx0, ry0, rz0, strokeAccent);
    drawLoop(armMid1, rx1, ry1, rz1, strokeMain);

    // Sleeve longitudinal ribs
    for (let i = 0; i < 6; i++) {
      const phi = (i * Math.PI * 2) / 6;
      const p0 = project(
        {
          x: armMid0.x + Math.cos(phi) * rx0,
          y: armMid0.y + Math.cos(phi) * ry0,
          z: Math.sin(phi) * rz0,
        },
        cosT,
        sinT,
        cx,
        cy,
        scale
      );
      const p1 = project(
        {
          x: armMid1.x + Math.cos(phi) * rx1,
          y: armMid1.y + Math.cos(phi) * ry1,
          z: Math.sin(phi) * rz1,
        },
        cosT,
        sinT,
        cx,
        cy,
        scale
      );
      ctx.beginPath();
      ctx.strokeStyle = i % 3 === 0 ? strokeAccent : strokeMain;
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
  };

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const strokeMain = isDark
      ? 'rgba(239, 243, 241, 0.24)'
      : 'rgba(17, 22, 20, 0.2)';
    const strokeAccent = isDark
      ? 'rgba(104, 146, 110, 0.82)'
      : 'rgba(61, 87, 64, 0.78)';

    const cx = w * 0.67;
    const cy = h * 0.45;
    const scale = Math.min(w, h) * 0.42;

    if (!prefersReduced) {
      angle += baseSpeed + hoverBoost;
    }

    const cosT = Math.cos(angle);
    const sinT = Math.sin(angle);
    ctx.lineWidth = Math.max(1.15, w / 440);

    // Draw horizontal elliptical rings across collar, chest, waist, and hem
    const ringSegs = 28;
    for (let i = 0; i < torsoRings.length; i++) {
      const ring = torsoRings[i];
      ctx.beginPath();
      ctx.strokeStyle = ring.accent ? strokeAccent : strokeMain;
      for (let s = 0; s <= ringSegs; s++) {
        const phi = (s * Math.PI * 2) / ringSegs;
        const p = project(
          {
            x: Math.cos(phi) * ring.rx,
            y: ring.y,
            z: Math.sin(phi) * ring.rz,
          },
          cosT,
          sinT,
          cx,
          cy,
          scale
        );
        if (s === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // Draw torso longitudinal meridians connecting hem to collar
    const meridians = 12;
    for (let m = 0; m < meridians; m++) {
      const phi = (m * Math.PI * 2) / meridians;
      ctx.beginPath();
      ctx.strokeStyle = m % 3 === 0 ? strokeAccent : strokeMain;
      for (let i = 0; i < torsoRings.length; i++) {
        const ring = torsoRings[i];
        const p = project(
          {
            x: Math.cos(phi) * ring.rx,
            y: ring.y,
            z: Math.sin(phi) * ring.rz,
          },
          cosT,
          sinT,
          cx,
          cy,
          scale
        );
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // Draw angled shoulder seams connecting collar edge to top of sleeves
    const collarSides = [-1, 1];
    collarSides.forEach((side) => {
      const neck = project({ x: side * 0.27, y: 0.63, z: 0 }, cosT, sinT, cx, cy, scale);
      const shoulder = project({ x: side * 0.62, y: 0.48, z: 0 }, cosT, sinT, cx, cy, scale);
      ctx.beginPath();
      ctx.strokeStyle = strokeAccent;
      ctx.moveTo(neck.x, neck.y);
      ctx.lineTo(shoulder.x, shoulder.y);
      ctx.stroke();
    });

    // Draw left and right boxy drop-shoulder sleeves
    drawSleeve(leftSleeveOuter, leftSleeveInner, cosT, sinT, cx, cy, scale, strokeMain, strokeAccent);
    drawSleeve(rightSleeveOuter, rightSleeveInner, cosT, sinT, cx, cy, scale, strokeMain, strokeAccent);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(draw);
    }
  };

  rafId = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(rafId);
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
  };
}
