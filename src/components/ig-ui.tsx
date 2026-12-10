import { useState, type ReactNode } from "react";

export function Panel({ title, meta, children, className = "" }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 border border-border bg-card ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary px-4 py-2">
        <h2 className="text-sm sm:text-[15px] font-semibold">{title}</h2>
        {meta ? <div className="font-mono text-[11.5px] sm:text-[13px] text-muted-foreground tabular">{meta}</div> : null}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export type Tone = "pass" | "fail" | "neutral" | "ink";

export function Chip({ tone, children, className = "" }: { tone: Tone; children: ReactNode; className?: string }) {
  const cls =
    tone === "pass"
      ? "border-pass-line bg-pass-soft text-pass"
      : tone === "fail"
        ? "border-fail-line bg-fail-soft text-fail"
        : tone === "ink"
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-secondary text-ink-2";
  return <span className={`inline-flex items-center whitespace-nowrap border px-1.5 py-0.5 font-mono text-[11.5px] sm:px-2.5 sm:py-1 sm:text-[13px] font-medium tabular ${cls} ${className}`}>{children}</span>;
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap border border-border bg-card">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`select-none px-3 py-1.5 sm:px-3.5 sm:py-2 font-mono text-xs sm:text-sm ${value === o.value ? "bg-foreground text-background" : "text-ink-2 hover:bg-secondary"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        });
      }}
      className="shrink-0 select-none border border-border bg-card px-2 py-1 font-mono text-[11.5px] sm:text-[13px] text-ink-2 hover:border-foreground hover:text-foreground"
    >
      {done ? "Copied" : label}
    </button>
  );
}

export const ARM_META = {
  base: { label: "Base", bar: "bg-bar-base" },
  prompted: { label: "Prompted", bar: "bg-bar-prompted" },
  ck12: { label: "ck12 SFT", bar: "bg-bar-ck12" },
  e2: { label: "e2_ep1 SMPO", bar: "bg-bar-e2" },
  deepseek: { label: "DeepSeek V4 Pro", bar: "bg-frontier" },
} as const;

export type BarRow = { label: string; sub?: string; value: number; bar: string; seeds?: number[] };

export function BarChart({ rows, max = 100 }: { rows: BarRow[]; max?: number }) {
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 sm:grid-cols-[180px_minmax(0,1fr)_64px]">
          <div className="min-w-0">
            <div className="truncate text-sm sm:text-[15px] font-medium">{r.label}</div>
            {r.sub ? <div className="truncate font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">{r.sub}</div> : null}
          </div>
          <div className="order-3 col-span-2 flex items-center sm:order-none sm:col-span-1">
            <div className="h-3.5 w-full bg-secondary">
              <div className={`h-full ${r.bar}`} style={{ width: `${Math.min(100, (r.value / max) * 100)}%` }} />
            </div>
          </div>
          <div className="text-right font-mono text-sm sm:text-[15px] font-semibold tabular">{r.value.toFixed(2)}%</div>
          {r.seeds && r.seeds.length > 1 ? (
            <div className="order-4 col-span-2 flex flex-wrap gap-1 sm:col-start-2 sm:col-span-2">
              {r.seeds.map((s, i) => (
                <span key={i} className="border border-border bg-card px-1 font-mono text-[11.5px] sm:text-[13px] text-ink-2 tabular">
                  s{i} {s.toFixed(2)}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function CiRow({ label, pp, ci, p, lo = -10, hi = 30 }: { label: string; pp: number; ci: number[]; p?: number; lo?: number; hi?: number }) {
  const a = ci[0] ?? pp;
  const b = ci[1] ?? pp;
  const pos = (x: number) => `${((Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo)) * 100}%`;
  const sig = a > 0;
  const tone: Tone = sig ? "pass" : b < 0 ? "fail" : "neutral";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:grid-cols-[220px_minmax(0,1fr)_auto]">
      <div className="min-w-0 truncate font-mono text-xs sm:text-sm">{label}</div>
      <div className="order-3 col-span-2 sm:order-none sm:col-span-1">
        <div className="relative h-5">
          <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
          <div className="absolute top-0 h-full w-px bg-muted-foreground" style={{ left: pos(0) }} />
          <div className={`absolute top-1/2 h-0.5 -translate-y-1/2 ${sig ? "bg-pass" : "bg-ink-2"}`} style={{ left: pos(a), width: `calc(${pos(b)} - ${pos(a)})` }} />
          <div className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border ${sig ? "border-pass bg-pass" : "border-foreground bg-card"}`} style={{ left: pos(pp) }} />
        </div>
      </div>
      <Chip tone={tone}>
        {pp > 0 ? "+" : ""}
        {pp.toFixed(2)} pp [{a >= 0 ? "+" : ""}
        {a.toFixed(2)}, {b >= 0 ? "+" : ""}
        {b.toFixed(2)}]{p !== undefined ? ` p=${p}` : ""}
      </Chip>
    </div>
  );
}

export function StageStepper({ stages, passed }: { stages: string[]; passed: boolean }) {
  return (
    <ol className="flex flex-wrap items-center gap-1 font-mono text-[11.5px] sm:text-[13px]">
      {stages.map((s, i) => {
        const last = i === stages.length - 1;
        const tone: Tone = last ? (passed && s === "graded" ? "pass" : "fail") : "neutral";
        return (
          <li key={i} className="flex items-center gap-1">
            <Chip tone={tone}>
              T{i + 1}: {s}
            </Chip>
            {!last ? <span className="text-muted-foreground">→</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function CodeViewer({ code, maxH = "max-h-[560px]" }: { code: string; maxH?: string }) {
  const lines = code.split("\n");
  return (
    <div className={`overflow-auto border border-border bg-secondary ${maxH}`}>
      <pre className="font-mono text-[12.5px] sm:text-sm sm:leading-6 leading-[1.55]">
        {lines.map((l, i) => (
          <div key={i} className="grid grid-cols-[3.25rem_minmax(0,1fr)]">
            <span className="select-none border-r border-border pr-2 text-right text-muted-foreground tabular">{i + 1}</span>
            <span className="whitespace-pre pl-3 pr-3">{l || " "}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}

export function MutantDiffBlock({ diff }: { diff: { file: string; function: string; mutant_id: string; before: string; after: string; context_above: string; context_below: string } }) {
  const ctx = (s: string) => (s ? s.split("\n") : []);
  return (
    <div className="border border-border">
      <div className="flex flex-wrap justify-between gap-2 border-b border-border bg-secondary px-3 py-1.5 font-mono text-[11.5px] sm:text-[13px] text-ink-2">
        <span className="min-w-0 truncate">{diff.file}</span>
        <span>{diff.mutant_id}</span>
      </div>
      <pre className="overflow-x-auto bg-card py-2 font-mono text-[12.5px] sm:text-sm sm:leading-6 leading-[1.6]">
        <div className="px-3 text-muted-foreground">@@ {diff.function} @@</div>
        {ctx(diff.context_above).map((l, i) => <div key={`a${i}`} className="whitespace-pre px-3 text-ink-2">{"  "}{l}</div>)}
        {diff.before.split("\n").map((l, i) => <div key={`b${i}`} className="whitespace-pre bg-fail-soft px-3 text-fail">- {l}</div>)}
        {diff.after.split("\n").map((l, i) => <div key={`c${i}`} className="whitespace-pre bg-pass-soft px-3 text-pass">+ {l}</div>)}
        {ctx(diff.context_below).map((l, i) => <div key={`d${i}`} className="whitespace-pre px-3 text-ink-2">{"  "}{l}</div>)}
      </pre>
    </div>
  );
}

export function SeedMatrix({ perSeed, graded }: { perSeed: Record<string, number[]>; graded: number }) {
  const arms = ["base", "prompted", "ck12", "e2"] as const;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse font-mono text-[11.5px] sm:text-[13px] tabular sm:min-w-[340px]">
        <thead>
          <tr className="text-muted-foreground">
            <th className="border-b border-border py-2.5 pr-3 text-left font-normal">arm</th>
            {[0, 1, 2].map((s) => <th key={s} className="border-b border-border px-1.5 py-1 text-left font-normal sm:px-1 sm:py-1.5">s{s}</th>)}
          </tr>
        </thead>
        <tbody>
          {arms.map((a) => (
            <tr key={a}>
              <td className={`border-b border-border py-1 pr-1.5 sm:py-1.5 sm:pr-2 ${a === "e2" ? "font-semibold" : ""}`}>{ARM_META[a].label}</td>
              {[0, 1, 2].map((s) => {
                const k = perSeed[a]?.[s] ?? 0;
                return (
                  <td key={s} className="border-b border-border px-1.5 py-1 sm:px-1 sm:py-1.5">
                    <Chip tone={k > 0 ? "pass" : "fail"}>
                      <span className="hidden sm:inline">{k > 0 ? "[KILL]" : "[FAIL]"}&nbsp;</span>
                      {k}/{graded}
                    </Chip>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
