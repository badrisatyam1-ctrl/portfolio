"use client";

import { CURRENT_FOCUS } from "@/lib/constants";
import PageTransition from "@/components/layout/PageTransition";
import { motion } from "framer-motion";
import { Brain, Bot, Zap, Wrench, Radio, Cpu, Code2 } from "lucide-react";

function topicIcon(topic: string) {
  const t = topic.toLowerCase();
  if (t.includes("deep")) return Brain;
  if (t.includes("ai")) return Bot;
  if (t.includes("embedded")) return Zap;
  if (t.includes("arduino")) return Wrench;
  if (t.includes("sensor")) return Radio;
  if (t.includes("microprocessor")) return Cpu;
  return Code2;
}

export default function NowPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
        <header className="mb-10 border-b border-[var(--color-border)] pb-6">
          <p className="text-label mb-2">Now</p>
          <h1 className="text-page-title text-[var(--color-text)]">
            Current focus
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            What I&apos;m actively studying and building right now.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-2">
          {CURRENT_FOCUS.map((item, idx) => {
            const Icon = topicIcon(item.topic);
            return (
              <motion.div
                key={item.topic}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.18, ease: "easeOut" }}
                className="card flex items-start gap-4 p-5"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--color-surface-2)] text-[var(--color-accent)]">
                  <Icon size={15} />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{item.topic}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-label text-[10px]">Last updated: June 2025</p>
      </div>
    </PageTransition>
  );
}
