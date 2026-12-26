
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
  SiGoogle,
  SiLangchain,
  SiDocker,
  SiRedis,
} from "react-icons/si";

import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Sparkles,
  ArrowUpRight,
  KeyRound,
  Workflow,
  Boxes,
  Cloud,
} from "lucide-react";

// Core Technology Categories
const coreCategories = [
  {
    index: "01",
    title: "Frontend Development",
    description: "Crafting responsive and interactive user experiences.",
    icon: Code2,
    items: [
      { name: "HTML5", logo: SiHtml5 },
      { name: "CSS3", logo: SiCss },
      { name: "JavaScript", logo: SiJavascript },
      { name: "TypeScript", logo: SiTypescript },
      { name: "React.js", logo: SiReact },
      { name: "Next.js", logo: SiNextdotjs },
      { name: "Tailwind CSS", logo: SiTailwindcss },
      { name: "Redux", logo: SiRedux },
    ],
  },
  {
    index: "02",
    title: "Backend Development",
    description: "Engineering APIs and server-side application logic.",
    icon: Server,
    items: [
      { name: "Node.js", logo: SiNodedotjs },
      { name: "Express.js", logo: SiExpress },
      { name: "REST APIs", logo: Workflow },
      { name: "Authentication", logo: KeyRound },
      { name: "JWT", logo: KeyRound },
    ],
  },
  {
    index: "03",
    title: "Databases",
    description: "Working with structured and flexible data systems.",
    icon: Database,
    items: [
      { name: "MongoDB", logo: SiMongodb },
      { name: "Mongoose", logo: SiMongoose },
      { name: "PostgreSQL", logo: SiPostgresql },
      { name: "SQL", logo: Database },
      { name: "Firebase", logo: SiFirebase },
    ],
  },
  {
    index: "04",
    title: "AI & GenAI",
    description: "Building intelligent applications and AI workflows.",
    icon: BrainCircuit,
    items: [
      { name: "Gemini API", logo: SiGoogle },
      { name: "Groq", logo: BrainCircuit },
      { name: "LangChain", logo: SiLangchain },
      { name: "LangGraph", logo: Workflow },
      { name: "MCP", logo: Boxes },
      { name: "LLMs", logo: BrainCircuit },
      { name: "AI Agents", logo: Sparkles },
      { name: "RAG", logo: Database },
    ],
  },
  {
    index: "05",
    title: "Tools & Deployment",
    description: "Managing development workflows and deployments.",
    icon: Wrench,
    items: [
      { name: "Git", logo: SiGit },
      { name: "GitHub", logo: SiGithub },
      { name: "Postman", logo: SiPostman },
      { name: "VS Code", logo: Code2 },
      { name: "Vercel", logo: SiVercel },
      { name: "Render", logo: SiRender },
    ],
  },
];

// Currently Exploring
const currentlyExploring = [
  { name: "Docker", logo: SiDocker },
  { name: "AWS", logo: Cloud },
  { name: "Redis", logo: SiRedis },
  { name: "System Design", logo: Boxes },
  { name: "CI/CD", logo: Workflow },
];

export default function TechStack() {
  return (
    <section
      id="stack"
      className="mx-auto w-full max-w-6xl border-t border-border px-6 py-20 lg:py-24"
    >
      {/* Section Header */}
      <div className="mb-12">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          03 // Tech Stack
        </p>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-5xl tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              TECH STACK<span className="text-accent">.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Technologies and tools I use to build modern web
              applications, engineer backend systems and develop
              AI-powered products.
            </p>
          </div>

          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Tools of the trade / 2026
          </span>
        </div>
      </div>

      {/* Core Stack Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {coreCategories.map((category) => {
          const CategoryIcon = category.icon;

          return (
            <article
              key={category.title}
              className="group border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_8px_25px_rgba(0,0,0,0.04)] sm:p-6"
            >
              {/* Category Header */}
              <div className="mb-5 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-border bg-white/60 text-accent">
                    <CategoryIcon size={19} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {category.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-muted">
                      {category.items.length} technologies
                    </p>
                  </div>
                </div>

                <span className="font-mono text-xs text-accent">
                  {category.index}
                </span>
              </div>

              {/* Description */}
              <p className="mb-5 text-xs leading-relaxed text-muted">
                {category.description}
              </p>

              {/* Technology Tiles */}
              <div className="grid grid-cols-2 gap-2">
                {category.items.map((skill) => {
                  const SkillIcon = skill.logo;

                  return (
                    <div
                      key={skill.name}
                      className="flex min-w-0 items-center gap-2.5 border border-border bg-white/40 px-2.5 py-3 transition-all duration-200 hover:border-accent hover:bg-white"
                    >
                      <SkillIcon
                        size={17}
                        className="shrink-0 text-foreground transition-colors group-hover:text-accent"
                      />

                      <span className="truncate text-[11px] font-medium text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>

              
            </article>
          );
        })}
      </div>

      {/* Currently Exploring */}
      <div className="mt-6 border border-border border-l-[3px] border-l-accent bg-surface p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-accent" />

              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Currently Exploring
              </p>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Expanding my knowledge into production infrastructure,
              cloud technologies and software architecture.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentlyExploring.map((item) => {
              const ExploreIcon = item.logo;

              return (
                <div
                  key={item.name}
                  className="flex items-center gap-2 border border-border bg-white/50 px-3 py-2 transition-colors hover:border-accent hover:text-accent"
                >
                  <ExploreIcon size={14} />

                  <span className="font-mono text-xs">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
