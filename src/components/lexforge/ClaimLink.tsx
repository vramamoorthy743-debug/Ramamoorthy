import { ChevronRight } from "lucide-react";

import { claimFramework, getClaim, getProvision } from "@/lib/lexforge/services/analysis";
import { useLexForge } from "@/lib/lexforge/store";

import { DemoBadge, VerificationBadge } from "./badges";

/** A legal claim rendered as a button that opens its citation in the verification panel. */
export function ClaimLink({ claimId }: { claimId: string }) {
  const { openCitation } = useLexForge();
  const claim = getClaim(claimId);
  if (!claim) return null;
  const provision = getProvision(claim.provisionId);
  const framework = claimFramework(claim);
  return (
    <button
      type="button"
      onClick={() => openCitation(claim.id)}
      aria-label={`View citation ${claim.id}: ${framework?.shortName ?? ""} ${provision?.section ?? ""}`}
      className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-left transition-colors hover:border-gold hover:bg-gold-soft/40 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-mono text-[11px] text-muted-foreground">{claim.id}</span>
          <span className="text-sm font-semibold text-foreground">
            {framework?.shortName} · {provision?.section}
          </span>
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5">
          <VerificationBadge status={claim.verification.status} />
          {claim.demo ? <DemoBadge label="Demo" /> : null}
        </span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
