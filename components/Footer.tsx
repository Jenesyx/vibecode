import { brand } from "@/lib/products";

const cols = [
  {
    head: "Collection",
    items: [
      { label: "All references", href: "#collection" },
      { label: "Craft", href: "#craft" },
      { label: "Specifications", href: "#specs" },
    ],
  },
  {
    head: "Atelier",
    items: [
      { label: "Reserve a viewing", href: "#reserve" },
      { label: brand.contact, href: `mailto:${brand.contact}` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg px-5 pb-12 pt-20 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.32em] text-ink">
              {brand.name}
            </p>
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">
              {brand.tagline} Mechanical wristwatches made in small series in{" "}
              {brand.home}.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.head}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
                {c.head}
              </p>
              <ul className="mt-5 space-y-3">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <a
                      href={it.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line-soft pt-7 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>Independent watchmaking, {brand.home}.</p>
        </div>
      </div>
    </footer>
  );
}
