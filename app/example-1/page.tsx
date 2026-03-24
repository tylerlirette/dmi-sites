"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Drivers", href: "#drivers" },
  { label: "Stats", href: "#stats" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
];

const DRIVERS = [
  {
    name: "Alex Mercer",
    number: "07",
    role: "Lead Driver",
    bio: "Three-time championship contender with 42 career podiums. Known for aggressive overtaking and consistency in wet conditions.",
  },
  {
    name: "Liam Tanaka",
    number: "23",
    role: "Driver",
    bio: "Rising through the ranks with back-to-back rookie championships. Brings raw speed and technical precision to the team.",
  },
  {
    name: "Sofia Reyes",
    number: "88",
    role: "Driver",
    bio: "Former karting world champion making waves in touring cars. Two race wins in her debut season with the team.",
  },
];

const STATS = [
  { value: "127", label: "Race Starts" },
  { value: "34", label: "Podium Finishes" },
  { value: "12", label: "Race Wins" },
  { value: "8", label: "Pole Positions" },
  { value: "3", label: "Championships" },
  { value: "19", label: "Seasons" },
];

const PARTNERS = [
  "Titan Motorsport",
  "VeloTech Engineering",
  "Nexus Fuel Systems",
  "Aeropoint Dynamics",
  "GridLine Logistics",
  "Apex Performance",
];

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const raceDate = new Date();
    raceDate.setDate(raceDate.getDate() + 18);
    raceDate.setHours(14, 0, 0, 0);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = raceDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className="flex gap-4">
      {units.map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-red-500/30 bg-red-950/40 font-[family-name:var(--font-rajdhani)] text-3xl font-bold text-white sm:h-20 sm:w-20 sm:text-4xl">
            {String(unit.value).padStart(2, "0")}
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-red-400">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ApexRacing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white font-[family-name:var(--font-inter)]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0B0B0F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#hero"
            className="font-[family-name:var(--font-rajdhani)] text-2xl font-bold uppercase tracking-widest"
          >
            <span className="text-red-500">Apex</span> Racing
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col gap-1.5 md:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition-all ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/5 bg-[#0B0B0F] px-6 py-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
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
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-red-500/5 blur-3xl" />

        {/* Diagonal racing stripe */}
        <div className="absolute top-0 right-0 h-full w-1/3 origin-top-right skew-x-[-12deg] bg-gradient-to-b from-red-600/8 to-transparent" />

        <div className="relative z-10 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-red-400">
            Championship Motorsport
          </p>
          <h1 className="font-[family-name:var(--font-rajdhani)] text-7xl font-bold uppercase leading-none tracking-tight sm:text-8xl md:text-9xl">
            <span className="text-red-500">Apex</span>
            <br />
            Racing
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-zinc-400">
            Competing at the highest level of professional touring car racing
            since 2007. Built on precision, power, and relentless ambition.
          </p>

          <div className="mt-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Next Race — Silverstone Circuit
            </p>
            <CountdownTimer />
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-none bg-red-600 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-red-700"
            >
              About the Team
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-none border border-white/20 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Work With Us
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="h-6 w-6 text-zinc-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-32">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
                About Us
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-rajdhani)] text-5xl font-bold uppercase leading-tight">
                Built to <span className="text-red-500">Win</span>
              </h2>
              <div className="mt-8 space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  Apex Racing was founded in 2007 by former racing engineer
                  Marcus Cole, driven by a singular vision: to build the most
                  technically advanced and fiercely competitive touring car team
                  in the championship.
                </p>
                <p>
                  Based in the heart of Motorsport Valley, the team has grown
                  from a two-car privateer outfit to a manufacturer-backed
                  powerhouse. Our state-of-the-art facility houses 45 engineers,
                  mechanics, and support staff dedicated to extracting every
                  tenth of a second.
                </p>
                <p>
                  With three championship titles, 12 race wins, and a reputation
                  for developing world-class talent, Apex Racing continues to
                  push the boundaries of what&apos;s possible on the racetrack.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#1C1C24]">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-red-500/30 bg-red-950/30">
                      <svg
                        className="h-8 w-8 text-red-500"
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
                    </div>
                    <p className="text-sm text-zinc-500">
                      Team photo placeholder
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 h-full w-full border border-red-500/20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Drivers */}
      <section id="drivers" className="relative bg-[#0E0E14] py-32">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              The Lineup
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-rajdhani)] text-5xl font-bold uppercase">
              Our Drivers
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {DRIVERS.map((driver) => (
              <div
                key={driver.number}
                className="group relative overflow-hidden border border-white/5 bg-[#14141C] transition-all duration-300 hover:border-red-500/30"
              >
                <div className="aspect-[3/4] w-full bg-[#1C1C24]">
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <span className="font-[family-name:var(--font-rajdhani)] text-8xl font-bold text-white/5 transition-colors group-hover:text-red-500/10">
                        {driver.number}
                      </span>
                      <p className="mt-2 text-sm text-zinc-600">
                        Driver photo
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-rajdhani)] text-2xl font-bold uppercase">
                        {driver.name}
                      </h3>
                      <p className="text-sm font-medium text-red-400">
                        {driver.role}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-rajdhani)] text-3xl font-bold text-white/10">
                      #{driver.number}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    {driver.bio}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-red-500 transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="relative py-32">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              By the Numbers
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-rajdhani)] text-5xl font-bold uppercase">
              Season Stats
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-px bg-white/5 md:grid-cols-3 lg:grid-cols-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0B0B0F] p-8 text-center transition-colors hover:bg-red-950/20"
              >
                <p className="font-[family-name:var(--font-rajdhani)] text-5xl font-bold text-red-500">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="relative bg-[#0E0E14] py-32">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              Our Partners
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-rajdhani)] text-5xl font-bold uppercase">
              Backed by the Best
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-500">
              We are proud to work with industry-leading partners who share our
              commitment to excellence and performance.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex aspect-[3/2] items-center justify-center border border-white/5 bg-[#14141C] p-4 transition-all hover:border-red-500/20 hover:bg-[#1C1C24]"
              >
                <span className="text-center text-sm font-medium text-zinc-600">
                  {partner}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-red-400 transition-colors hover:text-red-300"
            >
              Become a Partner
              <svg
                className="h-4 w-4"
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
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-32">
        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
              Get in Touch
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-rajdhani)] text-5xl font-bold uppercase">
              Work With Us
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-500">
              Interested in partnership opportunities, hospitality packages, or
              joining the team? We&apos;d love to hear from you.
            </p>
          </div>

          <form
            className="mt-12 space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border border-white/10 bg-[#14141C] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-red-500/50"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-white/10 bg-[#14141C] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-red-500/50"
              />
            </div>
            <input
              type="text"
              placeholder="Company / Organization"
              className="w-full border border-white/10 bg-[#14141C] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-red-500/50"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full resize-none border border-white/10 bg-[#14141C] px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-red-500/50"
            />
            <button
              type="submit"
              className="w-full bg-red-600 px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-red-700 sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#08080C] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <p className="font-[family-name:var(--font-rajdhani)] text-xl font-bold uppercase tracking-widest">
                <span className="text-red-500">Apex</span> Racing
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                &copy; 2026 Apex Racing Ltd. All rights reserved.
              </p>
            </div>

            <div className="flex gap-6">
              {["X", "Instagram", "Facebook", "YouTube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-zinc-600 transition-colors hover:text-red-400"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
