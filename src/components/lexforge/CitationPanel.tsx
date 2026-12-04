import { ExternalLink, Quote } from "lucide-react";
import type { ReactNode } from "react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { claimFramework, getClaim, getProvision } from "@/lib/lexforge/services/analysis";
import { useLexForge } from "@/lib/lexforge/store";

import { DemoBadge, VerificationBadge } from "./badges";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm text-foreground">{children}</dd>
    </div>
  );
}

export function CitationPanel() {
  const { openClaimId, closeCitation } = useLexForge();
  const claim = openClaimId ? getClaim(openClaimId) : undefined;
  const provision = claim ? getProvision(claim.provisionId) : undefined;
  const framework = claim ? claimFramework(claim) : undefined;

  return (
    <Sheet open={claim !== undefined} onOpenChange={(open) => (open ? undefined : closeCitation())}>
      <SheetContent side="right" className="w-full overflow-y-auto p-0 sm:max-w-lg [&>button]:z-10 [&>button]:text-navy-foreground">
        {claim && provision && framework ? (
          <div>
            <SheetHeader className="space-y-3 bg-navy p-6 text-left text-navy-foreground">
              <p className="font-mono text-xs text-gold">Citation {claim.id}</p>
              <SheetTitle className="font-display text-xl text-navy-foreground">Citation verification</SheetTitle>
              <SheetDescription className="text-sm text-navy-muted">{claim.claim}</SheetDescription>
              <div className="flex flex-wrap gap-2">
                <VerificationBadge status={claim.verification.status} />
                {claim.demo ? <DemoBadge label="Demo claim" /> : null}
              </div>
            </SheetHeader>

            <dl className="space-y-5 p-6">
              <Field label="Act name">{framework.name}</Field>
              <Field label="Exact section number">
                <span className="font-semibold">{provision.section}</span>
                <span className="text-muted-foreground"> — {provision.heading}</span>
              </Field>
              <Field
                label={
                  claim.verification.status === "mismatch"
                    ? "Wording as claimed (does not match the source)"
                    : claim.textKind === "quote"
                      ? "Original statutory wording"
                      : "Summary (not statutory wording)"
                }
              >
                <span
                  className={
                    claim.textKind === "quote"
                      ? "mt-1 block rounded-lg border-l-4 border-gold bg-muted p-4 font-display text-[15px] leading-relaxed"
                      : "mt-1 block rounded-lg border border-dashed border-warning/40 bg-warning-soft/50 p-4 leading-relaxed"
                  }
                >
                  {claim.textKind === "quote" ? <Quote className="mb-2 size-4 text-gold" /> : null}
                  {claim.text}
                </span>
                {claim.textKind === "paraphrase" ? (
                  <span className="mt-2 block text-xs text-muted-foreground">
                    The statutory wording has not been retrieved for this provision, so none is shown.
                  </span>
                ) : null}
              </Field>
              <Field label="Official source URL">
                <a
                  href={provision.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-1.5 break-all font-medium text-navy-3 underline decoration-gold underline-offset-4 hover:text-navy"
                >
                  <ExternalLink className="mt-0.5 size-3.5 shrink-0" />
                  {provision.sourceUrl}
                </a>
                <span className="mt-1 block text-xs text-muted-foreground">{framework.sourceLabel}</span>
              </Field>
              <Field label="Document version">{provision.documentVersion}</Field>
              <Field label="Verification status">
                <span className="flex flex-wrap items-center gap-2">
                  <VerificationBadge status={claim.verification.status} />
                  {claim.verification.checkedOn ? (
                    <span className="text-xs text-muted-foreground">Checked {claim.verification.checkedOn}</span>
                  ) : (
                    <span className="text-xs text-muted-foreground">No successful check on record</span>
                  )}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{claim.verification.note}</span>
              </Field>
            </dl>

            <p className="border-t border-border px-6 py-4 text-xs leading-relaxed text-muted-foreground">
              A citation is marked Verified only when its source and quoted text have been checked against the
              official document. Anything else stays Unverified.
            </p>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
