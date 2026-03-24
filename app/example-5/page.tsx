"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Career", href: "#career" },
  { label: "Gallery", href: "#gallery" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Contact", href: "#contact" },
];

const CAREER = [
  {
    year: "2020–2022",
    title: "Karting — National & European Championships",
    description:
      "Won the national karting title in 2021 and finished runner-up in the European Karting Championship the following year.",
  },
  {
    year: "2023",
    title: "Formula 4 — Debut Season",
    description:
      "Stepped into single-seaters with a top-5 championship finish, earning the Rookie of the Year award with 4 podiums.",
  },
  {
    year: "2024",
    title: "Formula 4 — Championship Contender",
    description:
      "Finished 2nd in the championship with 3 race victories. Named the series' most improved driver.",
  },
  {
    year: "2025–Present",
    title: "Formula Regional European Championship",
    description:
      "Promoted to Formula Regional with Prestige Motorsport. Competing in a full European campaign across 10 circuits.",
  },
];

const ACHIEVEMENTS = [
  { value: "62", label: "Race Starts" },
  { value: "7", label: "Victories" },
  { value: "18", label: "Podiums" },
  { value: "4", label: "Pole Positions" },
  { value: "1", label: "Championship" },
  { value: "22", label: "Age" },
];

const SPONSORS = [
  { name: "Prestige Motorsport", role: "Team" },
  { name: "Elara Sportswear", role: "Title Sponsor" },
  { name: "Caliber Engineering", role: "Technical Partner" },
  { name: "Voss Helmets", role: "Equipment" },
  { name: "Seren Nutrition", role: "Performance Partner" },
  { name: "Driftline Media", role: "Media Partner" },
];

export default function ElenaVasquez() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-800 font-[family-name:var(--font-inter)]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-teal-800/5 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <div className="h-7 w-px bg-teal-700" />
            <span className="font-[family-name:var(--font-lora)] text-lg font-semibold tracking-tight text-slate-800">
              Elena Vasquez
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400 transition-colors hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-5 bg-slate-600 transition-all ${mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-px w-5 bg-slate-600 transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px w-5 bg-slate-600 transition-all ${mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-teal-800/5 bg-[#FAF7F2] px-6 py-4 lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm text-slate-400 transition-colors hover:text-teal-700"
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
        className="relative flex min-h-screen items-center px-6 pt-20"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
              Formula Regional European Championship
            </p>

            <h1 className="mt-4 font-[family-name:var(--font-lora)] text-5xl font-bold leading-[1.1] text-slate-800 sm:text-6xl lg:text-7xl">
              Elena
              <br />
              Vasquez
            </h1>

            <div className="mt-2 h-px w-16 bg-teal-600" />

            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-400">
              Racing with precision, competing with purpose. Representing the
              next generation of open-wheel talent across Europe&apos;s most
              prestigious circuits.
            </p>

            <div className="mt-10 flex items-center gap-5">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-none border border-teal-700 bg-teal-700 px-7 py-3 text-sm font-medium text-white transition-all hover:bg-teal-800"
              >
                About Me
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
              >
                Partner With Me
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Quick facts */}
            <div className="mt-14 flex gap-10">
              <div>
                <p className="font-[family-name:var(--font-lora)] text-3xl font-bold text-teal-700">
                  #34
                </p>
                <p className="text-xs text-slate-400">Car Number</p>
              </div>
              <div className="h-12 w-px bg-slate-200" />
              <div>
                <p className="font-[family-name:var(--font-lora)] text-3xl font-bold text-teal-700">
                  7
                </p>
                <p className="text-xs text-slate-400">Career Wins</p>
              </div>
              <div className="h-12 w-px bg-slate-200" />
              <div>
                <p className="font-[family-name:var(--font-lora)] text-3xl font-bold text-teal-700">
                  22
                </p>
                <p className="text-xs text-slate-400">Years Old</p>
              </div>
            </div>
          </div>

          {/* Portrait placeholder */}
          <div className="relative hidden lg:block">
            <div className="aspect-[3/4] overflow-hidden bg-gradient-to-b from-[#E8E3DA] to-[#D6CFC4]">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 h-px w-12 bg-teal-700/20" />
                  <p className="font-[family-name:var(--font-lora)] text-sm italic text-slate-400">
                    Driver portrait
                  </p>
                  <div className="mx-auto mt-3 h-px w-12 bg-teal-700/20" />
                </div>
              </div>
            </div>
            <div className="absolute -left-3 -top-3 h-16 w-16 border-l-2 border-t-2 border-teal-600/30" />
            <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b-2 border-r-2 border-teal-600/30" />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
                About
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl font-bold text-slate-800 lg:text-4xl">
                Driven by more than speed
              </h2>
              <div className="mt-3 h-px w-12 bg-teal-600" />
            </div>

            <div className="space-y-5 text-slate-500 leading-relaxed lg:col-span-7 lg:col-start-6">
              <p className="text-lg text-slate-600">
                I grew up watching Formula 1 with my family in Barcelona.
                By the time I was nine, I was racing karts competitively.
                By fourteen, I knew this wasn&apos;t a hobby — it was a calling.
              </p>
              <p>
                After winning the national karting championship and finishing
                runner-up at the European level, I made the leap to
                single-seaters in 2023. My Formula 4 career saw rapid
                improvement — a Rookie of the Year award, three race wins, and
                a runner-up championship finish that earned me a seat in
                Formula Regional.
              </p>
              <p>
                Today, I race for Prestige Motorsport in the Formula Regional
                European Championship, competing across iconic circuits from
                Monza to Spa. My goal is clear: reach Formula 1. Every lap,
                every session, every weekend is a step on that journey.
              </p>
              <p>
                Off the track, I&apos;m passionate about inspiring young girls
                to pursue motorsport. I believe the grid should reflect the
                world, and I&apos;m committed to being part of that change.
              </p>

              <blockquote className="mt-6 border-l-2 border-teal-600 pl-5">
                <p className="font-[family-name:var(--font-lora)] text-lg italic text-slate-600">
                  &ldquo;Speed is a talent. Consistency is a discipline. I want
                  to master both.&rdquo;
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="border-y border-slate-200/60 bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-slate-200/60 md:grid-cols-6">
          {ACHIEVEMENTS.map((stat) => (
            <div key={stat.label} className="px-4 py-10 text-center">
              <p className="font-[family-name:var(--font-lora)] text-3xl font-bold text-teal-700 md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Timeline */}
      <section id="career" className="bg-white py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <span className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
              Career
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl font-bold text-slate-800 lg:text-4xl">
              The road so far
            </h2>
            <div className="mx-auto mt-3 h-px w-12 bg-teal-600" />
          </div>

          <div className="mt-20 space-y-12">
            {CAREER.map((item, idx) => (
              <div
                key={item.year}
                className="group relative grid gap-6 md:grid-cols-12"
              >
                <div className="md:col-span-3">
                  <span className="font-[family-name:var(--font-lora)] text-lg font-semibold text-teal-700">
                    {item.year}
                  </span>
                </div>

                <div className="hidden md:col-span-1 md:flex md:justify-center">
                  <div className="relative flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full border-2 border-teal-600 bg-[#FAF7F2] transition-all group-hover:bg-teal-600" />
                    {idx < CAREER.length - 1 && (
                      <div className="h-full w-px bg-teal-600/15" />
                    )}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <h3 className="text-lg font-semibold text-slate-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-[#FAF7F2] py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
              Gallery
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl font-bold text-slate-800 lg:text-4xl">
              Moments that matter
            </h2>
            <div className="mx-auto mt-3 h-px w-12 bg-teal-600" />
          </div>

          <div className="mt-16 grid grid-cols-6 gap-3">
            {[
              "col-span-4 row-span-2",
              "col-span-2",
              "col-span-2",
              "col-span-2",
              "col-span-2",
              "col-span-2",
            ].map((span, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden bg-[#E8E3DA] ${span}`}
              >
                <div className="flex aspect-[4/3] items-center justify-center">
                  <div className="text-center">
                    <svg className="mx-auto h-7 w-7 text-[#C4BDB2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                    </svg>
                    <p className="mt-2 text-xs text-[#B5AEA3]">Photo {i + 1}</p>
                  </div>
                </div>
                <div className="absolute inset-0 border border-transparent transition-colors group-hover:border-teal-600/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section id="sponsors" className="bg-white py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
              Partners
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl font-bold text-slate-800 lg:text-4xl">
              Proudly supported by
            </h2>
            <div className="mx-auto mt-3 h-px w-12 bg-teal-600" />
            <p className="mx-auto mt-4 max-w-lg text-sm text-slate-400">
              Grateful for the partners who invest in my career and share the
              vision of competing at the highest level.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3">
            {SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="group flex flex-col items-center justify-center border border-slate-100 bg-[#FAF7F2] p-8 text-center transition-all hover:border-teal-200 hover:bg-teal-50/30"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-teal-600/15 bg-white">
                  <span className="text-xs font-bold text-teal-700">
                    {sponsor.name.split(" ").map((w) => w[0]).join("")}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-lora)] font-semibold text-slate-700">
                  {sponsor.name}
                </p>
                <p className="mt-1 text-xs text-teal-600/60">{sponsor.role}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 transition-colors hover:text-teal-900"
            >
              Become a partner
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#FAF7F2] py-28">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <span className="font-[family-name:var(--font-lora)] text-sm italic text-teal-700">
            Contact
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-lora)] text-3xl font-bold text-slate-800 lg:text-4xl">
            Let&apos;s connect
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-teal-600" />
          <p className="mx-auto mt-4 max-w-md text-sm text-slate-400">
            For sponsorship inquiries, media requests, or general questions
            — I&apos;d love to hear from you.
          </p>

          <form className="mt-12 space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none transition-colors focus:border-teal-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none transition-colors focus:border-teal-500"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Subject
              </label>
              <input
                type="text"
                placeholder="What's this about?"
                className="w-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none transition-colors focus:border-teal-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Your message..."
                className="w-full resize-none border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-300 outline-none transition-colors focus:border-teal-500"
              />
            </div>
            <div className="pt-2 text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center border border-teal-700 bg-teal-700 px-10 py-3 text-sm font-medium text-white transition-all hover:bg-teal-800"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-6 w-px bg-teal-700" />
                <span className="font-[family-name:var(--font-lora)] text-lg font-semibold">
                  Elena Vasquez
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Formula Regional racing driver. Proudly racing with Prestige
                Motorsport across Europe.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-widest text-teal-700">
                Quick Links
              </h4>
              <div className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-slate-400 transition-colors hover:text-teal-700"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-widest text-teal-700">
                Follow
              </h4>
              <div className="mt-4 space-y-2">
                {["Instagram", "X", "TikTok", "YouTube"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="block text-sm text-slate-400 transition-colors hover:text-teal-700"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-100 pt-8">
            <p className="text-center text-xs text-slate-300">
              &copy; 2026 Elena Vasquez. All rights reserved. Website by DMI Sites.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
