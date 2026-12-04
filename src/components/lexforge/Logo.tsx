import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8 shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-navy-2" />
      <path d="M20 14v30h24v6H14V14z" className="fill-gold" />
      <path d="M28 14h22v6H34v8h12v6H28z" className="fill-navy-foreground" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-[0.18em]">LEXFORGE</span>
    </span>
  );
}
