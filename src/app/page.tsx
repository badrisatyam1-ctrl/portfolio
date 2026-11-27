import {
  PERSONAL,
  PROJECTS,
  LEETCODE_DATA,
  HACKATHONS,
  OPEN_SOURCE,
} from "@/lib/constants";
import { getAllNotes } from "@/lib/markdown";
import PageTransition from "@/components/layout/PageTransition";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  BrainCircuit,
  Code2,
  MapPin,
  GraduationCap,
  GitPullRequest,
} from "lucide-react";

const CAPABILITIES = [
  {
    icon: BrainCircuit,
    title: "AI, Data & Computer Vision",
    description:
      "End-to-end CNN pipelines, transfer learning, and data-centric workflows with Python, TensorFlow, NumPy, and Pandas.",
  },
  {
    icon: Code2,
    title: "Full-Stack Web & Systems",
    description:
      "Production web applications with Next.js, TypeScript, React, and Node.js alongside 200+ DSA problems solved.",
  },
  {
    icon: Cpu,
    title: "Embedded & Hardware",
    description:
      "Real-time sensor fusion, PID control loops, and microcontroller firmware on ESP32, Arduino, and STM32.",
  },
];

export default function Home() {
  const recentNotes = getAllNotes().slice(0, 2);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Hero */}
        <section className="mb-12 border-b border-[var(--color-border)] pb-12">
          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <GraduationCap size={13} className="text-[var(--color-accent)]" />
              B.Tech Student &apos;{PERSONAL.graduation.slice(-2)} · GCET
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono">
              <MapPin size={13} className="text-[var(--color-faint)]" />
              {PERSONAL.location}
            </span>
          </div>

          <h1 className="text-display text-[var(--color-text)] max-w-2xl">
            Building intelligent software, AI systems, and open-source tools.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
            I&apos;m {PERSONAL.name}, a B.Tech student building at the intersection
            of AI/ML, full-stack web engineering, and embedded systems. Active
            open-source contributor with {OPEN_SOURCE.mergedPRs} merged PRs across{" "}
            {OPEN_SOURCE.repositories} repositories in Python, NumPy, Pandas, Web
            Dev, and AI.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-[var(--color-bg)] transition-opacity hover:opacity-90"
            >
              View projects <ArrowRight size={14} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-2)]"
            >
              About &amp; telemetry
            </Link>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              Contact <ArrowUpRight size={13} />
            </a>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="mb-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Link href="/projects" className="card-interactive group p-4">
              <p className="text-label text-[10px]">Projects</p>
              <p className="mt-2 text-2xl font-semibold text-[var(--color-text)] tabular group-hover:text-[var(--color-accent)] transition-colors">
                {String(PROJECTS.length).padStart(2, "0")}
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-faint)]">
                Career OS, AI &amp; hardware
              </p>
            </Link>

            <a
              href={PERSONAL.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-label text-[10px]">LeetCode</p>
                <ArrowUpRight size={11} className="text-[var(--color-faint)] group-hover:text-[var(--color-accent)]" />
              </div>
              <p className="mt-2 text-2xl font-semibold text-[var(--color-text)] tabular group-hover:text-[var(--color-accent)] transition-colors">
                {LEETCODE_DATA.totalSolved}+
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-faint)]">
                Problems solved
              </p>
            </a>

            <a
              href="https://www.linkedin.com/in/badri-vishal-pandey-0a7913324/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-label text-[10px]">Certifications</p>
                <ArrowUpRight size={11} className="text-[var(--color-faint)] group-hover:text-[var(--color-accent)]" />
              </div>
              <p className="mt-2 text-2xl font-semibold text-[var(--color-text)] tabular group-hover:text-[var(--color-accent)] transition-colors">
                10+
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-faint)]">
                Verified on LinkedIn
              </p>
            </a>

            <Link href="/about" className="card-interactive group p-4">
              <p className="text-label text-[10px]">Hackathons</p>
              <p className="mt-2 text-2xl font-semibold text-[var(--color-text)] tabular group-hover:text-[var(--color-accent)] transition-colors">
                {String(HACKATHONS.length).padStart(2, "0")}
              </p>
              <p className="mt-0.5 text-xs text-[var(--color-faint)]">
                Attended &amp; built
              </p>
            </Link>
          </div>
        </section>

        {/* Open Source Contributions */}
        <section className="mb-14">
          <div className="card p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <GitPullRequest size={15} className="text-[var(--color-accent)]" />
                <p className="text-label">Open source contributions</p>
              </div>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                github.com/{PERSONAL.githubUsername} <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-5 lg:items-center">
              <div className="grid grid-cols-3 gap-3 lg:col-span-2">
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.mergedPRs}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-faint)]">
                    Merged PRs
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.pendingPRs}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-faint)]">
                    Pending PRs
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.repositories}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-faint)]">
                    Repositories
                  </p>
                </div>
              </div>

              <div className="lg:col-span-3">
                <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                  {OPEN_SOURCE.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {OPEN_SOURCE.ecosystems.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-14">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-label">Featured projects</p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              All {PROJECTS.length} projects <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="card-interactive group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-label tabular text-[10px]">
                      {project.index}
                    </span>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-faint)] transition-colors hover:text-[var(--color-accent)]"
                      >
                        GitHub <ArrowUpRight size={12} />
                      </a>
                    ) : (
                      <ArrowUpRight
                        size={14}
                        className="text-[var(--color-faint)]"
                      />
                    )}
                  </div>
                  <Link href="/projects">
                    <h2 className="text-base font-medium text-[var(--color-text)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)] line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities & Recent Notes */}
        <section className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="text-label mb-4">Core engineering domains</p>
            <div className="flex flex-col gap-3">
              {CAPABILITIES.map(({ icon: Icon, title, description }) => (
                <div key={title} className="card flex items-start gap-4 p-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-surface-2)] text-[var(--color-accent)]">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-[var(--color-text)]">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-label">Recent notes</p>
              <Link
                href="/notes"
                className="font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                Read all →
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {recentNotes.map((note) => (
                <Link
                  key={note.id}
                  href={`/notes/${note.id}`}
                  className="card-interactive group flex flex-col gap-2 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-label text-[10px] tabular">
                      {new Date(note.date).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <ArrowUpRight
                      size={12}
                      className="text-[var(--color-faint)] group-hover:text-[var(--color-accent)] transition-colors"
                    />
                  </div>
                  <h3 className="text-sm font-medium text-[var(--color-text)] leading-snug group-hover:text-[var(--color-accent)] transition-colors">
                    {note.title}
                  </h3>
                  <p className="text-xs text-[var(--color-muted)] line-clamp-2 leading-relaxed">
                    {note.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
