import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="mx-auto w-full max-w-[1440px] border-x border-border bg-background">
      {/* Top Header & Breadcrumb */}
      <header className="border-b border-border px-6 py-12 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted">
          <p>
            /{" "}
            <Link
              href="/projects"
              className="text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Projects
            </Link>{" "}
            / <span className="text-foreground">{project.title}</span>
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-surface"
          >
            &larr; Back to Projects
          </Link>
        </div>

        <h1 className="mt-8 font-display text-5xl tracking-tight text-foreground sm:text-7xl">
          {project.title.toUpperCase()}
          <span className="text-accent">.</span>
        </h1>

        <p className="mt-2 text-base text-muted sm:text-lg">
          {project.tagline}
        </p>

        {/* Tech Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-foreground/25 bg-surface px-3.5 py-1 font-mono text-[11px] text-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Action Buttons: Live Portal beside GitHub Repository */}
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-surface transition-colors hover:bg-accent"
            >
              Live Portal &#8599;
            </a>
          ) : (
            <span className="cursor-not-allowed rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-muted opacity-70">
              Live Portal (Coming Soon)
            </span>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-foreground bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-surface"
            >
              GitHub Repository &#8599;
            </a>
          )}
        </div>
      </header>

      {/* Optional Project Preview Banner */}
      {project.image && (
        <div className="border-b border-border bg-surface p-6 lg:p-12">
          <div className="relative aspect-video w-full overflow-hidden border border-border">
            <Image
              src={project.image}
              alt={`${project.title} workspace preview`}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* 01 // Overview & The Problem */}
      <section className="border-b border-border px-6 py-12 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          01 // Overview &amp; The Problem
        </p>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Problem
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Building reliable, maintainable systems for{" "}
              {project.tagline.toLowerCase()} requires clean state management,
              clear data boundaries, and predictable user workflows without
              sacrificing speed.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Solution
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* 02 // Technical Architecture */}
      <section className="border-b border-border bg-surface px-6 py-14 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          02 // Technical Architecture
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 md:flex-row md:items-center">
          <div className="flex-1 border border-foreground bg-background p-5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Client Layer
            </p>
            <p className="mt-1 font-semibold text-foreground">Frontend UI</p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              {project.tech.slice(0, 2).join(", ")}
            </p>
          </div>

          <span className="text-center font-mono text-lg text-accent md:px-1">
            &rarr;
          </span>

          <div className="flex-1 border border-foreground bg-background p-5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Core Logic
            </p>
            <p className="mt-1 font-semibold text-foreground">
              API &amp; Orchestration
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              {project.tech.slice(2, 4).join(", ") || "Modular Services"}
            </p>
          </div>

          <span className="text-center font-mono text-lg text-accent md:px-1">
            &rarr;
          </span>

          <div className="flex-1 border border-foreground bg-background p-5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
              Data &amp; AI
            </p>
            <p className="mt-1 font-semibold text-foreground">
              Storage &amp; Models
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              {project.tech.slice(4).join(", ") || "Persistent State"}
            </p>
          </div>
        </div>
      </section>

      {/* 03 // Challenges & 04 // Implemented Features */}
      <section className="grid grid-cols-1 border-b border-border lg:grid-cols-2">
        <div className="border-b border-border px-6 py-12 lg:border-b-0 lg:border-r lg:px-12">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            03 // Key Engineering Challenges &amp; Resolutions
          </p>

          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-2 border-b border-border pb-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Challenge 01
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  State &amp; Data Consistency
                </p>
              </div>
              <p className="text-sm text-muted">
                Structured predictable schemas and modular service boundaries so
                updates stay reliable across views.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Challenge 02
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Security &amp; Input Validation
                </p>
              </div>
              <p className="text-sm text-muted">
                Enforced clean validation, safe API handling, and scoped user
                permissions across all endpoints.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-12 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            04 // Implemented Features
          </p>

          <ul className="mt-6 space-y-3.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm text-foreground"
              >
                <span className="font-mono text-sm font-bold text-accent">
                  &#10003;
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 // What I Learned + Next Project */}
      <footer className="flex flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            05 // What I Learned
          </p>
          <p className="mt-1 text-sm text-foreground">
            Designing modular architecture, handling edge cases cleanly, and
            shipping production-ready interfaces end to end.
          </p>
        </div>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="group shrink-0 text-right"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Next Project
          </p>
          <p className="mt-0.5 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
            {nextProject.title} &rarr;
          </p>
        </Link>
      </footer>
    </main>
  );
}