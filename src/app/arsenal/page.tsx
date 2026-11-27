"use client";

import { motion } from "framer-motion";
import { WORKBENCH_ARSENAL } from "@/lib/constants";
import PageTransition from "@/components/layout/PageTransition";
import Badge from "@/components/ui/Badge";
import { Cpu, Database, Wrench } from "lucide-react";

function categoryIcon(category: string) {
  if (category.includes("Microcontrollers")) return Cpu;
  if (category.includes("AI")) return Database;
  return Wrench;
}

function groupByCategory(items: typeof WORKBENCH_ARSENAL) {
  return items.reduce<Record<string, typeof WORKBENCH_ARSENAL>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

export default function ArsenalPage() {
  const grouped = groupByCategory(WORKBENCH_ARSENAL);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
        <header className="mb-10 border-b border-[var(--color-border)] pb-6">
          <p className="text-label mb-2">Arsenal</p>
          <h1 className="text-page-title text-[var(--color-text)]">
            Tools &amp; hardware stack
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--color-muted)]">
            Microcontrollers, sensors, ML frameworks, and bench tools I use across projects.
          </p>
        </header>

        <div className="flex flex-col gap-10">
          {Object.entries(grouped).map(([category, items]) => {
            const Icon = categoryIcon(category);
            return (
              <section key={category}>
                <div className="mb-4 flex items-center gap-2">
                  <Icon size={14} className="text-[var(--color-accent)]" />
                  <p className="text-label">{category}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.18, ease: "easeOut" }}
                      className="card flex flex-col justify-between p-5"
                    >
                      <div>
                        <h2 className="text-base font-medium text-[var(--color-text)] mb-2">
                          {item.name}
                        </h2>
                        <p className="text-xs leading-relaxed text-[var(--color-muted)] mb-4">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-3">
                        {item.skills.map((skill) => (
                          <Badge key={skill}>{skill}</Badge>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
}
