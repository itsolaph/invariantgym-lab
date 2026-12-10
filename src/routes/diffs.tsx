import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ARM_META, Chip, CodeViewer, CopyButton, MutantDiffBlock, Panel, SeedMatrix, StageStepper } from "../components/ig-ui";
import { useInvariantGymData } from "../lib/ig-data";
import type { CodeArmKey, WorkedExample } from "../lib/ig-types";

export const Route = createFileRoute("/diffs")({
  validateSearch: (s: Record<string, unknown>): { ex?: string } => (typeof s["ex"] === "string" && s["ex"] ? { ex: s["ex"] } : {}),
  head: () => ({
    meta: [
      { title: "Suite Diffs — InvariantGym Lab" },
      { name: "description", content: "Side-by-side generated Foundry invariant suites for 8 worked examples, with 3-turn repair stages and mutant kill counts." },
      { property: "og:title", content: "Suite Diffs — InvariantGym Lab" },
      { property: "og:description", content: "Compare Base, Prompted, e2_ep1 and DeepSeek V4 Pro suites on real and held-out contracts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Diffs,
});

const CODE_ARMS: CodeArmKey[] = ["base", "prompted", "e2", "deepseek"];

function shortTitle(w: WorkedExample) {
  return w.title.replace(/^OpenZeppelin /, "").replace(/ \(Held-Out Family\).*$/, "").replace(/^Stage E · /, "");
}

function Diffs() {
  const { data, status } = useInvariantGymData();
  const { ex } = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = data.workedExamples;
  const cur = list.find((w) => w.id === ex) ?? list[0];
  const [left, setLeft] = useState<CodeArmKey>("base");
  const [right, setRight] = useState<CodeArmKey>("e2");
  const pick = (id: string) => navigate({ to: ".", search: { ex: id }, replace: true });

  if (!cur) return <Panel title="Suite diffs"><p className="text-sm sm:text-[15px] text-muted-foreground">Loading worked examples…</p></Panel>;

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="min-w-0">
        <label className="lg:hidden">
          <span className="mb-1 block text-xs sm:text-sm text-muted-foreground">Worked example</span>
          <select aria-label="Worked example" value={cur.id} onChange={(e) => pick(e.target.value)} className="w-full h-10 border border-border bg-card px-2 font-mono text-xs sm:text-sm">
            {list.map((w) => <option key={w.id} value={w.id}>{shortTitle(w)}</option>)}
          </select>
        </label>
        <ul className="hidden border border-border lg:block">
          {list.map((w) => {
            const e2 = w.per_seed_killed.e2.reduce((a, b) => a + b, 0);
            const b = w.per_seed_killed.base.reduce((a, x) => a + x, 0);
            return (
              <li key={w.id}>
                <button type="button" aria-current={w.id === cur.id} onClick={() => pick(w.id)} className={`block w-full border-b border-border p-3 text-left ${w.id === cur.id ? "bg-foreground text-background" : "hover:bg-secondary"}`}>
                  <div className="truncate text-sm sm:text-[15px] font-medium">{shortTitle(w)}</div>
                  <div className={`font-mono text-[11.5px] sm:text-[13px] ${w.id === cur.id ? "text-background/70" : "text-muted-foreground"}`}>{w.category}</div>
                  <div className="mt-1 font-mono text-[11.5px] sm:text-[13px] tabular">e2 {e2} · base {b} <span className="opacity-60">/ {w.graded * 3}</span></div>
                </button>
              </li>
            );
          })}
        </ul>
        {status === "loading" ? <p className="mt-2 font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">Loading remaining examples…</p> : null}
      </aside>

      <div className="min-w-0 space-y-5">
        <div>
          <p className="font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">{cur.subtitle} · seed {cur.seed_shown} shown</p>
          <h1 className="break-words text-2xl font-bold">{cur.title}</h1>
          <Chip tone="neutral" className="mt-1">{cur.category}</Chip>
        </div>
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Panel title="Killed per seed" meta={`${cur.graded} graded mutants`}>
            <SeedMatrix perSeed={cur.per_seed_killed} graded={cur.graded} />
          </Panel>
          <Panel title={cur.mutant_diff ? "Gambit mutant diff" : "Note"}>
            {cur.mutant_diff ? (
              <div className="space-y-2">
                <MutantDiffBlock diff={cur.mutant_diff} />
                <p className="text-xs sm:text-sm leading-relaxed text-ink-2">{cur.mutant_diff.explanation}</p>
              </div>
            ) : null}
            {cur.note ? <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-2">{cur.note}</p> : null}
          </Panel>
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          <Pane ex={cur} arm={left} onArm={setLeft} side="Left pane" />
          <Pane ex={cur} arm={right} onArm={setRight} side="Right pane" />
        </div>
      </div>
    </div>
  );
}

function Pane({ ex, arm, onArm, side }: { ex: WorkedExample; arm: CodeArmKey; onArm: (a: CodeArmKey) => void; side: string }) {
  const a = ex.arms[arm] ?? null;
  return (
    <section className="min-w-0 border border-border">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary px-3 py-2">
        <select aria-label={`${side} arm`} value={arm} onChange={(e) => onArm(e.target.value as CodeArmKey)} className="h-10 border border-border bg-card px-2 font-mono text-xs sm:text-sm">
          {CODE_ARMS.map((k) => <option key={k} value={k}>{ARM_META[k].label}</option>)}
        </select>
        {a ? <CopyButton text={a.code} label="Copy code" /> : null}
      </div>
      {a ? (
        <div className="space-y-3 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Chip tone={a.passed ? "pass" : "fail"}>{a.passed ? "[PASS]" : "[FAIL]"}</Chip>
            <span className="font-mono text-xs sm:text-sm tabular">{a.killed}/{a.graded} mutants killed</span>
            <span className="font-mono text-xs sm:text-sm text-muted-foreground">Turns: {a.turns}</span>
            {!a.compiled ? <Chip tone="fail">no compile</Chip> : null}
          </div>
          <StageStepper stages={a.stages} passed={a.passed} />
          <CodeViewer code={a.code} />
        </div>
      ) : (
        <p className="p-4 text-sm sm:text-[15px] text-muted-foreground">No suite recorded for this arm.</p>
      )}
    </section>
  );
}
