"use client";

import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { memo, useEffect, useRef, useState } from "react";
import { tools, type Tool } from "@/data/tools";

/** Sphere diameter as a fraction of stage height */
const SPHERE = { sm: 0.1, md: 0.122, lg: 0.145 } as const;
const MIN_SPHERE = 40; // touch target
/**
 * Rings are wide ellipses (rx of stage width, ry of stage height) so the spheres
 * spread out sideways instead of crowding the head.
 */
const RINGS = {
  wide: [
    { rx: 0.25, ry: 0.31, speed: 0.11 }, // inner: daily drivers
    { rx: 0.44, ry: 0.41, speed: -0.06 }, // outer: turns the other way, slower
  ],
  narrow: [
    { rx: 0.29, ry: 0.27, speed: 0.11 },
    { rx: 0.43, ry: 0.42, speed: -0.06 },
  ],
};
/** Orbit speed multiplier: full speed, cursor somewhere over the orbit, cursor on a sphere */
const SPEED = { idle: 1, near: 0.35, hover: 0 };

const depthScale = (v: number) => 0.84 + (v + 1) * 0.09;

type Item = { tool: Tool; ring: 0 | 1; base: number; rx: number; ry: number; d: number; index: number };

export function ToolsOrbit() {
  const reduce = !!useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { margin: "120px" });
  const [W, setW] = useState(0); // stage width; 0 until measured on the client
  const [active, setActive] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);

  const inner = useMotionValue(0);
  const outer = useMotionValue(0);
  const speed = useRef(1);
  const activeRef = useRef<string | null>(null);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Mouse position relative to the stage centre (null when outside)
  const pointer = useRef<{ x: number; y: number } | null>(null);
  // Touch swipe-to-spin
  const swipe = useRef({ down: false, lastX: 0, moved: 0, velocity: 0 });

  // Pointer parallax: outer ring moves most, head least
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    setTouch(window.matchMedia("(hover: none)").matches);
    return () => ro.disconnect();
  }, []);

  const narrow = W < 600;
  const H = W * (narrow ? 1 : 0.6);
  const rings = narrow ? RINGS.narrow : RINGS.wide;

  const outerX = useTransform(sx, (v) => v * H * 0.05);
  const outerY = useTransform(sy, (v) => v * H * 0.05);
  const innerX = useTransform(sx, (v) => v * H * 0.028);
  const innerY = useTransform(sy, (v) => v * H * 0.028);
  const headX = useTransform(sx, (v) => v * H * 0.012);
  const headY = useTransform(sy, (v) => v * H * 0.012);
  const tiltX = useTransform(sy, (v) => v * -10);
  const tiltY = useTransform(sx, (v) => v * 12);
  const ringMotion = [
    { x: innerX, y: innerY, angle: inner },
    { x: outerX, y: outerY, angle: outer },
  ];

  // Who sits where
  const shown = tools.filter((t) => !narrow || t.mobile !== false);
  const items: Item[] = ([0, 1] as const).flatMap((ring) => {
    const list = shown.filter((t) => t.ring === ring);
    return list.map((tool, i) => ({
      tool,
      ring,
      index: i + ring * 6,
      base: -Math.PI / 2 + (i / list.length) * Math.PI * 2 + (ring ? Math.PI / list.length : 0),
      rx: rings[ring].rx * W,
      ry: rings[ring].ry * H,
      d: Math.max(H * SPHERE[tool.size], MIN_SPHERE),
    }));
  });

  useAnimationFrame((_, delta) => {
    if (!inView || !W) return;
    const dt = Math.min(delta, 60) / 1000;

    // Mouse hover: hit-test every frame, so a sphere drifting under a still cursor still lights up
    if (!touch && pointer.current) {
      const p = pointer.current;
      let hit: string | null = null;
      let best = Infinity;
      for (const it of items) {
        const m = ringMotion[it.ring];
        const a = m.angle.get() + it.base;
        const cx = Math.cos(a) * it.rx + m.x.get();
        const cy = Math.sin(a) * it.ry + m.y.get();
        const r = (it.d / 2) * depthScale(Math.sin(a)) + 6;
        const dist = Math.hypot(p.x - cx, p.y - cy);
        if (dist < r && dist < best) {
          best = dist;
          hit = it.tool.name;
        }
      }
      if (hit !== activeRef.current) {
        activeRef.current = hit;
        setActive(hit);
      }
    }

    // Swipe inertia (touch)
    const s = swipe.current;
    if (!s.down && Math.abs(s.velocity) > 0.0005) {
      inner.set(inner.get() + s.velocity);
      outer.set(outer.get() + s.velocity);
      s.velocity *= 0.93;
    }

    if (reduce) return;
    const target = activeRef.current && !touch ? SPEED.hover : pointer.current ? SPEED.near : touch && activeRef.current ? SPEED.near : SPEED.idle;
    // Fast ease (~120ms) so the sphere stops under the cursor instead of drifting off
    speed.current += (target - speed.current) * Math.min(1, delta / 120);
    inner.set(inner.get() + dt * rings[0].speed * speed.current);
    outer.set(outer.get() + dt * rings[1].speed * speed.current);
  });

  function local(e: React.PointerEvent) {
    const r = stageRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2, w: r.width, h: r.height };
  }
  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType === "mouse") {
      const p = local(e);
      pointer.current = { x: p.x, y: p.y };
      if (!reduce) {
        px.set(p.x / p.w);
        py.set(p.y / p.h);
      }
      return;
    }
    const s = swipe.current;
    if (!s.down) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.moved += Math.abs(dx);
    const turn = dx / (W * 0.45); // radians per pixel, roughly follows the finger
    s.velocity = turn;
    inner.set(inner.get() + turn);
    outer.set(outer.get() + turn);
  }
  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType === "mouse") return;
    swipe.current = { down: true, lastX: e.clientX, moved: 0, velocity: 0 };
  }
  function onPointerUp() {
    swipe.current.down = false;
  }
  function onPointerLeave(e: React.PointerEvent) {
    if (e.pointerType === "mouse") {
      pointer.current = null;
      px.set(0);
      py.set(0);
      activeRef.current = null;
      setActive(null);
    }
    swipe.current.down = false;
  }
  // Tap (not swipe) on a sphere pins it; tap on empty space clears
  function onTap(name: string | null) {
    // Mouse users get hover; taps are for touch screens
    if (!touch || swipe.current.moved > 8) return;
    setActive((cur) => (name && cur !== name ? name : null));
  }

  const head = H * (narrow ? 0.34 : 0.42);
  const activeTool = tools.find((t) => t.name === active) ?? null;

  return (
    <div className="relative mx-auto w-full max-w-[1040px] select-none">
      <div
        ref={stageRef}
        className={`relative w-full touch-pan-y ${W ? "" : "aspect-square sm:aspect-[5/3]"}`}
        style={{ ...(W ? { height: H } : {}), cursor: !touch && active ? "pointer" : undefined }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
        onClick={(e) => e.target === e.currentTarget && onTap(null)}
      >
        {W > 0 && (
          <>
            {/* soft glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-[25%] inset-y-[15%] rounded-full bg-[radial-gradient(circle,rgb(109_40_217/0.14),transparent_68%)] blur-2xl"
            />

            {/* Ring paths (static: animating the dashes repainted the whole stage every frame) */}
            {rings.map((ring, i) => (
              <motion.svg
                key={i}
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full overflow-visible will-change-transform"
                style={{ x: ringMotion[i].x, y: ringMotion[i].y }}
              >
                <ellipse
                  cx="50%"
                  cy="50%"
                  rx={ring.rx * W}
                  ry={ring.ry * H}
                  fill="none"
                  stroke={i ? "var(--color-violet-mid)" : "var(--color-line)"}
                  strokeOpacity={i ? 0.55 : 1}
                  strokeWidth="1.25"
                  strokeDasharray={i ? "2 7" : undefined}
                />
              </motion.svg>
            ))}

            {/* Head */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2 z-20"
              style={{ x: headX, y: headY, width: head, height: head, marginLeft: -head / 2, marginTop: -head / 2, perspective: 600 }}
            >
              <motion.div className="relative size-full" style={{ rotateX: reduce ? 0 : tiltX, rotateY: reduce ? 0 : tiltY }}>
                <div className="absolute inset-[6%] rounded-full bg-gradient-to-b from-violet-soft to-white shadow-[inset_0_0_0_1px_rgb(109_40_217/0.08),0_30px_60px_-30px_rgb(76_29_149/0.45)]" />
                <Image
                  src="/img/bitmoji.png"
                  alt="Bitmoji-style avatar of Ife"
                  fill
                  sizes="(max-width: 640px) 40vw, 260px"
                  className="object-contain drop-shadow-[0_12px_18px_rgb(12_11_16/0.18)]"
                />
              </motion.div>
            </motion.div>

            {/* Spheres */}
            {items.map((it) => (
              <Orbiter
                key={it.tool.name}
                item={it}
                angle={ringMotion[it.ring].angle}
                offsetX={ringMotion[it.ring].x}
                offsetY={ringMotion[it.ring].y}
                isActive={active === it.tool.name}
                showTooltip={!narrow}
                bob={!reduce && !narrow}
                onTap={onTap}
                setActive={setActive}
              />
            ))}
          </>
        )}
      </div>

      {/* Phones: a fixed info line instead of floating labels, easier to read with a thumb in the way */}
      {narrow ? (
        <div className="mx-auto mt-4 max-w-sm" aria-live="polite">
          <div className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 shadow-soft">
            {activeTool ? (
              <>
                <span className="size-9 shrink-0">
                  <Sphere tool={activeTool} d={36} glow={false} />
                </span>
                <span className="min-w-0">
                  <span className="block text-small font-medium">{activeTool.name}</span>
                  <span className="block truncate text-small text-muted">{activeTool.note}</span>
                </span>
              </>
            ) : (
              <span className="w-full text-center text-small text-muted">Tap a tool to see what I use it for · swipe to spin</span>
            )}
          </div>
          <p className="mt-3 text-center text-small text-muted">
            Also in the kit:{" "}
            {tools
              .filter((t) => t.mobile === false)
              .map((t) => t.name)
              .join(", ")}
          </p>
        </div>
      ) : (
        <p className="eyebrow relative z-0 mt-14 text-center">{touch ? "Tap" : "Hover"} a tool to see what I use it for</p>
      )}
    </div>
  );
}

function Orbiter({
  item,
  angle,
  offsetX,
  offsetY,
  isActive,
  showTooltip,
  bob,
  onTap,
  setActive,
}: {
  item: Item;
  angle: MotionValue<number>;
  offsetX: MotionValue<number>;
  offsetY: MotionValue<number>;
  isActive: boolean;
  showTooltip: boolean;
  bob: boolean;
  onTap: (name: string | null) => void;
  setActive: (n: string | null) => void;
}) {
  const { tool, base, rx, ry, d, index } = item;
  const x = useTransform([angle, offsetX], ([a, o]: number[]) => Math.cos(a + base) * rx + o);
  const y = useTransform([angle, offsetY], ([a, o]: number[]) => Math.sin(a + base) * ry + o);
  // Near side (bottom of the ellipse) is larger and in front of the head
  const scale = useTransform(angle, (a) => depthScale(Math.sin(a + base)));
  // Only two layers, so stacking changes once per lap instead of every frame
  const zIndex = useTransform(angle, (a) => (Math.sin(a + base) > -0.2 ? 30 : 10));
  const labelAbove = isActive && Math.sin(angle.get() + base) < 0;

  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 will-change-transform"
      style={{ x, y, zIndex: isActive ? 60 : zIndex, width: d, height: d, marginLeft: -d / 2, marginTop: -d / 2 }}
    >
      <motion.div style={{ scale }} className="size-full">
        {/* gentle bob, in CSS so it runs off the main thread */}
        <div className={`relative size-full ${bob ? "sphere-bob" : ""}`} style={{ animationDuration: `${4.5 + ((index * 1.37) % 3)}s`, animationDelay: `${-index * 0.6}s` }}>
          {/* contact shadow */}
          <span aria-hidden className="absolute inset-x-[14%] -bottom-[18%] h-[14%] rounded-[50%] bg-ink/20 blur-[5px]" />
          <button
            type="button"
            aria-label={`${tool.name}: ${tool.note}`}
            onFocus={() => setActive(tool.name)}
            onBlur={() => setActive(null)}
            onClick={() => onTap(tool.name)}
            className="pointer-events-auto relative block size-full rounded-full transition-transform duration-200 ease-out"
            style={{ transform: isActive ? "scale(1.18)" : undefined }}
          >
            <Sphere tool={tool} d={d} glow={isActive} />
          </button>
        </div>
      </motion.div>

      {showTooltip && (
        <div
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${labelAbove ? "bottom-full mb-3" : "top-full mt-4"} whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-center shadow-lift transition-opacity duration-150 ${
            isActive ? "opacity-100" : "opacity-0"
          }`}
          role="tooltip"
        >
          <span className="block text-small font-medium text-white">{tool.name}</span>
          <span className="block font-mono text-small uppercase tracking-wider text-white/60">{tool.note}</span>
        </div>
      )}
    </motion.div>
  );
}

/* ───────── Sphere ───────── */

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}
function withAlpha(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255} / ${a})`;
}

/**
 * A glossy ball in the brand colour with the mark printed on it:
 * key light top-left, core shadow bottom-right, a bounce light on the lower rim
 * and a coloured drop shadow, so it reads as a solid object, not a badge.
 * Memoised: hovering one sphere doesn't repaint the others.
 */
const Sphere = memo(function Sphere({ tool, d, glow }: { tool: Tool; d: number; glow: boolean }) {
  const light = luminance(tool.sphere) > 0.6;
  const k = (n: number) => `${(d * n).toFixed(1)}px`;
  const markSize = `${(tool.markScale ?? 0.5) * 100}%`;
  const src = `url(${tool.logo})`;

  return (
    <span
      className="relative block size-full overflow-hidden rounded-full transition-shadow duration-200"
      style={{
        background: [
          `radial-gradient(circle at 34% 28%, rgb(255 255 255 / ${light ? 0.95 : 0.42}) 0%, rgb(255 255 255 / 0) 46%)`,
          `radial-gradient(circle at 68% 80%, rgb(0 0 0 / 0) 30%, rgb(0 0 0 / ${light ? 0.16 : 0.45}) 100%)`,
          tool.sphere,
        ].join(", "),
        boxShadow: [
          `inset ${k(-0.05)} ${k(-0.07)} ${k(0.14)} rgb(0 0 0 / ${light ? 0.1 : 0.3})`,
          `inset ${k(0.03)} ${k(0.04)} ${k(0.08)} rgb(255 255 255 / ${light ? 0.9 : 0.18})`,
          `0 ${k(0.2)} ${k(0.3)} ${k(-0.12)} ${withAlpha(light ? "#4c1d95" : tool.sphere, light ? 0.25 : 0.55)}`,
          glow ? `0 0 0 ${k(0.06)} rgb(109 40 217 / 0.16)` : "",
        ]
          .filter(Boolean)
          .join(", "),
      }}
    >
      {/* the mark, nudged toward the light so it sits on the curve */}
      <span className="absolute inset-0 flex items-center justify-center" style={{ transform: "translate(-2%, -3%)" }}>
        <span
          className="relative block"
          style={{ width: markSize, height: markSize, filter: `drop-shadow(0 ${k(0.015)} ${k(0.01)} rgb(0 0 0 / 0.28))` }}
        >
          {tool.mark === "logo" ? (
            <span className="absolute inset-0" style={{ background: `${src} center / contain no-repeat` }} />
          ) : (
            <span
              className="absolute inset-0"
              style={{
                background: tool.mark,
                maskImage: src,
                WebkitMaskImage: src,
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            />
          )}
        </span>
      </span>

      {/* bounce light on the lower rim */}
      <span
        aria-hidden
        className="absolute inset-x-[18%] bottom-[5%] h-[18%] rounded-[50%]"
        style={{ background: `radial-gradient(closest-side, rgb(255 255 255 / ${light ? 0.5 : 0.16}), transparent)` }}
      />
      {/* specular highlight */}
      <span aria-hidden className="absolute left-[19%] top-[11%] h-[20%] w-[32%] -rotate-[32deg] rounded-[50%] bg-white/55 blur-[1.5px]" />
    </span>
  );
});
