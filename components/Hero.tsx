"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { assets } from "@/lib/assets";
import { brand } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    // Reduced motion: no pin, no scrub. Static first frame, content already visible (set below).
    if (reduce) return;

    const ctx = gsap.context(() => {
      // The hero pins for 3 screens of scroll. Headline reveals, the frame zooms slightly,
      // and IF a seekable video is present, its currentTime scrubs with scroll progress.
      const proxy = { t: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const dur = video.duration;
            if (dur && Number.isFinite(dur) && video.readyState >= 1) {
              video.currentTime = self.progress * dur;
            }
          },
        },
      });

      // Slow push-in on the frame across the whole pin (works with or without video).
      tl.fromTo(
        [video, posterRef.current],
        { scale: 1.08 },
        { scale: 1, ease: "none" },
        0
      );

      // Headline lines rise out of their masks early, then hold.
      tl.fromTo(
        ".hero-line",
        { yPercent: 120 },
        { yPercent: 0, ease: "power3.out", stagger: 0.12, duration: 0.4 },
        0.02
      );
      tl.fromTo(
        ".hero-fade",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, ease: "power2.out", duration: 0.3 },
        0.22
      );
      // Gold scroll-progress hairline tracks the reveal.
      tl.fromTo(
        ".hero-progress",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", duration: 1 },
        0
      );
    }, section);

    // Control playback ourselves; we only seek frames.
    video.pause();

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[100dvh] w-full overflow-hidden bg-bg"
    >
      {/* Frame: poster always present; video layered on top and seeked by scroll. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        src={assets.heroPoster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={assets.heroPoster}
        src={assets.heroVideo}
        muted
        playsInline
        preload="auto"
        // Until a real /hero.mp4 exists this 404s silently and the poster shows through.
      />

      {/* Legibility scrim — bottom-weighted so the headline reads on any frame. */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/35 to-bg/30" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,rgba(11,11,12,0.9),transparent)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-20 sm:px-8 sm:pb-24">
        <p
          className={`hero-fade font-mono text-[0.7rem] uppercase tracking-[0.34em] text-accent ${
            reduce ? "" : "opacity-0"
          }`}
        >
          {brand.home} · Small-series mechanical watches
        </p>

        <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">
          <span className="block overflow-hidden pb-[0.08em]">
            <span className={`hero-line block ${reduce ? "" : "translate-y-[120%]"}`}>
              Time, kept
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className={`hero-line block italic ${reduce ? "" : "translate-y-[120%]"}`}>
              honestly.
            </span>
          </span>
        </h1>

        <p
          className={`hero-fade mt-6 max-w-[44ch] text-base leading-relaxed text-muted sm:text-lg ${
            reduce ? "" : "opacity-0"
          }`}
        >
          Swiss movements, finished by hand and built to be serviced, not replaced.
        </p>

        <div className={`hero-fade mt-9 flex flex-wrap items-center gap-4 ${reduce ? "" : "opacity-0"}`}>
          <a
            href="#reserve"
            className="rounded-full bg-accent px-7 py-3.5 text-sm font-medium tracking-wide text-bg transition-transform duration-200 hover:bg-accent-press active:scale-[0.97]"
          >
            Reserve a viewing
          </a>
          <a
            href="#collection"
            className="rounded-full border border-line px-7 py-3.5 text-sm font-medium tracking-wide text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Explore the collection
          </a>
        </div>
      </div>

      {/* Gold progress hairline */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-px bg-line-soft">
        <div
          className={`hero-progress h-full origin-left bg-accent ${reduce ? "" : "scale-x-0"}`}
        />
      </div>
    </section>
  );
}
