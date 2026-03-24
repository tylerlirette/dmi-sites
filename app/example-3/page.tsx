"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Biography", href: "#bio" },
  { label: "Career", href: "#career" },
  { label: "Achievements", href: "#achievements" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
];

const CAREER_TIMELINE = [
  {
    year: "2011–2013",
    title: "Formula Renault & Early Career",
    description:
      "Graduated from karting to single-seaters, finishing 3rd in the Formula Renault 2.0 NEC championship in his sophomore year.",
  },
  {
    year: "2014–2016",
    title: "GT3 Debut & First Wins",
    description:
      "Transitioned to GT racing with a factory-affiliated team. Secured first GT3 victory at Spa-Francorchamps in 2015 and earned a factory contract.",
  },
  {
    year: "2017–2019",
    title: "Championship Contention",
    description:
      "Back-to-back championship runner-up finishes before clinching the GT Championship title in 2019 with 6 wins and 11 podiums.",
  },
  {
    year: "2020–2022",
    title: "Endurance Racing Excellence",
    description:
      "Expanded to endurance racing with class victories at the 24 Hours of Spa, Bathurst 12 Hour, and a podium finish at Le Mans.",
  },
  {
    year: "2023–Present",
    title: "Team Principal & Driver",
    description:
      "Launched Thornton Motorsport while continuing to compete. Running a two-car GT program and mentoring the next generation.",
  },
];

const ACHIEVEMENTS = [
  { value: "247", label: "Career Race Starts" },
  { value: "38", label: "Race Wins" },
  { value: "94", label: "Podium Finishes" },
  { value: "2", label: "Championship Titles" },
  { value: "15", label: "Years Professional" },
  { value: "6", label: "Endurance Victories" },
];

const SPONSORS = [
  { name: "Meridian Watches", tier: "Principal" },
  { name: "Castellan Engineering", tier: "Principal" },
  { name: "Heritage Motors", tier: "Major" },
  { name: "Virtus Performance", tier: "Major" },
  { name: "Laurent & Cole", tier: "Official" },
  { name: "Apex Lubricants", tier: "Official" },
  { name: "Nordic Composites", tier: "Technical" },
  { name: "SignalPath Analytics", tier: "Technical" },
];

export default function JamesThornton() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0C1222] text-[#F5F0EB] font-[family-name:var(--font-inter)]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#D4A842]/10 bg-[#0C1222]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#hero" className="flex items-center gap-3">
            <div className="h-8 w-px bg-[#D4A842]" />
            <div>
              <span className="font-[family-name:var(--font-dm-serif)] text-lg tracking-wide">
                James Thornton
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0EB]/50 transition-colors hover:text-[#D4A842]"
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
              <span
                className={`block h-px w-6 bg-[#D4A842] transition-all ${mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-[#D4A842] transition-all ${mobileMenuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-[#D4A842] transition-all ${mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#D4A842]/10 bg-[#0C1222] px-6 py-6 lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 text-sm text-[#F5F0EB]/50 transition-colors hover:text-[#D4A842]"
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
        className="relative flex min-h-screen items-center overflow-hidden"
      >
        {/* Subtle radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#1A2744_0%,_transparent_60%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/30 to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
              Professional GT Racing Driver
            </p>

            <h1 className="mt-4 font-[family-name:var(--font-dm-serif)] text-6xl leading-[1.05] sm:text-7xl lg:text-8xl">
              James
              <br />
              <span className="text-[#D4A842]">Thornton</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#F5F0EB]/50">
              Fifteen years at the pinnacle of GT racing. Two championship
              titles. A legacy built on precision, perseverance, and an
              unwavering pursuit of excellence.
            </p>

            <div className="mt-10 flex items-center gap-6">
              <a
                href="#bio"
                className="group inline-flex items-center gap-3 border border-[#D4A842] px-8 py-3 text-sm font-medium uppercase tracking-wider text-[#D4A842] transition-all hover:bg-[#D4A842] hover:text-[#0C1222]"
              >
                Explore
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
              <div className="h-8 w-px bg-[#F5F0EB]/10" />
              <span className="text-xs uppercase tracking-widest text-[#F5F0EB]/30">
                Car #44
              </span>
            </div>
          </div>

          {/* Hero image placeholder */}
          <div className="relative hidden lg:block">
            <div className="aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-[#1A2744] to-[#0F1A30]">
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-px w-16 bg-[#D4A842]/30" />
                  <p className="text-sm text-[#F5F0EB]/20">
                    Driver portrait
                  </p>
                  <div className="mx-auto mt-4 h-px w-16 bg-[#D4A842]/30" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 h-32 w-32 border border-[#D4A842]/10" />
            <div className="absolute -top-4 -right-4 h-32 w-32 border border-[#D4A842]/10" />
          </div>
        </div>
      </section>

      {/* Biography */}
      <section id="bio" className="relative py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
                Biography
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-dm-serif)] text-4xl">
                The man behind the helmet
              </h2>
            </div>

            <div className="space-y-6 text-[#F5F0EB]/60 leading-relaxed lg:col-span-7 lg:col-start-6">
              <p className="text-lg text-[#F5F0EB]/80">
                Born in Oxfordshire, England, James Thornton discovered his
                passion for racing at the age of eight, watching the British
                Touring Car Championship with his father. That spark of
                inspiration ignited a journey that would take him to the summit
                of GT racing.
              </p>
              <p>
                After a successful karting career that saw him win two national
                titles, James graduated to single-seaters before finding his
                true calling in GT machinery. His natural affinity for
                endurance racing — the strategy, the car management, the
                relentless pursuit of consistency — set him apart.
              </p>
              <p>
                Today, James balances his driving career with his role as
                founder of Thornton Motorsport, a team dedicated to developing
                young drivers and competing at the highest level of GT racing.
                His philosophy is simple: preparation, precision, and the
                patience to let results come.
              </p>

              <blockquote className="border-l-2 border-[#D4A842] pl-6 italic text-[#F5F0EB]/70">
                &ldquo;The car doesn&apos;t care about your reputation. Every
                session, you have to earn it again. That&apos;s what keeps me
                coming back.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section id="career" className="relative bg-[#0A0F1C] py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/20 to-transparent" />
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
              Career
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-dm-serif)] text-4xl">
              A career defined by milestones
            </h2>
          </div>

          <div className="mt-20 space-y-16">
            {CAREER_TIMELINE.map((item, idx) => (
              <div key={item.year} className="group relative grid gap-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <span className="font-[family-name:var(--font-dm-serif)] text-2xl text-[#D4A842]">
                    {item.year}
                  </span>
                </div>

                <div className="relative md:col-span-1">
                  <div className="absolute left-3 top-3 -bottom-16 w-px bg-[#D4A842]/10 last:hidden md:left-1/2" />
                  <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A842]/30 bg-[#0A0F1C]">
                    <div className="h-2 w-2 rounded-full bg-[#D4A842] transition-all group-hover:h-3 group-hover:w-3" />
                  </div>
                </div>

                <div className="md:col-span-8">
                  <h3 className="text-xl font-semibold text-[#F5F0EB]">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[#F5F0EB]/50">
                    {item.description}
                  </p>
                </div>
                {idx < CAREER_TIMELINE.length - 1 && (
                  <div className="hidden md:col-span-1 md:col-start-4 md:block">
                    <div className="ml-[calc(50%-0.5px)] h-16 w-px bg-gradient-to-b from-[#D4A842]/20 to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="relative py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
              Statistics
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-dm-serif)] text-4xl">
              Numbers that tell the story
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {ACHIEVEMENTS.map((stat) => (
              <div
                key={stat.label}
                className="group border border-[#D4A842]/10 bg-[#0A0F1C] p-6 text-center transition-all hover:border-[#D4A842]/30"
              >
                <p className="font-[family-name:var(--font-dm-serif)] text-4xl text-[#D4A842]">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-[#F5F0EB]/40">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Featured achievement */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "🏆",
                title: "GT Championship 2019",
                desc: "Dominant title-winning season with 6 victories and 11 podium finishes from 18 rounds.",
              },
              {
                icon: "🏁",
                title: "24 Hours of Spa — Class Winner",
                desc: "Led the GT3 Pro-Am class to a historic victory with co-drivers at the legendary Circuit de Spa-Francorchamps.",
              },
              {
                icon: "⭐",
                title: "Bathurst 12 Hour Podium",
                desc: "Third overall at Mount Panorama in a field of 34 cars, racing through the night on one of the world's most demanding circuits.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="border border-[#D4A842]/10 p-8 transition-all hover:border-[#D4A842]/20 hover:bg-[#0A0F1C]"
              >
                <span className="text-3xl">{feat.icon}</span>
                <h3 className="mt-4 font-[family-name:var(--font-dm-serif)] text-xl">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F0EB]/40">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners / Sponsors */}
      <section id="partners" className="relative bg-[#0A0F1C] py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
              Partners
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-dm-serif)] text-4xl">
              Trusted partnerships
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-[#F5F0EB]/40">
              Proud to work alongside brands that share a commitment to
              performance, heritage, and craftsmanship.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {SPONSORS.map((sponsor) => (
              <div
                key={sponsor.name}
                className="flex flex-col items-center justify-center border border-[#D4A842]/5 bg-[#0C1222] p-8 text-center transition-all hover:border-[#D4A842]/20"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4A842]/20">
                  <span className="text-xs font-bold text-[#D4A842]">
                    {sponsor.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                </div>
                <p className="text-sm font-medium">{sponsor.name}</p>
                <p className="mt-1 text-xs text-[#D4A842]/60">
                  {sponsor.tier} Partner
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-32">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A842]/20 to-transparent" />
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4A842]">
            Contact
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-dm-serif)] text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-[#F5F0EB]/40">
            For partnership opportunities, media enquiries, or to discuss
            driver coaching and mentorship programs.
          </p>

          <form
            className="mt-12 space-y-4 text-left"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border-b border-[#D4A842]/20 bg-transparent px-2 py-3 text-sm text-[#F5F0EB] placeholder-[#F5F0EB]/30 outline-none transition-colors focus:border-[#D4A842]/60"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border-b border-[#D4A842]/20 bg-transparent px-2 py-3 text-sm text-[#F5F0EB] placeholder-[#F5F0EB]/30 outline-none transition-colors focus:border-[#D4A842]/60"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              className="w-full border-b border-[#D4A842]/20 bg-transparent px-2 py-3 text-sm text-[#F5F0EB] placeholder-[#F5F0EB]/30 outline-none transition-colors focus:border-[#D4A842]/60"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="w-full resize-none border-b border-[#D4A842]/20 bg-transparent px-2 py-3 text-sm text-[#F5F0EB] placeholder-[#F5F0EB]/30 outline-none transition-colors focus:border-[#D4A842]/60"
            />
            <div className="pt-4 text-center">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 border border-[#D4A842] px-10 py-3 text-sm font-medium uppercase tracking-wider text-[#D4A842] transition-all hover:bg-[#D4A842] hover:text-[#0C1222]"
              >
                Send Enquiry
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#D4A842]/10 bg-[#080D19] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-px bg-[#D4A842]" />
                <span className="font-[family-name:var(--font-dm-serif)] text-xl">
                  James Thornton
                </span>
              </div>
              <p className="mt-4 text-sm text-[#F5F0EB]/30">
                Professional GT racing driver. Team principal. Mentor. Fifteen
                years at the pinnacle of motorsport.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-widest text-[#D4A842]">
                Quick Links
              </h4>
              <div className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-[#F5F0EB]/30 transition-colors hover:text-[#D4A842]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium uppercase tracking-widest text-[#D4A842]">
                Follow
              </h4>
              <div className="mt-4 space-y-2">
                {["Instagram", "X", "LinkedIn", "YouTube"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="block text-sm text-[#F5F0EB]/30 transition-colors hover:text-[#D4A842]"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#D4A842]/5 pt-8">
            <p className="text-center text-xs text-[#F5F0EB]/20">
              &copy; 2026 James Thornton. All rights reserved. Website by DMI
              Sites.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
