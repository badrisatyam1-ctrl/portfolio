import { getNoteById, getAllNotes } from "@/lib/markdown";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Badge from "@/components/ui/Badge";
import PageTransition from "@/components/layout/PageTransition";

export async function generateStaticParams() {
  const notes = getAllNotes();
  return notes.map((note) => ({
    slug: note.id,
  }));
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const note = getNoteById(resolvedParams.slug);

  if (!note) {
    notFound();
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl px-6 py-14">
        <Link
          href="/notes"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs text-[var(--color-muted)] transition-colors duration-150 hover:text-[var(--color-text)]"
        >
          <ArrowLeft size={13} />
          Back to notes
        </Link>

        <header className="mb-10 border-b border-[var(--color-border)] pb-6">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)] leading-tight sm:text-3xl">
            {note.title}
          </h1>
          <p className="mt-3 text-label tabular">
            {new Date(note.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </header>

        <article className="prose dark:prose-invert prose-p:text-[var(--color-muted)] prose-headings:text-[var(--color-text)] prose-headings:font-medium prose-a:text-[var(--color-accent)] prose-a:no-underline hover:prose-a:underline prose-code:text-[var(--color-accent)] prose-pre:bg-[var(--color-surface)] prose-pre:border prose-pre:border-[var(--color-border)] max-w-none pb-16">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {note.content}
          </ReactMarkdown>
        </article>
      </div>
    </PageTransition>
  );
}
