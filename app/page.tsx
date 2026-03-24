import Link from "next/link";

const examples = [
  {
    href: "/example-1",
    title: "Apex Racing",
    subtitle: "Professional Racing Team",
    description:
      "A bold, dark-themed team site with aggressive styling, driver roster, season stats, and sponsor showcase.",
    palette: ["#0B0B0F", "#E11D48", "#FFFFFF", "#1C1C24"],
    tags: ["Team", "Multi-Driver", "Dark Theme"],
  },
  {
    href: "/example-2",
    title: "Marco Vega",
    subtitle: "Rookie Driver",
    description:
      "A clean, energetic site designed for an emerging driver with limited assets. Neon accents with minimal but impactful content.",
    palette: ["#000000", "#84CC16", "#A3E635", "#1A1A1A"],
    tags: ["Individual", "Rookie", "Minimal Content"],
  },
  {
    href: "/example-3",
    title: "James Thornton",
    subtitle: "Veteran GT Driver",
    description:
      "A premium, sophisticated site showcasing a seasoned career. Elegant navy and gold palette with rich content sections.",
    palette: ["#0C1222", "#D4A842", "#F5F0EB", "#1A2744"],
    tags: ["Individual", "Veteran", "Premium"],
  },
  {
    href: "/example-4",
    title: "Summit Rally Co.",
    subtitle: "Rally Racing Team",
    description:
      "A clean, airy team site with a warm white background and orange accents. Schedule, team roster, and gallery sections.",
    palette: ["#FFFFFF", "#EA580C", "#F5F5F4", "#44403C"],
    tags: ["Team", "Light Theme", "Rally"],
  },
  {
    href: "/example-5",
    title: "Elena Vasquez",
    subtitle: "Formula Regional Driver",
    description:
      "An elegant, warm-toned site with cream backgrounds and teal accents. Editorial feel with career timeline and sponsor showcase.",
    palette: ["#FAF7F2", "#0F766E", "#E8E3DA", "#1E293B"],
    tags: ["Individual", "Light Theme", "Editorial"],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <h1 className="text-3xl font-bold tracking-tight">DMI Sites</h1>
          <p className="mt-2 text-zinc-400">
            Single-page website examples for motorsports teams &amp; drivers
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {examples.map((ex) => (
            <Link
              key={ex.href}
              href={ex.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all duration-300 hover:border-white/25 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="flex h-32 items-end gap-1 px-6 pt-6">
                {ex.palette.map((color) => (
                  <div
                    key={color}
                    className="flex-1 rounded-t-lg transition-all duration-300 group-hover:h-full"
                    style={{
                      backgroundColor: color,
                      height: "60%",
                    }}
                  />
                ))}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold">{ex.title}</h2>
                <p className="text-sm font-medium text-zinc-400">
                  {ex.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-500">
                  {ex.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {ex.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 px-6 py-4">
                <span className="text-sm font-medium text-zinc-400 transition-colors group-hover:text-white">
                  View Example &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
