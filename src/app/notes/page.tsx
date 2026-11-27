import PageTransition from "@/components/layout/PageTransition";
import NotesList from "./NotesList";
import { getAllNotes } from "@/lib/markdown";

export const revalidate = 3600;

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
        <header className="mb-10 border-b border-[var(--color-border)] pb-6">
          <p className="text-label mb-2">Notes</p>
          <h1 className="text-page-title text-[var(--color-text)]">
            Engineering writing
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {notes.length} note{notes.length !== 1 ? "s" : ""} on AI, embedded systems, and algorithms.
          </p>
        </header>

        <NotesList notes={notes} />
      </div>
    </PageTransition>
  );
}
