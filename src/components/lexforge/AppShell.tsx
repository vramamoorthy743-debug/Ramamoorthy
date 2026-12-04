import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Bot, FileSearch, GitCompareArrows, History, LayoutDashboard, Menu, Network } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLexForge } from "@/lib/lexforge/store";

import { DemoBadge } from "./badges";
import { Disclaimer } from "./Disclaimer";
import { Logo } from "./Logo";

export const journey = [
  { to: "/analysis", label: "Analysis", icon: LayoutDashboard },
  { to: "/agents", label: "Agent Activity", icon: Bot },
  { to: "/conflicts", label: "Conflict Report", icon: GitCompareArrows },
  { to: "/citations", label: "Citation Verification", icon: FileSearch },
  { to: "/architecture", label: "Compliance Architecture", icon: Network },
  { to: "/amendments", label: "Amendment Tracker", icon: History },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {journey.map((item, i) => (
        <Link
          key={item.to}
          to={item.to}
          {...(onNavigate ? { onClick: onNavigate } : {})}
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-muted transition-colors hover:bg-navy-2 hover:text-navy-foreground"
          activeProps={{ className: "bg-navy-2 text-navy-foreground shadow-[inset_3px_0_0_var(--gold)]" }}
        >
          <item.icon className="size-4 shrink-0 text-gold" />
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
          <span className="font-mono text-[10px] text-navy-muted/70">0{i + 1}</span>
        </Link>
      ))}
    </nav>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { product } = useLexForge();
  return (
    <div className="flex h-full flex-col gap-6 bg-navy p-5 text-navy-foreground">
      <Link to="/" {...(onNavigate ? { onClick: onNavigate } : {})} aria-label="LexForge home">
        <Logo />
      </Link>
      <div className="rounded-xl border border-navy-foreground/10 bg-navy-2 p-3.5">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">Current workspace</p>
        <p className="mt-1 truncate text-sm font-semibold">{product.companyName || "Untitled company"}</p>
        <p className="truncate text-xs text-navy-muted">{product.productName || "No product entered"}</p>
      </div>
      <NavList {...(onNavigate ? { onNavigate } : {})} />
      <p className="mt-auto text-[11px] leading-relaxed text-navy-muted">
        Prototype running on a bundled demo scenario. Not legal advice.
      </p>
    </div>
  );
}

interface AppShellProps {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ eyebrow, title, description, actions, children }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const index = journey.findIndex((j) => pathname === j.to || pathname.startsWith(`${j.to}/`));
  const prev = index > 0 ? journey[index - 1] : undefined;
  const next = index >= 0 ? journey[index + 1] : undefined;

  return (
    <div className="min-h-screen bg-background lg:pl-72">
      <aside className="fixed inset-y-0 left-0 hidden w-72 lg:block">
        <SidebarBody />
      </aside>

      <header className="sticky top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 bg-navy px-4 py-3 text-navy-foreground lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open navigation"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-navy-foreground/15 hover:bg-navy-2"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72 border-0 p-0 [&>button]:text-navy-foreground">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SheetDescription className="sr-only">LexForge screens</SheetDescription>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <Link to="/" className="min-w-0" aria-label="LexForge home">
          <Logo />
        </Link>
        <DemoBadge label="Demo" />
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-warning">{eyebrow}</p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
        </div>

        {children}

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              to={prev.to}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm shadow-card transition-colors hover:border-gold"
            >
              <ArrowLeft className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">Previous</span>
                <span className="block truncate font-semibold">{prev.label}</span>
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              to={next.to}
              className="flex items-center justify-end gap-3 rounded-xl bg-navy p-4 text-right text-sm text-navy-foreground shadow-card transition-colors hover:bg-navy-2"
            >
              <span className="min-w-0">
                <span className="block text-xs text-navy-muted">Next step</span>
                <span className="block truncate font-semibold">{next.label}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-gold" />
            </Link>
          ) : null}
        </div>

        <Disclaimer className="mt-6" />
      </main>
    </div>
  );
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <section className={`rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6 ${className}`}>{children}</section>;
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-3xl font-semibold text-foreground">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
