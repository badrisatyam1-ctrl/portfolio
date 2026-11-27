"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/constants";
import PageTransition from "@/components/layout/PageTransition";
import Badge from "@/components/ui/Badge";
import { ExternalLink } from "lucide-react";

export default function ProjectsPage() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0]?.id ?? "");
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
        <header className="mb-10 border-b border-[var(--color-border)] pb-6">
          <p className="text-label mb-2">Projects</p>
          <h1 className="text-page-title text-[var(--color-text)]">
            Selected engineering work
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)]">
            Deep learning pipelines, microcontroller hardware, and full-stack builds.
          </p>
        </header>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          {/* Project selector */}
          <nav className="flex flex-row gap-2 overflow-x-auto pb-2 lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-x-visible lg:pb-0">
            {PROJECTS.map((p) => {
              const isActive = activeId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveId(p.id)}
                  className={`
                    flex shrink-0 items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors duration-150
                    ${isActive
                      ? "border-[var(--color-border-hover)] bg-[var(--color-surface-2)] text-[var(--color-text)]"
                      : "border-transparent bg-transparent text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                    }
                  `}
                >
                  <span
                    className={`mt-0.5 font-mono text-[11px] tabular ${
                      isActive ? "text-[var(--color-accent)]" : "text-[var(--color-faint)]"
                    }`}
                  >
                    {p.index}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-snug line-clamp-2">
                      {p.title}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--color-faint)] line-clamp-1">
                      {p.technologies.slice(0, 3).join(" · ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Project detail */}
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  <div className="card mb-6 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-label">Case study {activeProject.index}</span>
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-medium text-[var(--color-bg)] transition-opacity hover:opacity-90"
                        >
                          View source <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    <h2 className="mt-4 text-xl font-semibold text-[var(--color-text)] sm:text-2xl">
                      {activeProject.title}
                    </h2>
                    <p className="mt-1 text-sm text-[var(--color-accent)]">
                      {activeProject.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
                      {activeProject.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
                      {activeProject.technologies.map((tech: string) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Architecture & Breakdown */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeProject.sections?.map(
                      (section: { title: string; content: string }, idx: number) => (
                        <div key={section.title} className="card p-5">
                          <p className="text-label mb-2 text-[10px]">
                            {String(idx + 1).padStart(2, "0")} · {section.title}
                          </p>
                          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
                            {section.content}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
