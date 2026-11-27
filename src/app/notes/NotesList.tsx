"use client";

import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import type { NoteMetadata } from "@/lib/markdown";

export default function NotesList({ notes }: { notes: NoteMetadata[] }) {
  if (notes.length === 0) {
    return (
      <p className="text-sm text-[var(--color-muted)]">No notes yet.</p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {notes.map((note, idx) => (
        <motion.div
          key={note.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.06, duration: 0.2, ease: "easeOut" }}
        >
          <Link
            href={`/notes/${note.id}`}
            className="card-interactive group flex flex-col gap-3 p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-150 leading-snug">
                {note.title}
              </p>
              <span className="text-label shrink-0 tabular text-[10px]">
                {new Date(note.date).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <p className="text-[13px] text-[var(--color-muted)] line-clamp-2 leading-relaxed">
              {note.excerpt}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {note.tags.map(tag => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
