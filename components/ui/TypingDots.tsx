import { cn } from "./cn";

/** Burbuja con los tres puntos de "escribiendo..." */
export function TypingDots({ className, dotClass = "bg-azul" }: { className?: string; dotClass?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={cn("typing-dot block h-2 w-2 rounded-full", dotClass)} />
      ))}
    </span>
  );
}
