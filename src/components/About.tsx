
import {
  Lightbulb,
  Code2,
  BrainCircuit,
  TrendingUp,
  Rocket,
  GraduationCap,
} from "lucide-react";

const journey = [
  {
    step: "01",
    title: "Frontend Foundations",
    stack: "HTML, CSS, JavaScript",
    description:
      "Learning the fundamentals of responsive interfaces and interactive web experiences.",
  },
  {
    step: "02",
    title: "Modern Web Development",
    stack: "React, Next.js, TypeScript",
    description:
      "Building component-driven applications with modern frameworks and reusable architecture.",
  },
  {
    step: "03",
    title: "Backend Engineering",
    stack: "Node.js, Express, MongoDB, PostgreSQL",
    description:
      "Developing REST APIs, authentication systems and database-driven applications.",
  },
  {
    step: "04",
    title: "AI Engineering",
    stack: "Gemini, LangChain, LangGraph",
    description:
      "Exploring LLMs, AI agents and intelligent application workflows.",
  },
  {
    step: "05",
    title: "Building Products",
    stack: "Agentra AI, Synapse AI, ChatWave",
    description:
      "Applying engineering concepts to build functional products and solve practical problems.",
  },
];

const interests = [
  "AI & ML",
  "System Design",
  "Web Development",
  "Open Source",
  "Problem Solving",
  "Tech Innovation",
];

const stats = [
  { value: "04+", label: "Projects Built" },
  { value: "MERN", label: "Primary Stack" },
  { value: "AI", label: "Engineering Interest" },
  { value: "2027", label: "Graduation Year" },
];

const drives = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "Exploring new technologies, understanding how things work and constantly asking better questions.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Building",
    description:
      "Turning ideas into useful digital products through thoughtful design and engineering.",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Experimenting",
    description:
      "Exploring AI, emerging tools and new approaches to solving engineering problems.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Growing",
    description:
      "Strengthening problem-solving skills and continuously improving my engineering fundamentals.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1440px] border-t border-border px-6 py-20 lg:px-10 lg:py-24"
    >
      {/* Section Heading */}
      <div className="mb-12">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          02 // About Me
        </p>

        <h2 className="mt-3 font-display text-6xl leading-[0.9] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
          ABOUT ME<span className="text-accent">.</span>
        </h2>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">

          {/* Introduction */}
          <p className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
            Full-Stack Developer focused on building{" "}
            <span className="text-accent">
              intelligent, scalable software.
            </span>
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            I&apos;m Mohammad Faiz, a Computer Science undergraduate
            passionate about full-stack engineering and AI-powered
            applications. I enjoy building products from the ground up
            — designing intuitive interfaces, engineering reliable
            backend systems, and integrating AI to solve practical
            problems.
          </p>

          {/* Journey Timeline */}
          <div className="mt-12">
            <p className="mb-7 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
              <span className="h-1 w-1 rounded-full bg-accent" />
              My Journey
            </p>

            <ol className="relative space-y-7 border-l border-border pl-6">
              {journey.map((item) => (
                <li key={item.step} className="group relative">

                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#f5f5f0] bg-accent transition-transform duration-200 group-hover:scale-125"
                  />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {item.step}
                    </span>

                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.stack}
                  </p>

                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-5 lg:col-span-5">

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#f5f5f0] p-5 transition-colors hover:bg-white/60"
              >
                <p className="font-display text-3xl leading-none tracking-tight text-foreground sm:text-4xl">
                  {stat.value}
                </p>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="border border-border bg-[#f5f5f0] p-6">
            <div className="flex items-center gap-2">
              <GraduationCap size={16} className="text-accent" />

              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Education
              </p>
            </div>

            <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
              B.Tech &ndash; Computer Science &amp; Engineering
            </h3>

            <p className="mt-3 text-sm text-foreground/85">
              Quantum University, Roorkee
            </p>

            <p className="mt-1 font-mono text-xs text-accent">
              Class of 2023 &ndash; 2027
            </p>
          </div>

          {/* Interests */}
          <div className="border border-border bg-[#f5f5f0] p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Areas of Interest
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-white/50 px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-[#f5f5f0]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Current Focus */}
          <div className="border border-foreground bg-foreground p-6 text-[#f5f5f0]">
            <div className="flex items-center gap-2">
              <Rocket size={16} className="text-accent" />

              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                Current Focus
              </p>
            </div>

            <h3 className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
              Ready to build what matters.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Looking for opportunities to contribute, learn and grow
              as a Full-Stack Developer / Software Engineer.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />

              <span className="font-mono text-xs text-white/80">
                Open to Opportunities
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* WHAT DRIVES ME */}
      <div className="mt-24 border-t border-border pt-14">

        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              // Beyond Writing Code
            </p>

            <h2 className="font-display text-4xl leading-none tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              WHAT DRIVES ME<span className="text-accent">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted">
            Good software is more than working code. It&apos;s about
            solving meaningful problems, making thoughtful engineering
            decisions and continuously improving.
          </p>
        </div>

        {/* Four Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {drives.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group border border-border bg-[#f5f5f0] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <div className="mb-9 flex items-center justify-between">
                  <Icon
                    size={25}
                    strokeWidth={1.6}
                    className="text-accent transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="font-mono text-xs text-muted">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
