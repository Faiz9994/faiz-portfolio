"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { projects, type ProjectCategory } from "@/data/projects";

const categories: Array<"All" | ProjectCategory> = [
  "All",
  "AI & GenAI",
  "Full-Stack",
  "Research & Experiments",
];

export default function ProjectsPage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-16">
      {/* Back to Projects (scrolls back to Featured Projects on homepage) */}
      <Link
        href="/#work"
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-surface"
      >
        &larr; Back to Projects
      </Link>

      {/* Page Header */}
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          02 // Project Archive &amp; All Works
        </p>
        <h1 className="mt-2 font-display text-6xl tracking-tight text-foreground sm:text-7xl">
          ALL PROJECTS<span className="text-accent">.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          A comprehensive gallery of full-stack engineering, AI agents, and deep
          learning research.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                isActive
                  ? "border-foreground bg-foreground text-surface"
                  : "border-foreground/40 bg-surface text-foreground hover:border-foreground"
              }`}
            >
              {isActive ? `[ ${category} ]` : category}
            </button>
          );
        })}
      </div>

      {/* Full-Width 3-Column Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const caseStudyHref = `/projects/${project.slug}`;

          return (
            <article
              key={project.slug}
              role="link"
              tabIndex={0}
              onClick={() => router.push(caseStudyHref)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(caseStudyHref);
                }
              }}
              className="group flex cursor-pointer flex-col justify-between border border-foreground/70 bg-surface p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-foreground hover:shadow-xl"
            >
              <div>
                {/* Top Row: Red Index + Uppercase Title + Top-Right Details Button */}
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-2xl tracking-wide text-foreground sm:text-[26px]">
                    <span className="text-accent">{project.index} &mdash;</span>{" "}
                    {project.title.toUpperCase()}
                  </h2>

                  <Link
                    href={caseStudyHref}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 rounded-full border border-accent px-3 py-1 font-mono text-[11px] font-medium text-accent transition-colors hover:bg-accent hover:text-surface"
                  >
                    Details &rarr;
                  </Link>
                </div>

                <p className="mt-1 text-sm text-muted">{project.tagline}</p>

                {/* Tech Tag Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-foreground/25 px-2.5 py-0.5 font-mono text-[11px] text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Preview Thumbnail */}
                {project.image && (
                  <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-sm border border-border bg-foreground/5">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                )}

                {/* Feature Bullet Highlights */}
                <ul className="mt-5 space-y-1.5 text-xs text-muted">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="text-foreground">&bull;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons: 1. Live Portal, 2. GitHub */}
              <div
                className="mt-6 flex flex-wrap items-center gap-3 pt-2"
                onClick={(e) => e.stopPropagation()}
              >
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-foreground bg-foreground px-4 py-1.5 font-mono text-xs font-medium text-surface transition-colors hover:border-accent hover:bg-accent"
                  >
                    Live Portal &#8599;
                  </a>
                ) : (
                  <span className="cursor-not-allowed rounded-full border border-border px-4 py-1.5 font-mono text-xs font-medium text-muted opacity-70">
                    Live Portal (Coming Soon)
                  </span>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-foreground px-4 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-surface"
                  >
                    GitHub &#8599;
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}