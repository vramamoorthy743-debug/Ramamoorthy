import { ArrowDown, Database, Eye, Filter, Globe2, MonitorSmartphone, ShieldCheck, Split, User } from "lucide-react";
import type { ComponentType } from "react";

import { architectureNodes } from "@/lib/lexforge/data";
import type { ArchitectureNodeId } from "@/lib/lexforge/types";
import { cn } from "@/lib/utils";

const icons: Record<ArchitectureNodeId, ComponentType<{ className?: string }>> = {
  user: User,
  application: MonitorSmartphone,
  "data-classification": Filter,
  "jurisdiction-router": Split,
  "storage-in": Database,
  "storage-eu": Database,
  "storage-us": Database,
  "access-control": ShieldCheck,
  "compliance-monitoring": Eye,
};

interface Props {
  highlighted: ArchitectureNodeId[];
  affected: ArchitectureNodeId[];
  selected: ArchitectureNodeId | null;
  onSelect: (id: ArchitectureNodeId) => void;
}

function Connector() {
  return (
    <div className="flex flex-col items-center text-muted-foreground" aria-hidden="true">
      <span className="h-4 w-px bg-input" />
      <ArrowDown className="-mt-1 size-4" />
    </div>
  );
}

export function ArchitectureDiagram({ highlighted, affected, selected, onSelect }: Props) {
  const node = (id: ArchitectureNodeId, compact = false) => {
    const def = architectureNodes.find((n) => n.id === id);
    if (!def) return null;
    const Icon = icons[id];
    const isHighlighted = highlighted.includes(id);
    const isAffected = affected.includes(id);
    return (
      <button
        type="button"
        onClick={() => onSelect(id)}
        aria-pressed={selected === id}
        className={cn(
          "relative flex w-full items-center gap-2 rounded-xl border bg-card text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-gold focus-visible:outline-2 focus-visible:outline-ring",
          compact ? "flex-col px-1.5 py-3 text-center" : "max-w-xs px-4 py-3",
          isHighlighted ? "border-gold bg-gold-soft" : "border-border",
          selected === id && "ring-2 ring-navy-3",
        )}
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-navy text-gold">
          {id === "jurisdiction-router" ? <Globe2 className="size-4" /> : <Icon className="size-4" />}
        </span>
        <span className={cn("min-w-0 font-semibold uppercase tracking-wide text-foreground", compact ? "text-[10px] leading-tight" : "text-xs")}>
          {def.label}
        </span>
        {isAffected ? (
          <span className="absolute -right-1.5 -top-2 rounded-full bg-danger px-1.5 py-0.5 text-[9px] font-bold uppercase text-navy-foreground">
            Affected
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center">
      {node("user")}
      <Connector />
      {node("application")}
      <Connector />
      {node("data-classification")}
      <Connector />
      {node("jurisdiction-router")}
      <span className="h-4 w-px bg-input" aria-hidden="true" />
      <div className="relative grid w-full max-w-xl grid-cols-3 gap-2 pt-4 before:absolute before:left-[16.6%] before:right-[16.6%] before:top-0 before:h-px before:bg-input sm:gap-4">
        {(["storage-in", "storage-eu", "storage-us"] as const).map((id) => (
          <div key={id} className="relative flex justify-center before:absolute before:-top-4 before:h-4 before:w-px before:bg-input">
            {node(id, true)}
          </div>
        ))}
      </div>
      <Connector />
      {node("access-control")}
      <Connector />
      {node("compliance-monitoring")}
    </div>
  );
}
