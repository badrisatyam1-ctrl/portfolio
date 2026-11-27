import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export default function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div className={cn(interactive ? "card-interactive" : "card", "p-5", className)}>
      {children}
    </div>
  );
}
