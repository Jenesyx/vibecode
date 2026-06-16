"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/lib/assets";
import { watches } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

export default function Collection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    // Desktop + motion-allowed only: vertical scroll drives a horizontal pan (skill 5.B).
    // Mobile / reduced-motion keep the natural vertical stack rendered in markup.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={wrapRef} id="collection" className="relative overflow-hidden bg-bg">
      <div ref={trackRef} className="flex flex-col md:h-[100dvh] md:flex-row md:flex-nowrap">
        {/* Intro panel */}
        <div className="flex w-full shrink-0 items-center px-5 py-24 sm:px-8 md:h-full md:w-screen md:py-0">
          <div className="max-w-[34ch]">
            <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.02] tracking-tight text-ink">
              Four references. One obsession with time.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">
              Each is made in a run of a few hundred, then we move on. No annual
              refresh, no model you regret buying in a year.
            </p>
            <div className="mt-10 h-px w-24 bg-accent/60" />
          </div>
        </div>

        {/* Watch panels */}
        {watches.map((w) => (
          <article
            key={w.id}
            className="flex w-full shrink-0 items-center px-5 py-16 sm:px-8 md:h-full md:w-screen md:py-0"
          >
            <div className="mx-auto grid w-full max-w-[1100px] items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className="group relative aspect-square overflow-hidden rounded-[var(--radius)] border border-line bg-surface">
                <Image
                  src={assets.products[watches.indexOf(w)]}
                  alt={`${w.name} wristwatch`}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-faint">
                  {w.ref}
                </p>
                <h3 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-none tracking-tight text-ink">
                  {w.name}
                </h3>
                <p className="mt-4 text-sm uppercase tracking-[0.12em] text-muted">
                  {w.line}
                </p>
                <p className="mt-7 max-w-[40ch] text-base leading-relaxed text-muted">
                  {w.note}
                </p>
                <div className="mt-9 flex items-center gap-6">
                  <span className="font-mono text-2xl text-ink">{w.price}</span>
                  <a
                    href="#reserve"
                    className="group/cta inline-flex items-center gap-2 text-sm font-medium tracking-wide text-accent transition-colors hover:text-ink"
                  >
                    Reserve
                    <ArrowRight
                      size={16}
                      weight="bold"
                      className="transition-transform duration-200 group-hover/cta:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
