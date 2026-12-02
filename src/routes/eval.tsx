import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "../components/Panel";
import { evalRows, retention } from "../lib/showcase-data";

export const Route = createFileRoute("/eval")({
  head: () => ({
    meta: [
      { title: "Eval & Retention — InvariantGym" },
      { name: "description", content: "Pass rate, first-try compile, recovery, kill-if-pass and reward across base and reference models, plus capability retention." },
      { property: "og:title", content: "Eval & Retention — InvariantGym" },
      { property: "og:description", content: "Benchmark table, reward chart and general-capability retention." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EvalPage,
});

const pct = (v: number | null) => (v === null ? "—" : `${v.toFixed(1)}%`);
const num = (v: number | null, d = 2) => (v === null ? "—" : v.toFixed(d));

const metrics = [
  { key: "pass", label: "Pass" },
  { key: "firstCompile", label: "1st-Compile" },
  { key: "recovery", label: "Recovery" },
  { key: "killIfPass", label: "Kill-if-Pass" },
] as const;

function EvalPage() {
  const maxReward = Math.max(...evalRows.map((r) => r.reward ?? 0));
  return (
    <div className="space-y-6">
      <Panel title="Held-out evaluation" meta="procedural held-out families + real_bugs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-foreground text-left font-mono text-xs">
                <th className="py-2 pr-3 font-medium">model</th>
                <th className="py-2 pr-3 text-right font-medium">N</th>
                <th className="py-2 pr-3 text-right font-medium">Pass</th>
                <th className="py-2 pr-3 text-right font-medium">1st-Compile</th>
                <th className="py-2 pr-3 text-right font-medium">Mean Turns</th>
                <th className="py-2 pr-3 text-right font-medium">Recovery</th>
                <th className="py-2 pr-3 text-right font-medium">Kill-if-Pass</th>
                <th className="py-2 text-right font-medium">Reward</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {evalRows.map((r) =>
                r.pending ? (
                  <tr key={r.model} className="border-b border-dashed border-border text-muted-foreground">
                    <td className="py-2.5 pr-3">{r.model}</td>
                    <td colSpan={7} className="py-2.5 text-center">[Pending Training Run] · SFT + GRPO</td>
                  </tr>
                ) : (
                  <tr key={r.model} className="border-b border-border">
                    <td className="py-2.5 pr-3">{r.model}</td>
                    <td className="py-2.5 pr-3 text-right">{r.n}</td>
                    <td className="py-2.5 pr-3 text-right">{pct(r.pass)}</td>
                    <td className={`py-2.5 pr-3 text-right ${r.firstCompile !== null && r.firstCompile < 25 ? "font-semibold text-fail" : ""}`}>{pct(r.firstCompile)}</td>
                    <td className="py-2.5 pr-3 text-right">{num(r.meanTurns)}</td>
                    <td className="py-2.5 pr-3 text-right">{pct(r.recovery)}</td>
                    <td className="py-2.5 pr-3 text-right">{pct(r.killIfPass)}</td>
                    <td className="py-2.5 text-right font-semibold">{num(r.reward, 3)}</td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Rate metrics" meta="% of episodes">
          <div className="space-y-5">
            {metrics.map((m) => (
              <div key={m.key}>
                <div className="mb-1.5 font-mono text-xs text-muted-foreground">{m.label}</div>
                <div className="space-y-1">
                  {evalRows.map((r) => {
                    const v = r[m.key];
                    return (
                      <div key={r.model} className="grid grid-cols-[120px_minmax(0,1fr)_52px] items-center gap-2 font-mono text-[11px]">
                        <span className="truncate">{r.model}</span>
                        <div className="h-3 border border-border bg-background">
                          {v !== null ? <div className="h-full bg-foreground" style={{ width: `${v}%` }} /> : <div className="h-full border-dashed" />}
                        </div>
                        <span className="text-right">{v === null ? "pending" : `${v.toFixed(1)}`}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Mean reward" meta="higher is better">
          <div className="flex h-64 items-end gap-4 border-b border-l border-border px-3">
            {evalRows.map((r) => (
              <div key={r.model} className="flex h-full flex-1 flex-col justify-end text-center">
                <span className="mb-1 font-mono text-xs">{r.reward === null ? "?" : r.reward.toFixed(3)}</span>
                {r.reward === null ? (
                  <div className="h-1/3 border border-dashed border-muted-foreground" />
                ) : (
                  <div className="bg-foreground" style={{ height: `${(r.reward / maxReward) * 85}%` }} />
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-4 px-3">
            {evalRows.map((r) => (
              <span key={r.model} className="flex-1 break-all text-center font-mono text-[10px] text-muted-foreground">
                {r.pending ? "SFT+GRPO [pending]" : r.model}
              </span>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Step 4 · General-capability retention" meta={`${retention.model} · baseline`}>
        <div className="grid gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
          <div>
            <div className="font-display text-5xl font-bold">{retention.overall.toFixed(1)}%</div>
            <p className="mt-1 text-xs text-muted-foreground">Aggregate score before post-training. The trained checkpoint must stay within tolerance of this baseline.</p>
          </div>
          <div className="space-y-3">
            {retention.parts.map((p) => (
              <div key={p.short} className="grid grid-cols-[minmax(0,220px)_minmax(0,1fr)_48px] items-center gap-3 text-sm">
                <span className="truncate">{p.label} <span className="font-mono text-xs text-muted-foreground">({p.short})</span></span>
                <div className="h-3 border border-border bg-background">
                  <div className={`h-full ${p.value === 100 ? "bg-pass" : "bg-foreground"}`} style={{ width: `${p.value}%` }} />
                </div>
                <span className="text-right font-mono text-xs">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}
