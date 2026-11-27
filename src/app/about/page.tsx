"use client";

import { useEffect, useState } from "react";
import {
  SKILLS,
  SKILL_CATEGORIES,
  GITHUB_DATA,
  LEETCODE_DATA,
  CERTIFICATIONS,
  HACKATHONS,
  OPEN_SOURCE,
  PERSONAL,
} from "@/lib/constants";
import type { Certification, Hackathon, GitHubRepo } from "@/types";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Badge from "@/components/ui/Badge";
import {
  ExternalLink,
  Star,
  Code2,
  Award,
  Trophy,
  GitPullRequest,
  ArrowUpRight,
} from "lucide-react";

export default function AboutPage() {
  const [liveLeetCode, setLiveLeetCode] = useState(LEETCODE_DATA);
  const [liveGitHub, setLiveGitHub] = useState(GITHUB_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchLiveData() {
      try {
        const [lcRes, ghRes] = await Promise.all([
          fetch("/api/leetcode").catch(() => null),
          fetch("/api/github").catch(() => null),
        ]);
        if (lcRes?.ok) {
          const d = await lcRes.json();
          if (d.status === "success") {
            setLiveLeetCode((prev) => ({
              ...prev,
              ...d,
              totalSolved: Math.max(d.totalSolved || 0, LEETCODE_DATA.totalSolved),
            }));
          }
        }
        if (ghRes?.ok) {
          const d = await ghRes.json();
          if (d.repos) {
            setLiveGitHub((prev) => ({
              ...prev,
              ...d,
              totalRepos: Math.max(d.totalRepos || 0, GITHUB_DATA.totalRepos),
            }));
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchLiveData();
  }, []);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Header */}
        <header className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-label mb-2">About</p>
            <h1 className="text-page-title text-[var(--color-text)]">
              {PERSONAL.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">
              B.Tech student at {PERSONAL.college}. I build full-stack web
              products, AI/ML pipelines, and embedded hardware systems — and
              actively contribute to open source across {OPEN_SOURCE.repositories}{" "}
              repositories.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                isLoading ? "bg-amber-500" : "bg-emerald-500"
              }`}
            />
            <span className="text-label text-[10px]">
              {isLoading ? "Syncing telemetry" : "Live telemetry"}
            </span>
          </div>
        </header>

        {/* Stats row */}
        <section className="mb-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <a
              href={PERSONAL.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-label text-[10px]">LeetCode solved</p>
                <Code2 size={13} className="text-[var(--color-accent)]" />
              </div>
              <p className="text-2xl font-semibold text-[var(--color-text)] tabular">
                <AnimatedCounter target={liveLeetCode.totalSolved} suffix="+" />
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--color-faint)]">
                Streak: {liveLeetCode.streak}d
              </p>
            </a>

            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-label text-[10px]">Open source</p>
                <GitPullRequest size={13} className="text-[var(--color-accent)]" />
              </div>
              <p className="text-2xl font-semibold text-[var(--color-text)] tabular">
                {OPEN_SOURCE.mergedPRs}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--color-faint)]">
                Merged PRs · {OPEN_SOURCE.repositories} repos
              </p>
            </a>

            <a
              href="https://www.linkedin.com/in/badri-vishal-pandey-0a7913324/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-label text-[10px]">Certifications</p>
                <Award size={13} className="text-[var(--color-accent)]" />
              </div>
              <p className="text-2xl font-semibold text-[var(--color-text)] tabular">
                10+
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--color-faint)]">
                View on LinkedIn
              </p>
            </a>

            <div className="card p-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-label text-[10px]">Hackathons</p>
                <Trophy size={13} className="text-[var(--color-accent)]" />
              </div>
              <p className="text-2xl font-semibold text-[var(--color-text)] tabular">
                <AnimatedCounter target={HACKATHONS.length} />
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--color-faint)]">
                Attended &amp; built
              </p>
            </div>
          </div>
        </section>

        {/* Open Source Contributions */}
        <section className="mb-12">
          <p className="text-label mb-4">Open source contributions</p>
          <div className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-4">
              <div className="flex flex-wrap gap-6">
                <div>
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.mergedPRs}
                  </p>
                  <p className="text-xs text-[var(--color-faint)]">Merged PRs</p>
                </div>
                <div>
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.pendingPRs}
                  </p>
                  <p className="text-xs text-[var(--color-faint)]">Pending PRs</p>
                </div>
                <div>
                  <p className="text-xl font-semibold text-[var(--color-text)] tabular">
                    {OPEN_SOURCE.repositories}
                  </p>
                  <p className="text-xs text-[var(--color-faint)]">Repositories</p>
                </div>
              </div>
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1.5 font-mono text-xs text-[var(--color-text)] hover:border-[var(--color-border-hover)]"
              >
                GitHub profile <ArrowUpRight size={12} />
              </a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
              {OPEN_SOURCE.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {OPEN_SOURCE.ecosystems.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <p className="text-label mb-4">Technical skills</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILL_CATEGORIES.map((category) => {
              const items = SKILLS.filter((s) => s.category === category);
              return (
                <div key={category} className="card p-5">
                  <p className="mb-3 text-xs font-medium text-[var(--color-text)]">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((skill) => (
                      <Badge key={skill.name}>{skill.name}</Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* GitHub repos */}
        <section className="mb-12">
          <p className="text-label mb-4">Featured repositories</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {liveGitHub.repos.map((repo: GitHubRepo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-interactive group flex flex-col justify-between gap-3 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-150">
                      {repo.name}
                    </p>
                    <ExternalLink
                      size={12}
                      className="shrink-0 text-[var(--color-faint)] group-hover:text-[var(--color-muted)]"
                    />
                  </div>
                  {repo.description && (
                    <p className="mt-1.5 text-xs text-[var(--color-muted)] line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 pt-1 font-mono text-[11px] text-[var(--color-faint)]">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.stars > 0 && (
                    <span className="flex items-center gap-1">
                      <Star size={11} /> {repo.stars}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Certifications & Hackathons */}
        <section className="grid gap-8 lg:grid-cols-2">
          {CERTIFICATIONS.length > 0 && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <p className="text-label">Certifications (10+)</p>
                <a
                  href="https://www.linkedin.com/in/badri-vishal-pandey-0a7913324/details/certifications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
                >
                  All on LinkedIn <ArrowUpRight size={12} />
                </a>
              </div>
              <div className="flex flex-col gap-2.5">
                {CERTIFICATIONS.map((cert: Certification) => (
                  <div key={cert.id} className="card flex items-center justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[var(--color-text)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                        {cert.issuer}
                      </p>
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-[var(--color-faint)] hover:text-[var(--color-text)]"
                      >
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {HACKATHONS.length > 0 && (
            <div>
              <p className="text-label mb-4">Hackathons ({HACKATHONS.length})</p>
              <div className="flex flex-col gap-2.5">
                {HACKATHONS.map((h: Hackathon) => (
                  <div key={h.id} className="card flex items-center justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[var(--color-text)]">
                        {h.name}
                      </p>
                      {h.team && (
                        <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                          Team: {h.team}
                        </p>
                      )}
                    </div>
                    <Badge variant="accent" className="shrink-0">
                      {h.achievement}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}
