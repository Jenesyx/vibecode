import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SÉVRIN. Mechanical watches, made to outlast",
  description:
    "SÉVRIN builds Swiss mechanical wristwatches in small series. Four references, one obsession with time.",
  openGraph: {
    title: "SÉVRIN. Mechanical watches, made to outlast",
    description:
      "Swiss mechanical wristwatches in small series. Four references, one obsession with time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (Grammarly etc.) inject data-* attrs on body */}
      <body suppressHydrationWarning className="grain min-h-[100dvh] bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
