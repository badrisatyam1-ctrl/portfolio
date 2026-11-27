"use client";

import { useRef, useEffect } from "react";
import { useTerminal } from "@/hooks/useTerminal";
import { cn } from "@/lib/utils";
import PageTransition from "@/components/layout/PageTransition";

export default function TerminalPage() {
  const { lines, input, setInput, handleCommand, navigateHistory } = useTerminal();
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      navigateHistory("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      navigateHistory("down");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const commands = [
        "help", "about", "projects", "skills", "github",
        "leetcode", "resume", "certifications", "hackathons",
        "vision", "contact", "clear",
      ];
      const match = commands.find(c => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <PageTransition>
      <div className="flex h-full flex-col px-6 py-14">

        <header className="mb-6 pb-5 border-b border-[var(--color-border)]">
          <p className="text-label mb-1">Terminal</p>
          <h1 className="text-[1.6rem] font-semibold text-[var(--color-text)]">
            Interactive CLI
          </h1>
        </header>

        {/* Terminal window */}
        <div
          className="relative flex min-h-0 flex-1 cursor-text flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-1.5 border-b border-[var(--color-border)] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-hover)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-hover)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-hover)]" />
            <span className="ml-3 font-mono text-[11px] text-[var(--color-faint)]">
              badri@portfolio ~
            </span>
          </div>

          {/* Body */}
          <div className="custom-scrollbar flex-1 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed">
            {lines.map(line => (
              <div
                key={line.id}
                className={cn(
                  "whitespace-pre-wrap",
                  line.type === "input"  && "text-[var(--color-accent)]",
                  line.type === "system" && "text-[var(--color-muted)]",
                  line.type === "output" && "text-[var(--color-text)]"
                )}
              >
                {line.content || "\u00A0"}
              </div>
            ))}

            <div className="flex items-center">
              <span className="mr-2 shrink-0 text-[var(--color-accent)]">
                badri@portfolio ~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="min-w-0 flex-1 bg-transparent text-[var(--color-text)] caret-[var(--color-accent)] outline-none"
                autoFocus
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal input"
              />
              <span className="terminal-cursor" />
            </div>
            <div ref={bottomRef} />
          </div>
        </div>

        <p className="mt-3 text-center font-mono text-[11px] text-[var(--color-faint)]">
          Type &quot;help&quot; · ↑↓ history · Tab to autocomplete
        </p>
      </div>
    </PageTransition>
  );
}
