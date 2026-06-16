"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { brand } from "@/lib/products";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Craft", href: "#craft" },
  { label: "Specifications", href: "#specs" },
];

export default function Nav() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Header stays hidden over the (pinned) hero, then drops in once the hero is fully
  // scrolled away. IntersectionObserver on the hero section — no per-frame scroll listener.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,opacity] duration-500 ease-out ${
        show
          ? "translate-y-0 border-line bg-bg/72 opacity-100 backdrop-blur-xl"
          : "pointer-events-none -translate-y-full border-transparent bg-transparent opacity-0"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-[1.35rem] font-semibold tracking-[0.32em] text-ink"
          aria-label={`${brand.name} home`}
        >
          {brand.name}
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.82rem] tracking-[0.04em] text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reserve"
            className="rounded-full bg-accent px-5 py-2 text-[0.82rem] font-medium tracking-[0.04em] text-bg transition-transform duration-200 hover:bg-accent-press active:scale-[0.97]"
          >
            Reserve
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-ink md:hidden"
          aria-label="Open menu"
        >
          <List size={26} weight="light" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-bg/97 backdrop-blur-xl md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-[68px] items-center justify-between px-5">
              <span className="font-display text-[1.35rem] font-semibold tracking-[0.32em] text-ink">
                {brand.name}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-ink"
                aria-label="Close menu"
              >
                <X size={26} weight="light" />
              </button>
            </div>
            <div className="flex flex-col gap-2 px-5 pt-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line-soft py-5 font-display text-3xl text-ink"
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-accent px-6 py-4 text-center text-base font-medium text-bg"
              >
                Reserve
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
