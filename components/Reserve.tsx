"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { watches } from "@/lib/products";

type Status = "idle" | "loading" | "done";

export default function Reserve() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // Magnetic submit button (motion values, not state).
  const btnRef = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 15 });
  const sy = useSpring(my, { stiffness: 200, damping: 15 });
  const btnTransform = useMotionTemplate`translate(${sx}px, ${sy}px)`;

  const onBtnMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const onBtnLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Add your name and a valid email and we will be in touch.");
      return;
    }
    setError(null);
    setStatus("loading");
    // Mock submit — no backend wired. Replace with a real handler when ready.
    window.setTimeout(() => setStatus("done"), 900);
  };

  return (
    <section id="reserve" className="bg-bg px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-20">
        <div>
          <h2 className="max-w-[16ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.0] tracking-tight text-ink">
            Reserve a private viewing.
          </h2>
          <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            Try any reference on the wrist at the atelier, or book a video
            session. No deposit, no pressure to buy.
          </p>
          <ul className="mt-10 space-y-3 text-sm text-muted">
            {watches.map((w) => (
              <li key={w.id} className="flex items-baseline justify-between border-b border-line-soft pb-3">
                <span className="text-ink">{w.name}</span>
                <span className="font-mono text-faint">{w.price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[var(--radius)] border border-line bg-surface p-7 sm:p-9">
          {status === "done" ? (
            <div className="flex min-h-[320px] flex-col items-start justify-center">
              <CheckCircle size={40} weight="light" className="text-accent" />
              <p className="mt-5 font-display text-2xl text-ink">
                Request received.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A watchmaker will reply within two working days to set a time.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-ink">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  className="rounded-lg border border-line bg-bg px-4 py-3 text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="rounded-lg border border-line bg-bg px-4 py-3 text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="model" className="text-sm text-ink">
                  Reference of interest
                </label>
                <select
                  id="model"
                  name="model"
                  defaultValue={watches[0].name}
                  className="rounded-lg border border-line bg-bg px-4 py-3 text-ink focus:border-accent focus:outline-none"
                >
                  {watches.map((w) => (
                    <option key={w.id} value={w.name}>
                      {w.name} · {w.price}
                    </option>
                  ))}
                  <option value="undecided">Still deciding</option>
                </select>
              </div>

              {error && (
                <p role="alert" className="text-sm text-accent">
                  {error}
                </p>
              )}

              <motion.button
                ref={btnRef}
                type="submit"
                disabled={status === "loading"}
                onPointerMove={onBtnMove}
                onPointerLeave={onBtnLeave}
                style={reduce ? undefined : { transform: btnTransform }}
                className="mt-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium tracking-wide text-bg transition-colors duration-200 hover:bg-accent-press active:scale-[0.98] disabled:opacity-70"
              >
                {status === "loading" ? "Sending…" : "Reserve"}
              </motion.button>
              <p className="text-xs leading-relaxed text-faint">
                We hold your details only to arrange the viewing.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
