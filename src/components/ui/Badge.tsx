import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded px-2 py-0.5 font-mono text-[11px] font-normal",
        variant === "accent"
          ? "bg-[var(--color-accent-dim)] text-[var(--color-accent)]"
          : "bg-[var(--color-surface-2)] text-[var(--color-muted)] border border-[var(--color-border)]",
        className
      )}
    >
      {children}
    </span>
  );
}
