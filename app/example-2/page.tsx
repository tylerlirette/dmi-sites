"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Racing", href: "#racing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const CAREER_HIGHLIGHTS = [
  { year: "2024", achievement: "Regional Karting Champion — Senior Class" },
  { year: "2025", achievement: "Formula 4 — Rookie Season, 3 podium finishes" },
  { year: "2026", achievement: "Formula 4 — Full season campaign" },
];

const SOCIAL_LINKS = [
  { platform: "Instagram", handle: "@marcovega_racing", href: "#" },
  { platform: "TikTok", handle: "@marcovega.racing", href: "#" },
  { platform: "X", handle: "@marcovega_07", href: "#" },
  { platform: "YouTube", handle: "Marco Vega Racing", href: "#" },
];

export default function MarcoVega() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-[family-name:var(--font-outfit)]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400">
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-black">
                MV
              </span>
            </div>
            <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
              Marco Vega
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-lime-400"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            <span className="text-sm">{mobileMenuOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/5 bg-black px-6 py-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm text-zinc-400 transition-colors hover:text-lime-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="hero"
        className="relative flex min-h-screen items-center overflow-hidden px-6"
      >
        {/* Glowing orb */}
        <div className="absolute top-1/3 right-1/4 h-[500px] w-[500px] rounded-full bg-lime-400/5 blur-[128px]" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-xs font-medium text-lime-400">
                2026 Season — Formula 4
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-6xl font-bold leading-[0.95] sm:text-7xl md:text-8xl">
              Marco
              <br />
              <span className="text-lime-400">Vega</span>
            </h1>

            <p className="mt-6 max-w-md text-lg text-zinc-500">
              Young. Fast. Hungry. Rising through the ranks of professional open-wheel racing with eyes set on the top.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full bg-lime-400 px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-lime-300 hover:shadow-lg hover:shadow-lime-400/20"
              >
                My Story
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-lime-400/30 hover:bg-white/5"
              >
                Sponsorship Inquiries
              </a>
            </div>
          </div>

          {/* Large driver number */}
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 select-none opacity-[0.03] md:opacity-[0.04]">
            <span className="font-[family-name:var(--font-space-grotesk)] text-[20rem] font-bold leading-none md:text-[28rem]">
              07
            </span>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-5">
            {/* Photo placeholder */}
            <div className="relative lg:col-span-2">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-3xl bg-zinc-900">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-lime-400/10">
                      <svg
                        className="h-7 w-7 text-lime-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0"
                        />
                      </svg>
                    </div>
                    <p className="text-sm text-zinc-600">Driver portrait</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 h-24 w-24 rounded-2xl bg-lime-400/10 -z-10" />
            </div>

            {/* Bio */}
            <div className="lg:col-span-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
                About Me
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold">
                Every lap is a lesson
              </h2>
              <div className="mt-8 space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  I started racing karts at 11 years old at my local track, and
                  from the very first lap I knew this was what I wanted to do
                  with my life. Four years later, I earned my first regional
                  championship — and I haven&apos;t looked back since.
                </p>
                <p>
                  Now competing in Formula 4, I&apos;m focused on learning,
                  improving, and proving I belong at the highest levels of the
                  sport. I may be new to single-seaters, but I bring the same
                  hunger and determination that got me here.
                </p>
                <p>
                  Off the track, I&apos;m committed to fitness, sim racing, and
                  data analysis. I believe the modern racing driver needs to be
                  as sharp mentally as they are fast physically.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <div className="rounded-2xl bg-zinc-900 p-4 text-center">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-lime-400">
                    19
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">Age</p>
                </div>
                <div className="rounded-2xl bg-zinc-900 p-4 text-center">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-lime-400">
                    3
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">Podiums</p>
                </div>
                <div className="rounded-2xl bg-zinc-900 p-4 text-center">
                  <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-lime-400">
                    1
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">Championship</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Racing / Career */}
      <section id="racing" className="relative py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
              Career
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold">
              The journey so far
            </h2>
          </div>

          <div className="relative mt-16 space-y-0">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-lime-400/50 via-lime-400/20 to-transparent md:left-1/2" />

            {CAREER_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.year}
                className={`relative flex items-center gap-8 py-8 ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div
                  className={`hidden flex-1 md:block ${idx % 2 === 0 ? "text-right" : "text-left"}`}
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-5xl font-bold text-zinc-800">
                    {item.year}
                  </span>
                </div>

                {/* Dot */}
                <div className="absolute left-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:static md:translate-x-0">
                  <div className="h-4 w-4 rounded-full border-2 border-lime-400 bg-black" />
                </div>

                <div className="ml-12 flex-1 md:ml-0">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-lime-400 md:hidden">
                    {item.year}
                  </span>
                  <p className="mt-1 text-lg text-zinc-300 md:mt-0">
                    {item.achievement}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Aspirations */}
          <div className="mx-auto mt-24 max-w-2xl rounded-3xl border border-lime-400/10 bg-zinc-900/50 p-8 text-center md:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
              Looking Ahead
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold">
              &ldquo;My goal is to reach the top level of single-seater racing.
              Every race, every qualifying session, every data debrief brings me
              one step closer.&rdquo;
            </h3>
            <p className="mt-4 text-sm text-zinc-500">— Marco Vega</p>
          </div>
        </div>
      </section>

      {/* Gallery Placeholder */}
      <section id="gallery" className="relative py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
              Gallery
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold">
              On &amp; off the track
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${i === 0 || i === 5 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
              >
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <svg
                      className="mx-auto h-8 w-8 text-zinc-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                      />
                    </svg>
                    <p className="mt-2 text-xs text-zinc-700">Photo {i + 1}</p>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl border border-white/5 transition-colors group-hover:border-lime-400/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Contact */}
      <section id="contact" className="relative py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Social */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
                Follow My Journey
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold">
                Stay connected
              </h2>
              <p className="mt-4 text-zinc-500">
                Follow along for behind-the-scenes content, race updates, and
                everything in between.
              </p>

              <div className="mt-8 space-y-4">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    className="flex items-center justify-between rounded-2xl border border-white/5 bg-zinc-900 p-4 transition-all hover:border-lime-400/20 hover:bg-zinc-800"
                  >
                    <div>
                      <p className="font-semibold">{social.platform}</p>
                      <p className="text-sm text-zinc-500">{social.handle}</p>
                    </div>
                    <svg
                      className="h-5 w-5 text-zinc-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-lime-400">
                Get in Touch
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold">
                Let&apos;s talk
              </h2>
              <p className="mt-4 text-zinc-500">
                Interested in sponsorship, media inquiries, or just want to say
                hi? Drop me a message.
              </p>

              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-lime-400/50"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-lime-400/50"
                />
                <textarea
                  rows={4}
                  placeholder="Message"
                  className="w-full resize-none rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-lime-400/50"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-lime-400 px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-lime-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-lime-400">
                <span className="font-[family-name:var(--font-space-grotesk)] text-[10px] font-bold text-black">
                  MV
                </span>
              </div>
              <span className="text-sm text-zinc-600">
                &copy; 2026 Marco Vega Racing
              </span>
            </div>
            <div className="flex gap-6">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  className="text-xs text-zinc-600 transition-colors hover:text-lime-400"
                >
                  {s.platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
