import { useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Marquee from "./components/Marquee";
import { useReveal } from "./hooks/useReveal";

/* ------------------------------------------------------------------ */
/*  DATA — THE CONCEPT                                                 */
/* ------------------------------------------------------------------ */

const PALETTE = [
  { name: "VOID BLACK", hex: "#050505", fg: "#ecebe3" },
  { name: "BLOOD", hex: "#FF1E1E", fg: "#050505" },
  { name: "DEEP CLOT", hex: "#B00000", fg: "#ecebe3" },
  { name: "TOXIC", hex: "#C8FF00", fg: "#050505" },
  { name: "BONE", hex: "#ECEBE3", fg: "#050505" },
  { name: "ASH", hex: "#6B6B6B", fg: "#ecebe3" },
];

const INTERACTIONS = [
  ["CURSOR", "A bone-white dot with a magnetic difference-blend ring. It swells blood-red and devours buttons on hover. The native cursor is dead."],
  ["HOVER", "Letters detonate into RGB-split glitch. Images invert. Captions stutter like a corrupted file trying to load itself."],
  ["SCROLL", "Lenis-smoothed inertia with broken-grid reveals. Type rises from black. One section hijacks the scroll and drags you sideways through the lookbook."],
  ["TRANSITION", "A full-bleed blood wipe slams across the viewport between routes — like a guillotine. Sound: a single sub-bass thud."],
];

const SECTIONS_PURPOSE = [
  ["00 / THRESHOLD", "The hero. Dread on arrival. You are not welcome — you are processed."],
  ["01 / DOCTRINE", "Manifesto in oversized brutal type. Power through restraint."],
  ["02 / RELIC", "The lookbook drag-scroll. Awe + voyeurism."],
  ["03 / RITE", "Product as artifact. Scarcity breeds obsession."],
  ["04 / SIGNAL", "Drop countdown. Adrenaline + FOMO weaponized."],
];

const STACK = [
  "GSAP + ScrollTrigger",
  "Lenis smooth-scroll",
  "Three.js / R3F",
  "WebGL fragment shaders",
  "Framer Motion",
  "Custom SVG grain",
  "Web Audio API",
  "Matter.js physics",
];

const REFERENCES = [
  ["RICK OWENS", "Funeral-couture restraint. Monolithic, monochrome, devotional."],
  ["BALENCIAGA.COM", "Cold institutional brutalism. Type as architecture."],
  ["OFF—WHITE™", "Quotation marks, helvetica violence, industrial irony."],
  ["ACTIVE THEORY", "WebGL spectacle, scroll-jacked cinema, sound-reactive worlds."],
  ["BLACKLEMON / AWWWARDS", "Glitch, distortion, the unsettling-magnetic edge."],
];

/* ------------------------------------------------------------------ */
/*  SMALL PIECES                                                       */
/* ------------------------------------------------------------------ */

function SectionLabel({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-10 flex items-end justify-between border-b border-white/15 pb-4">
      <span className="font-mono-a text-[11px] tracking-[0.35em] text-[#c8ff00]">
        {id}
      </span>
      <h2 className="font-display text-3xl leading-none sm:text-5xl">{title}</h2>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-5 pt-28 pb-6 sm:px-10">
      {/* radial bleed */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(255,30,30,0.18), transparent 55%), radial-gradient(80% 60% at 80% 110%, rgba(200,255,0,0.08), transparent 60%)",
        }}
      />
      {/* huge ghost type */}
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] -z-0 -translate-x-1/2 -translate-y-1/2 select-none"
        style={{ transform: `translate(-50%, calc(-50% + ${y * 0.25}px))` }}
      >
        <span className="font-display block text-stroke whitespace-nowrap text-[24vw] leading-none opacity-20">
          SEKT
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono-a text-[11px] tracking-[0.3em] text-white/60">
        <span>EST. ████ — UNDISCLOSED</span>
        <span className="hidden sm:inline">N 51.5° / W 0.1°</span>
        <span className="text-[#ff1e1e]">●&nbsp;LIVE</span>
      </div>

      <div className="relative z-10">
        <p
          className="reveal font-mono-a mb-6 max-w-md text-xs leading-relaxed tracking-wider text-white/70"
          style={{ transform: `translateY(${y * -0.05}px)` }}
        >
          A CLANDESTINE COUTURE-AUDIO COLLECTIVE. WE DO NOT SELL CLOTHES. WE
          ISSUE EVIDENCE.
        </p>
        <h1
          className="font-display select-none leading-[0.82] text-[#ecebe3]"
          style={{ transform: `translateY(${y * -0.12}px)` }}
        >
          <span
            className="glitch block text-[19vw] sm:text-[15vw]"
            data-text="VANTA"
          >
            VANTA
          </span>
          <span className="block text-[19vw] text-stroke-blood sm:text-[15vw]">
            SEKT
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#concept"
            className="group inline-flex items-center gap-3 bg-[#ff1e1e] px-7 py-4 font-mono-a text-xs font-bold tracking-[0.25em] text-black transition-colors hover:bg-[#c8ff00]"
          >
            ENTER THE SEKT
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <span className="font-mono-a text-[11px] tracking-[0.25em] text-white/40">
            [ SCROLL — IF YOU CAN STOMACH IT ]
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  useReveal();

  return (
    <div className="scanlines relative min-h-screen bg-[#050505] text-[#ecebe3]">
      <Cursor />
      <div className="grain" />

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-[9990] flex items-center justify-between border-b border-white/10 bg-black/40 px-5 py-4 backdrop-blur-sm sm:px-10">
        <a href="#top" className="font-black-a text-sm tracking-[0.2em]">
          VS<span className="text-[#ff1e1e]">/</span>
        </a>
        <nav className="hidden gap-8 font-mono-a text-[11px] tracking-[0.25em] text-white/60 md:flex">
          <a href="#concept" className="hover:text-[#c8ff00]">CONCEPT</a>
          <a href="#identity" className="hover:text-[#c8ff00]">IDENTITY</a>
          <a href="#interaction" className="hover:text-[#c8ff00]">INTERACTION</a>
          <a href="#signature" className="hover:text-[#c8ff00]">SIGNATURE</a>
        </nav>
        <a
          href="#signal"
          className="font-mono-a text-[11px] tracking-[0.25em] text-[#ff1e1e] flicker"
        >
          DROP ███ ▸
        </a>
      </header>

      <main id="top">
        <Hero />

        {/* MARQUEE STRIP */}
        <div className="border-y border-white/10 bg-[#ff1e1e] py-3 font-display text-2xl text-black sm:text-3xl">
          <Marquee
            items={[
              "DRESS LIKE A WARNING",
              "AWE",
              "DREAD",
              "POWER",
              "MYSTERY",
              "EVIDENCE NOT PRODUCT",
            ]}
            sep="●"
          />
        </div>

        {/* 01 CONCEPT STATEMENT */}
        <section id="concept" className="px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="01 — CONCEPT STATEMENT" title="THE PUNCH" />
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="reveal font-display col-span-12 text-[7vw] leading-[0.95] lg:col-span-9 lg:text-[3.4vw]">
              <span className="text-[#ff1e1e]">VANTA SEKT</span> loads like a door
              slamming in a dark room. A single colossal word fractures into
              glitch, the grain hums, and the screen breathes blood-light —
              before you understand the brand, your body already knows{" "}
              <span className="text-stroke">something is watching back.</span>
            </p>
            <p className="reveal font-mono-a col-span-12 self-end text-xs leading-relaxed tracking-wider text-white/55 lg:col-span-3">
              TARGET EMOTION → DREAD × POWER. The site is not a storefront. It is
              an interrogation room with beautiful clothes hanging in the
              corner.
            </p>
          </div>
        </section>

        {/* 02 VISUAL IDENTITY */}
        <section id="identity" className="border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="02 — VISUAL IDENTITY" title="THE LANGUAGE" />

          {/* palette */}
          <div className="reveal grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {PALETTE.map((c) => (
              <div
                key={c.name}
                data-hot
                className="group flex aspect-square flex-col justify-between p-4 transition-transform duration-300 hover:scale-[1.03]"
                style={{ background: c.hex, color: c.fg }}
              >
                <span className="font-mono-a text-[10px] tracking-widest opacity-70 group-hover:opacity-100">
                  {c.hex}
                </span>
                <span className="font-display text-lg leading-none">{c.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-3">
            <div className="reveal">
              <h3 className="font-mono-a mb-4 text-[11px] tracking-[0.3em] text-[#c8ff00]">
                TYPOGRAPHY
              </h3>
              <p className="font-display text-5xl leading-none">ANTON</p>
              <p className="mt-1 font-mono-a text-xs text-white/50">
                DISPLAY — brutal, condensed, oversized to the point of menace.
              </p>
              <p className="mt-6 font-mono-a text-lg">JetBrains Mono</p>
              <p className="mt-1 font-mono-a text-xs text-white/50">
                BODY / SYSTEM — surveillance-terminal, evidentiary, cold.
              </p>
            </div>
            <div className="reveal">
              <h3 className="font-mono-a mb-4 text-[11px] tracking-[0.3em] text-[#c8ff00]">
                TEXTURE / GRAIN
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                A living fractal-noise layer set to <em>overlay</em>, shifting in
                2-step jitter — every frame looks like a degraded VHS surveillance
                still. CRT scanlines run beneath it. Nothing is ever quite clean.
              </p>
            </div>
            <div className="reveal">
              <h3 className="font-mono-a mb-4 text-[11px] tracking-[0.3em] text-[#c8ff00]">
                LIGHT / SHADOW
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                Single-source, low-key, interrogation lighting. Hard red rim-light
                bleeds from the top of the page. Shadows are absolute black voids —
                no gradients to soften the dread. Highlights clip to bone white.
              </p>
            </div>
          </div>
        </section>

        {/* 03 HERO BREAKDOWN */}
        <section className="border-t border-white/10 bg-[#0b0b0c] px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="03 — HERO SECTION" title="THE THRESHOLD" />
          <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["ABOVE THE FOLD", "Full-bleed void. One word — VANTA — at 19vw, the ghost word SEKT outlined behind it. A red 'LIVE' beacon. Zero comfort."],
              ["MOTION", "Multi-layer parallax on scroll, perpetual RGB-glitch on the headline, breathing radial blood-light. The word never sits still."],
              ["SOUND", "Optional ambient drone — a low room-tone hum + intermittent server-relay clicks. One sub-bass thud the instant you click ENTER."],
              ["FIRST SECOND", "'What the hell is this?' The hook is the absence of explanation. No tagline rescues you. You either flinch or you scroll."],
            ].map(([t, d]) => (
              <div key={t} className="reveal bg-[#050505] p-6">
                <h3 className="font-display mb-3 text-xl text-[#ff1e1e]">{t}</h3>
                <p className="text-sm leading-relaxed text-white/65">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 INTERACTION */}
        <section id="interaction" className="border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="04 — INTERACTION DESIGN" title="THE CONTACT" />
          <div className="space-y-px bg-white/10">
            {INTERACTIONS.map(([t, d], i) => (
              <div
                key={t}
                data-hot
                className="reveal group grid grid-cols-12 items-center gap-4 bg-[#050505] px-2 py-8 transition-colors hover:bg-[#ff1e1e] hover:text-black sm:px-6"
              >
                <span className="font-mono-a col-span-2 text-[11px] tracking-widest opacity-50">
                  0{i + 1}
                </span>
                <h3 className="font-display col-span-10 text-3xl sm:col-span-3 sm:text-4xl">
                  {t}
                </h3>
                <p className="col-span-12 text-sm leading-relaxed text-white/65 group-hover:text-black sm:col-span-7">
                  {d}
                </p>
              </div>
            ))}
          </div>
          <p className="reveal mt-6 font-mono-a text-[11px] tracking-[0.25em] text-white/40">
            * MOVE YOUR CURSOR. HOVER THE ROWS. YOU ARE INSIDE THE PROTOTYPE.
          </p>
        </section>

        {/* 05 STRUCTURAL LAYOUT */}
        <section className="border-t border-white/10 bg-[#0b0b0c] px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="05 — STRUCTURAL LAYOUT" title="THE ARCHITECTURE" />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="reveal lg:col-span-4">
              <h3 className="font-mono-a mb-4 text-[11px] tracking-[0.3em] text-[#c8ff00]">
                GRID PHILOSOPHY
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                Broken & asymmetric. A 12-column skeleton, deliberately violated —
                text bleeds off-edge, columns collide, whitespace is weaponized as
                threat, not calm. Brutalist borders separate everything like
                evidence bags.
              </p>
              <h3 className="font-mono-a mb-4 mt-10 text-[11px] tracking-[0.3em] text-[#c8ff00]">
                NAVIGATION
              </h3>
              <p className="text-sm leading-relaxed text-white/70">
                Minimal floating header that dissolves into a fullscreen blood-red
                overlay — links stacked at 10vw, glitching as you hover. No
                hamburger cliché: a single redacted glyph.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="space-y-px bg-white/10">
                {SECTIONS_PURPOSE.map(([t, d]) => (
                  <div
                    key={t}
                    className="reveal flex flex-col gap-1 bg-[#050505] p-5 sm:flex-row sm:items-baseline sm:gap-8"
                  >
                    <span className="font-display w-44 shrink-0 text-2xl text-[#ff1e1e]">
                      {t}
                    </span>
                    <span className="text-sm text-white/65">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 06 SIGNATURE MOMENT */}
        <section
          id="signature"
          className="relative overflow-hidden border-y border-white/10 bg-[#ff1e1e] px-5 py-28 text-black sm:px-10 sm:py-40"
        >
          <span className="font-mono-a absolute left-5 top-6 text-[11px] tracking-[0.3em] sm:left-10">
            06 — SIGNATURE MOMENT
          </span>
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <p className="reveal font-mono-a mb-6 text-xs tracking-[0.3em]">
              THE SHARE-WORTHY SECOND
            </p>
            <h2 className="reveal font-display text-[11vw] leading-[0.85]">
              THE MASK
              <br />
              <span className="text-stroke" style={{ WebkitTextStroke: "2px #050505" }}>
                LOOKS BACK
              </span>
            </h2>
            <p className="reveal mx-auto mt-8 max-w-2xl text-sm leading-relaxed sm:text-base">
              At mid-page a WebGL portrait — a chrome-masked figure — tracks the
              user's cursor with its eyes in real time. Linger too long and the
              grain intensifies, the head tilts, and your own webcam silhouette
              ghosts faintly into the reflection. Everyone screenshots the moment
              it <strong>notices them.</strong>
            </p>
          </div>
          <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[26vw] leading-none opacity-10">
            WATCHED
          </div>
        </section>

        {/* 07 TECH STACK */}
        <section className="border-b border-white/10 px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="07 — TECH STACK" title="THE WEAPONS" />
          <div className="reveal flex flex-wrap gap-3">
            {STACK.map((s) => (
              <span
                key={s}
                data-hot
                className="border border-white/20 px-5 py-3 font-mono-a text-xs tracking-widest text-white/70 transition-colors hover:border-[#c8ff00] hover:bg-[#c8ff00] hover:text-black"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* 08 REFERENCES */}
        <section className="px-5 py-24 sm:px-10 sm:py-32">
          <SectionLabel id="08 — REFERENCE INSPIRATION" title="THE LINEAGE" />
          <div className="space-y-px bg-white/10">
            {REFERENCES.map(([t, d], i) => (
              <div
                key={t}
                className="reveal group grid grid-cols-12 items-center gap-3 bg-[#050505] py-7 transition-colors hover:bg-white hover:text-black"
              >
                <span className="font-mono-a col-span-2 pl-1 text-[11px] opacity-50 sm:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="font-display col-span-10 text-2xl sm:col-span-4 sm:text-3xl">
                  {t}
                </h3>
                <p className="col-span-12 text-sm text-white/55 group-hover:text-black sm:col-span-7">
                  {d}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SIGNAL / DROP CTA */}
        <section
          id="signal"
          className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0c] px-5 py-28 text-center sm:px-10 sm:py-40"
        >
          <p className="font-mono-a mb-6 text-[11px] tracking-[0.4em] text-[#c8ff00] flicker">
            SIGNAL ACQUIRED
          </p>
          <h2 className="font-display mx-auto max-w-4xl text-[9vw] leading-[0.85]">
            THE NEXT DROP IS{" "}
            <span className="text-[#ff1e1e]">UNANNOUNCED</span>
          </h2>
          <form
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="ENTER COORDINATES (EMAIL)"
              className="flex-1 border border-white/25 bg-transparent px-4 py-3 font-mono-a text-xs tracking-widest text-white placeholder-white/35 outline-none focus:border-[#ff1e1e]"
            />
            <button
              type="submit"
              className="bg-[#ff1e1e] px-6 py-3 font-mono-a text-xs font-bold tracking-[0.25em] text-black transition-colors hover:bg-[#c8ff00]"
            >
              ENLIST
            </button>
          </form>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-10 sm:px-10">
        <Marquee
          items={["VANTA SEKT", "DRESS LIKE A WARNING", "▣ REDACTED ▣", "AWWWARDS BAIT"]}
          reverse
          className="font-display mb-8 text-4xl text-white/10 sm:text-6xl"
        />
        <div className="flex flex-col items-start justify-between gap-4 font-mono-a text-[11px] tracking-[0.25em] text-white/40 sm:flex-row sm:items-center">
          <span>© ████ VANTA SEKT — ALL EVIDENCE WITHHELD</span>
          <span className="text-white/25">
            CONCEPT + BUILD · BRUTALIST / CYBERPUNK DIRECTION
          </span>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-[#c8ff00]">INSTAGRAM</a>
            <a href="#top" className="hover:text-[#c8ff00]">SOUNDCLOUD</a>
            <a href="#top" className="hover:text-[#c8ff00]">↑ TOP</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
