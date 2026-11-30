"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Showcase } from "@/data/projects";

/**
 * 3D ring of project cards: cards sit on the outside of a cylinder that slowly turns.
 * Drag to spin it. Sized so the whole front half fits on screen and the bend at the ends shows.
 */
const AUTO_SPEED = 6; // degrees per second
const GAP = 22;
/** The list is repeated so the ring is dense enough to read as a curve */
const REPEAT = 2;

export function WorkRing({ items }: { items: Showcase[] }) {
  const reduce = !!useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap);
  const rot = useMotionValue(0);
  const [hover, setHover] = useState(false);
  const [cardW, setCardW] = useState(250);

  // Drag state
  const drag = useRef({ active: false, moved: 0, lastX: 0, velocity: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const set = () => setCardW(mq.matches ? 170 : 250);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const ring = Array.from({ length: REPEAT }, (_, k) => items.map((p) => ({ ...p, clone: k > 0 }))).flat();
  const n = ring.length;
  const step = 360 / n;
  const cardH = cardW * 0.75;
  const radius = (cardW / 2 + GAP / 2) / Math.tan(Math.PI / n);

  useAnimationFrame((_, delta) => {
    if (!inView || drag.current.active) return;
    const d = drag.current;
    // Coast after a fling, then ease back into the slow auto-spin
    if (Math.abs(d.velocity) > 0.01) {
      rot.set(rot.get() + d.velocity);
      d.velocity *= 0.94;
      return;
    }
    if (reduce) return;
    rot.set(rot.get() - (delta / 1000) * AUTO_SPEED * (hover ? 0.3 : 1));
  });

  function onPointerDown(e: React.PointerEvent) {
    drag.current = { active: true, moved: 0, lastX: e.clientX, velocity: 0 };
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.lastX;
    d.lastX = e.clientX;
    d.moved += Math.abs(dx);
    if (d.moved > 4) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const deg = dx * 0.18;
    d.velocity = deg;
    rot.set(rot.get() + deg);
  }
  function onPointerUp() {
    drag.current.active = false;
  }

  return (
    <div
      ref={wrap}
      className="relative mx-auto w-full touch-pan-y overflow-hidden select-none"
      style={{ height: cardH + 110, perspective: 1800, cursor: "grab" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        onPointerUp();
      }}
    >
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{
          width: cardW,
          height: cardH,
          marginLeft: -cardW / 2,
          marginTop: -cardH / 2,
          transformStyle: "preserve-3d",
          // push the cylinder back so the front card is life-size and the sides shrink away
          z: -radius,
          rotateY: rot,
        }}
      >
        {ring.map((p, i) => {
          const href = p.caseStudy ? `/work/${p.caseStudy}` : (p.href ?? `/work#${p.id}`);
          const external = !p.caseStudy && !!p.href;
          return (
            <Link
              key={`${p.id}-${i}`}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              draggable={false}
              aria-label={`${p.name}: ${p.tag}${external ? " (opens in a new tab)" : ""}`}
              tabIndex={p.clone ? -1 : undefined}
              aria-hidden={p.clone || undefined}
              onClick={(e) => drag.current.moved > 6 && e.preventDefault()}
              className="group absolute inset-0 overflow-hidden rounded-[10px] bg-paper shadow-[0_6px_28px_rgb(16_18_25/0.13)] [backface-visibility:hidden]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, background: p.tint }}
            >
              <Image
                src={p.image}
                alt=""
                fill
                draggable={false}
                sizes="320px"
                // Eager: lazy-loading misjudges visibility on 3D-rotated cards, leaving some blank.
                // The ring is only 10 small images, and the repeats reuse the same files.
                loading="eager"
                className="pointer-events-none object-cover object-top"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/75 to-transparent px-3 pb-2.5 pt-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="truncate text-small font-medium">{p.name}</span>
                <span className="shrink-0 font-mono text-small uppercase tracking-wider text-white/75">
                  {p.caseStudy ? "Case study" : p.href ? "Visit ↗" : p.year}
                </span>
              </span>
            </Link>
          );
        })}
      </motion.div>

      {/* Soft fade at the very edges; kept narrow so the bend stays visible */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[8%] bg-gradient-to-r from-paper to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[8%] bg-gradient-to-l from-paper to-transparent" />

    </div>
  );
}
