"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { assets } from "@/lib/assets";

export default function Craftsmanship() {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  // Pointer position, -0.5..0.5, driven outside React render (motion values, never useState).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), {
    stiffness: 120,
    damping: 18,
  });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), {
    stiffness: 120,
    damping: 18,
  });
  const transform = useMotionTemplate`perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  // Gold sheen follows the cursor across the card.
  const shineX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const shine = useMotionTemplate`radial-gradient(420px circle at ${shineX} 30%, rgba(200,169,106,0.20), transparent 60%)`;

  const onMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section id="craft" className="bg-bg px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <motion.div
          ref={cardRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={reduce ? undefined : { transform }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius)] border border-line bg-surface will-change-transform"
        >
          <Image
            src={assets.craftMacro}
            alt="Macro detail of a SÉVRIN movement under finishing"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {!reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: shine }}
            />
          )}
        </motion.div>

        <div>
          <h2 className="max-w-[18ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-tight text-ink">
            Finished where no one will look.
          </h2>
          <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
            Bridges are anglaged by hand, screw heads polished black, the rotor
            balanced until it spins without a whisper. The parts you never see
            get the same hours as the dial.
          </p>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted">
            A single watchmaker assembles each movement start to finish and
            signs the service record. When it needs care in twenty years, that
            record comes back to the same bench.
          </p>

          <dl className="mt-12 grid max-w-md grid-cols-2 gap-y-8">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
                Assembly
              </dt>
              <dd className="mt-2 font-display text-2xl text-ink">
                One maker, one watch
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
                Finishing
              </dt>
              <dd className="mt-2 font-display text-2xl text-ink">By hand</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
