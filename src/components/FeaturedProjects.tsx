import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.isFlagship);

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1440px] scroll-mt-16 border-t border-border px-6 py-16"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" />
          <h2 className="font-display text-2xl tracking-wide text-foreground sm:text-3xl">
            FEATURED PROJECTS
          </h2>
          <span className="font-mono text-xs text-muted">01 / 03</span>
        </div>

        <Link
          href="/projects"
          className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
        >
          View All Projects &rarr;
        </Link>
      </div>

      {/* 3-Column Card Grid with Thumbnails */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col justify-between overflow-hidden border border-border bg-surface transition-colors hover:border-foreground"
          >
            {/* Preview Thumbnail */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-foreground/5">
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-accent">
                    {project.index}
                  </span>
                  <span className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                    &rarr;
                  </span>
                </div>

                <h3 className="font-display text-2xl tracking-wide text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{project.tagline}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}