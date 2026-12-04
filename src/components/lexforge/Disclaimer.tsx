import { Scale } from "lucide-react";

import { cn } from "@/lib/utils";

export const DISCLAIMER =
  "LexForge provides compliance-engineering drafts and informational analysis, not formal legal counsel. All legal interpretations and proposed architectures require appropriate review by qualified legal professionals.";

export function Disclaimer({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "flex gap-3 rounded-xl border p-4 text-xs leading-relaxed",
        onDark ? "border-navy-foreground/15 text-navy-muted" : "border-border bg-card text-muted-foreground",
        className,
      )}
    >
      <Scale className="mt-0.5 size-4 shrink-0 text-gold" />
      <span>{DISCLAIMER}</span>
    </p>
  );
}
