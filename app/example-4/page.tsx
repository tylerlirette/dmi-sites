"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Schedule", href: "#schedule" },
  { label: "Gallery", href: "#gallery" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
];

const TEAM_MEMBERS = [
  {
    name: "Henrik Larsson",
    role: "Lead Driver",
    bio: "Two-time national rally champion with over a decade of experience on gravel, tarmac, and snow stages across three continents.",
  },
  {
    name: "Priya Nair",
    role: "Co-Driver / Navigator",
    bio: "One of the most sought-after navigators in the sport. Her precision pace-notes and calm under pressure have guided five different drivers to podium finishes.",
  },
  {
    name: "Tom Eriksson",
    role: "Driver — R5 Class",
    bio: "Young gun cutting his teeth in the R5 category. Regional champion last year, now stepping up to the national stage with Summit.",
  },
];

const SCHEDULE = [
  { round: "01", event: "Arctic Rally Finland", date: "Jan 24–26", surface: "Snow" },
  { round: "02", event: "Rally Portugal", date: "Mar 14–16", surface: "Gravel" },
  { round: "03", event: "Rally Italia Sardegna", date: "May 02–04", surface: "Gravel" },
  { round: "04", event: "Rally Estonia", date: "Jun 20–22", surface: "Gravel" },
  { round: "05", event: "Rallye Deutschland", date: "Aug 08–10", surface: "Tarmac" },
  { round: "06", event: "Wales Rally GB", date: "Oct 17–19", surface: "Gravel" },
];

const PARTNERS = [
  "Ridgeline Outdoor",
  "Boreal Tyres",
  "Axion Suspension",
  "Peak Fuel Co.",
  "Waymark GPS",
  "Ironside Fabrication",
];

const STATS = [
  { value: "86", label: "Rally Starts" },
  { value: "14", label: "Stage Wins" },
  { value: "23", label: "Podiums" },
  { value: "3", label: "Titles" },
];

export default function SummitRally() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-stone-900 font-[family-name:var(--font-plus-jakarta)]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-stone-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-600">
              <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 19h20L12 2z" />
              </svg>
            </div>
            <span className="font-[family-name:var(--font-sora)] text-lg font-bold tracking-tight">
              Summit Rally
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-500 transition-colors hover:text-orange-600"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col gap-1.5 lg:hidden"
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 w-6 bg-stone-800 transition-all ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-stone-800 transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-stone-800 transition-all ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-stone-100 bg-white px-6 py-4 lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm font-medium text-stone-500 transition-colors hover:text-orange-600"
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
        className="relative flex min-h-screen items-center overflow-hidden bg-stone-50 px-6 pt-20"
      >
        <div className="absolute right-0 top-0 h-full w-2/3 bg-gradient-to-l from-orange-50 to-transparent" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-100/60 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span className="text-xs font-semibold text-orange-700">
                2026 Season — National Rally Championship
              </span>
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-sora)] text-6xl font-bold leading-[1.05] tracking-tight text-stone-900 sm:text-7xl lg:text-8xl">
              Born for
              <br />
              <span className="text-orange-600">the stages.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-500">
              Summit Rally Co. is a professional rally team built on a passion
              for off-road racing, rugged engineering, and pushing machines and
              drivers to their absolute limits.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-700 hover:shadow-xl hover:shadow-orange-600/30"
              >
                Our Story
              </a>
              <a
                href="#schedule"
                className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-7 py-3 text-sm font-semibold text-stone-700 transition-all hover:border-stone-400 hover:bg-stone-50"
              >
                2026 Schedule
              </a>
            </div>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="absolute bottom-0 right-0 hidden h-[80%] w-[45%] lg:block">
          <div className="flex h-full items-center justify-center rounded-tl-[3rem] bg-stone-200/50">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-7 w-7 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <p className="text-sm text-stone-400">Rally car hero image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-stone-200 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-10 text-center">
              <p className="font-[family-name:var(--font-sora)] text-4xl font-bold text-orange-600">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-stone-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Image placeholder */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-orange-50">
                      <svg className="h-6 w-6 text-orange-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                      </svg>
                    </div>
                    <p className="text-sm text-stone-300">Workshop / team photo</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border-2 border-orange-200/40" />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                About Us
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
                Dirt in our blood,
                <br />
                trophies on the shelf.
              </h2>
              <div className="mt-8 space-y-4 text-stone-500 leading-relaxed">
                <p>
                  Summit Rally Co. was founded in 2014 in the forests of
                  Scandinavia, born from a simple idea: that rally racing is the
                  purest form of motorsport, and it deserves a team that matches
                  its intensity.
                </p>
                <p>
                  From our workshop in rural Sweden, we prepare, engineer, and
                  campaign our cars across gravel, snow, and tarmac stages around
                  the world. Our team of 18 specialists lives and breathes rally
                  — from the engineers who tune our suspensions to the mechanics
                  who rebuild gearboxes under service park lights.
                </p>
                <p>
                  Three national titles, 23 podium finishes, and a reputation
                  for running one of the most professional privateer operations
                  in the sport. We&apos;re not the biggest team. But we might be
                  the hungriest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-stone-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              The Crew
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-tight">
              Meet the team
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all hover:shadow-xl hover:shadow-stone-200/50"
              >
                <div className="aspect-[4/3] bg-stone-100">
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <svg className="mx-auto h-10 w-10 text-stone-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                      </svg>
                      <p className="mt-2 text-xs text-stone-300">Photo</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-sora)] text-xl font-bold">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-400">
                    {member.bio}
                  </p>
                </div>

                <div className="h-1 w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Calendar
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-tight">
              2026 Season Schedule
            </h2>
          </div>

          <div className="mt-16 space-y-3">
            {SCHEDULE.map((race) => (
              <div
                key={race.round}
                className="group flex items-center gap-6 rounded-xl border border-stone-200 bg-white p-5 transition-all hover:border-orange-300 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 font-[family-name:var(--font-sora)] text-sm font-bold text-orange-600">
                  {race.round}
                </span>
                <div className="flex-1">
                  <h3 className="font-[family-name:var(--font-sora)] font-bold text-stone-800">
                    {race.event}
                  </h3>
                  <p className="text-sm text-stone-400">{race.date}</p>
                </div>
                <span className="hidden rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-500 sm:inline-block">
                  {race.surface}
                </span>
                <svg className="h-5 w-5 text-stone-300 transition-colors group-hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-stone-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Gallery
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-tight">
              From the stages
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-xl bg-stone-200 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              >
                <div className={`flex items-center justify-center ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                  <div className="text-center">
                    <svg className="mx-auto h-8 w-8 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                    </svg>
                    <p className="mt-2 text-xs text-stone-400">Photo {i + 1}</p>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-xl border border-stone-200 transition-colors group-hover:border-orange-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section id="partners" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Supporters
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-tight">
              Our partners
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-stone-400">
              We&apos;re grateful for the partners who believe in what we do
              and help keep us on the stages.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex aspect-[3/2] items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-4 transition-all hover:border-orange-300 hover:bg-orange-50"
              >
                <span className="text-center text-sm font-semibold text-stone-400">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-stone-50 py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Contact
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-sora)] text-4xl font-bold tracking-tight">
              Get in touch
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-stone-400">
              Interested in sponsoring a rally team? Want to join us at a
              rally? Reach out and let&apos;s talk.
            </p>
          </div>

          <form className="mt-12 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-5 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-800 placeholder-stone-300 outline-none transition-colors focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/20 transition-all hover:bg-orange-700 sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-600">
                <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 19h20L12 2z" />
                </svg>
              </div>
              <span className="font-[family-name:var(--font-sora)] text-sm font-bold">
                Summit Rally Co.
              </span>
            </div>

            <p className="text-sm text-stone-400">
              &copy; 2026 Summit Rally Co. All rights reserved.
            </p>

            <div className="flex gap-6">
              {["Instagram", "YouTube", "Facebook", "X"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-stone-400 transition-colors hover:text-orange-600"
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
