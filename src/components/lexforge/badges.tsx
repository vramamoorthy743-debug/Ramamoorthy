import { AlertTriangle, CheckCircle2, CircleDashed, Clock, FlaskConical, Loader2, ShieldAlert, XCircle } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { AgentStatus, ConflictStatus, Severity, VerificationStatus } from "@/lib/lexforge/types";

const base =
  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap";

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return <span className={cn(base, className)}>{children}</span>;
}

const tone = {
  green: "border-success/25 bg-success-soft text-success",
  yellow: "border-warning/30 bg-warning-soft text-warning",
  red: "border-danger/25 bg-danger-soft text-danger",
  navy: "border-navy-3/20 bg-secondary text-navy-3",
  gold: "border-gold/50 bg-gold-soft text-navy",
};

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === "verified")
    return (
      <Pill className={tone.green}>
        <CheckCircle2 className="size-3.5" /> Verified
      </Pill>
    );
  if (status === "mismatch")
    return (
      <Pill className={tone.red}>
        <XCircle className="size-3.5" /> Source mismatch
      </Pill>
    );
  return (
    <Pill className={tone.yellow}>
      <AlertTriangle className="size-3.5" /> Unverified
    </Pill>
  );
}

export const severityLabel: Record<Severity, string> = { high: "High", medium: "Medium", low: "Low" };

export function SeverityBadge({ severity }: { severity: Severity }) {
  const cls = severity === "high" ? tone.red : severity === "medium" ? tone.yellow : tone.navy;
  return <Pill className={cls}>{severityLabel[severity]} severity</Pill>;
}

export const conflictStatusLabel: Record<ConflictStatus, string> = {
  potential: "Potential",
  verified: "Verified",
  unresolved: "Unresolved",
};

export function ConflictStatusBadge({ status }: { status: ConflictStatus }) {
  const cls = status === "verified" ? tone.red : status === "unresolved" ? tone.yellow : tone.navy;
  const Icon = status === "verified" ? ShieldAlert : status === "unresolved" ? CircleDashed : AlertTriangle;
  return (
    <Pill className={cls}>
      <Icon className="size-3.5" /> {conflictStatusLabel[status]}
    </Pill>
  );
}

export function DemoBadge({ label = "Demo data" }: { label?: string }) {
  return (
    <Pill className={tone.gold}>
      <FlaskConical className="size-3.5" /> {label}
    </Pill>
  );
}

export function AgentStatusBadge({ status }: { status: AgentStatus }) {
  if (status === "completed")
    return (
      <Pill className={tone.green}>
        <CheckCircle2 className="size-3.5" /> Completed
      </Pill>
    );
  if (status === "processing")
    return (
      <Pill className={tone.gold}>
        <Loader2 className="size-3.5 animate-spin" /> Processing
      </Pill>
    );
  if (status === "failed")
    return (
      <Pill className={tone.red}>
        <XCircle className="size-3.5" /> Failed
      </Pill>
    );
  return (
    <Pill className={tone.navy}>
      <Clock className="size-3.5" /> Pending
    </Pill>
  );
}
