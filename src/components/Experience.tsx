import { EditorialReveal } from "@/components/MotionPrimitives";

const techTags = ["React", "Node.js", "Express", "MongoDB", "REST APIs"];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1440px] scroll-mt-16 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Column: Professional Experience */}
        <EditorialReveal className="border-b border-border px-6 py-20 lg:border-b-0 lg:border-r lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            01 // Professional Experience
          </p>
          <h2 className="mt-2 font-display text-5xl tracking-tight text-foreground sm:text-6xl">
            EXPERIENCE<span className="text-accent">.</span>
          </h2>

          {/* Connected Vertical Timeline */}
          <ol className="relative mt-10 space-y-12 border-l border-border pl-8">
            {/* JP IT Staffing */}
            <li className="group relative">
              <span className="absolute -left-[40px] top-1 h-4 w-4 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
              <h3 className="text-xl font-semibold text-foreground">
                JP IT Staffing
              </h3>
              <p className="mt-0.5 text-sm text-muted">
                Software Development Intern &mdash; 3 Months
              </p>

              <p className="mt-3 text-sm font-medium text-foreground">
                HireConnect / JobFinder Recruitment Application
              </p>

              <span className="mt-2 inline-block rounded bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                JUN &mdash; AUG 2025 | INTERNSHIP
              </span>

              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                  <span>
                    Engineered full-stack workflows for recruitment discovery,
                    job filtering, and automated notification systems.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                  <span>
                    Developed Express API endpoints and integrated MongoDB
                    database models.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-foreground" />
                  <span>
                    Optimized candidate matching query performance.
                  </span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-foreground/30 bg-surface px-3 py-1 font-mono text-[11px] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>

            {/* Quantum University
            <li className="relative">
              <span className="absolute -left-[40px] top-1 h-4 w-4 rounded-full bg-accent" />
              <h3 className="text-xl font-semibold text-foreground">
                Quantum University, Roorkee
              </h3>

              <span className="mt-2 inline-block rounded bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                2022 &mdash; 2026 | B.TECH CSE
              </span>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                B.Tech in Computer Science &amp; Engineering. Core focus on Data
                Structures, Algorithms, OOP/C++, Database Management, and
                Artificial Intelligence. CGPA: 7.9/10.
              </p>
            </li> */}
          </ol>
        </EditorialReveal>

        {/* Right Column: Research & Milestones */}
        <EditorialReveal delay={0.08} className="px-6 py-20 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            02 // Academic Research &amp; Achievements
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-tight text-foreground sm:text-6xl">
            RESEARCH &amp; MILESTONES<span className="text-accent">.</span>
          </h2>

          {/* Featured Research Card */}
          <div className="group mt-10 border border-foreground/40 bg-surface p-6 transition-colors duration-300 hover:border-accent">
            <h3 className="text-lg font-semibold text-foreground">
              Snake Species Classification Using Explainable Deep Learning
            </h3>
            <p className="mt-1 text-sm text-muted">
              Deep Learning / Computer Vision Research
            </p>
            <p className="mt-2 font-mono text-[11px] text-muted">
              ViT-B/16 &middot; CLIP Validation &middot; Grad-CAM Heatmaps
            </p>
            <p className="mt-4 text-sm leading-relaxed text-foreground/90">
              Built an explainable deep learning pipeline classifying snake
              species with CLIP-based image validation and ViT-B/16 vision
              transformers. Integrated Grad-CAM heatmap visualization for model
              interpretability.
            </p>
          </div>

          {/* Achievements & Milestones Stack */}
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-muted">
            03 // Achievements &amp; Milestones
          </p>

          <div className="mt-4 space-y-3">
            <div className="border border-foreground/40 bg-surface p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent">
              <p className="text-sm font-semibold text-foreground">
                GitHub Achievements
              </p>
              <p className="mt-1 text-xs text-muted">
                YOLO &amp; Quickdraw Badges (Faiz9994)
              </p>
            </div>

            <div className="border border-foreground/40 bg-surface p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent">
              <p className="text-sm font-semibold text-foreground">
                Open-Source &amp; Coding
              </p>
              <p className="mt-1 text-xs text-muted">
                Active contributor on GitHub, full-stack AI agent workflows and
                toolkits
              </p>
            </div>

            <div className="border border-foreground/40 bg-surface p-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent">
              <p className="text-sm font-semibold text-foreground">
                Technical Certifications
              </p>
              <p className="mt-1 text-xs text-muted">
                Cisco Networking Academy certification, AWS fundamentals
              </p>
            </div>
          </div>
        </EditorialReveal>
      </div>

      {/* Bottom Summary Strip */}
      <div className="flex flex-col items-start justify-between gap-2 border-t border-border px-6 py-4 font-mono text-[11px] uppercase tracking-widest text-muted sm:flex-row sm:items-center lg:px-10">
        <p>Total 7 Projects &middot; 3 Flagship &middot; 1 Research Paper</p>
        <p>&middot; Mohammad Faiz</p>
      </div>
    </section>
  );
}
