import { cn } from "./cn";

/** Logo de texto de Sifer, igual que en la web anterior. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-[22px] font-extrabold tracking-[-0.02em] text-white", className)}>
      Si<span className="text-azul-claro">fer</span>
    </span>
  );
}
