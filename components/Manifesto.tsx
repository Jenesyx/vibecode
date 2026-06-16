"use client";

import { motion, useReducedMotion } from "motion/react";
import { brand } from "@/lib/products";

const lines = ["A watch should outlive", "the reason you bought it."];

export default function Manifesto() {
  const reduce = useReducedMotion();
  return (
    <section className="border-y border-line-soft bg-surface px-5 py-32 sm:px-8 sm:py-44">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 h-px w-16 bg-accent" />
        <p className="font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1.05] tracking-tight text-ink">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.2, margin: "0px 0px -10% 0px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </p>
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.28em] text-muted">
          {brand.name}, {brand.home}
        </p>
      </div>
    </section>
  );
}
