"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FolderOpen,
  Wrench,
  BookOpen,
  User,
  Compass,
  Terminal,
  ArrowUpRight,
} from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import ThemeToggle from "@/components/ui/ThemeToggle";

const ROUTES = [
  { path: "/",         label: "Overview", icon: LayoutGrid },
  { path: "/projects", label: "Projects", icon: FolderOpen },
  { path: "/arsenal",  label: "Arsenal",  icon: Wrench     },
  { path: "/notes",    label: "Notes",    icon: BookOpen   },
  { path: "/about",    label: "About",    icon: User       },
  { path: "/now",      label: "Now",      icon: Compass    },
  { path: "/terminal", label: "Terminal", icon: Terminal   },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-16 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-bg)] py-6 sm:w-60 sm:px-4">
      {/* Identity */}
      <Link
        href="/"
        className="mb-8 flex items-center gap-3 px-3 sm:px-2 group"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-accent)] font-mono text-sm font-semibold text-[var(--color-bg)]">
          B
        </span>
        <div className="hidden min-w-0 flex-col sm:flex">
          <span className="truncate text-sm font-medium text-[var(--color-text)] leading-tight group-hover:text-[var(--color-accent)] transition-colors duration-150">
            {PERSONAL.name}
          </span>
          <span className="text-[11px] text-[var(--color-faint)] leading-tight mt-0.5">
            B.Tech · AI &amp; Open Source
          </span>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        {ROUTES.map(({ path, label, icon: Icon }) => {
          const active = path === "/" ? pathname === "/" : pathname.startsWith(path);
          return (
            <Link
              key={path}
              href={path}
              title={label}
              className={`
                relative flex items-center justify-center sm:justify-start gap-3 rounded-md px-2.5 py-2 text-sm transition-colors duration-150
                ${active
                  ? "bg-[var(--color-surface-2)] text-[var(--color-text)] font-medium"
                  : "text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
                }
              `}
            >
              {active && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[var(--color-accent)]" />
              )}
              <Icon
                size={15}
                className={active ? "text-[var(--color-accent)] shrink-0" : "text-[var(--color-faint)] shrink-0"}
              />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Theme & External links */}
      <div className="mt-auto flex flex-col gap-3 px-2">
        <ThemeToggle />

        <div className="hidden sm:flex flex-col gap-1 border-t border-[var(--color-border)] pt-3">
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-1 text-xs text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight size={12} className="text-[var(--color-faint)]" />
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-1 text-xs text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={12} className="text-[var(--color-faint)]" />
          </a>
          <a
            href={`mailto:${PERSONAL.email}`}
            className="flex items-center justify-between py-1 text-xs text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <span>Email</span>
            <ArrowUpRight size={12} className="text-[var(--color-faint)]" />
          </a>
        </div>
      </div>
    </aside>
  );
}
