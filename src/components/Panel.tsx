import type { ReactNode } from "react";

export function Panel({ title, meta, children, className = "" }: { title: string; meta?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`border border-border bg-card ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
        <h2 className="text-sm font-semibold uppercase tracking-wide">{title}</h2>
        {meta ? <div className="font-mono text-xs text-muted-foreground">{meta}</div> : null}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Badge({ tone, children }: { tone: "pass" | "fail" | "neutral"; children: ReactNode }) {
  const cls =
    tone === "pass"
      ? "border-pass text-pass bg-pass-soft"
      : tone === "fail"
        ? "border-fail text-fail bg-fail-soft"
        : "border-border text-muted-foreground bg-muted";
  return <span className={`inline-block border px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase ${cls}`}>{children}</span>;
}
