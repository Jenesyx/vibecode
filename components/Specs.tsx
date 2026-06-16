"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { assets } from "@/lib/assets";
import { specs } from "@/lib/products";

// Reveal-on-enter (Motion whileInView — lighter than GSAP, no pin needed). skill 5.C
function Tile({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Specs() {
  // Exactly 5 tiles fill a 3-col / 3-row grid with no empty cells:
  // movement (2x2) + macro image (1x2) fill rows 1-2; power, water, frequency fill row 3.
  return (
    <section id="specs" className="bg-bg px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-accent">
          Built to a standard, not a price
        </p>
        <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-tight text-ink">
          What sits under the crystal.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[minmax(170px,1fr)]">
          {/* Movement — featured tile with gold-wash background */}
          <Tile
            index={0}
            className="flex flex-col justify-between rounded-[var(--radius)] border border-line bg-[linear-gradient(150deg,rgba(200,169,106,0.16),rgba(19,19,22,0.4))] p-8 md:col-span-2 md:row-span-2"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {specs[0].label}
            </p>
            <div>
              <p className="font-display text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-none tracking-tight text-ink">
                {specs[0].value}
              </p>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted">
                {specs[0].body}
              </p>
            </div>
          </Tile>

          {/* Macro image — visual variation, tall */}
          <Tile
            index={1}
            className="relative overflow-hidden rounded-[var(--radius)] border border-line bg-surface md:row-span-2"
          >
            <Image
              src={assets.specMacro}
              alt="Case-band detail"
              fill
              sizes="(max-width: 768px) 100vw, 30vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 to-transparent" />
            <p className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.2em] text-ink/90">
              39 mm · brushed steel
            </p>
          </Tile>

          {/* Three figure tiles */}
          {specs.slice(1).map((s, i) => (
            <Tile
              key={s.label}
              index={i + 2}
              className="flex flex-col justify-between rounded-[var(--radius)] border border-line bg-surface p-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
                {s.label}
              </p>
              <div>
                <p className="font-display text-4xl font-semibold tracking-tight text-ink">
                  {s.value}
                  {s.unit && (
                    <span className="ml-1 align-baseline text-lg text-muted">
                      {s.unit}
                    </span>
                  )}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </Tile>
          ))}
        </div>
      </div>
    </section>
  );
}
