import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ARM_META, BarChart, CiRow, Chip, MutantDiffBlock, Panel, Segmented, SeedMatrix, type BarRow } from "../components/ig-ui";
import { useInvariantGymData } from "../lib/ig-data";
import type { Comparison, Summary } from "../lib/ig-types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Report — InvariantGym Lab" },
      { name: "description", content: "Gemma 4 26B-A4B kills 47.6% of injected Solidity bugs on Stage E after self-distillation + SMPO, verified by Foundry and Gambit." },
      { property: "og:title", content: "Report — InvariantGym Lab" },
      { property: "og:description", content: "Stage E, Default Split and Stage F results with paired bootstrap CIs, retrains and retention." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Report,
});

const HERO_IDS = [
  { id: "real_op_utils_introspection_erc165checker", label: "ERC165Checker.10" },
  { id: "real_op_access_ownable", label: "Ownable.sol" },
  { id: "real_op_utils_cryptography_draft_erc7739utils", label: "draft/ERC7739Utils.sol" },
];

function Report() {
  const { data } = useInvariantGymData();
  const s = data.summary;
  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="min-w-0 space-y-5">
          <h1 className="text-3xl font-bold leading-[1.05] sm:text-[44px]">Gemma 4 26B-A4B catches more injected Solidity bugs via self-distillation + SMPO</h1>
          <p className="max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
            The model writes Foundry invariant suites; Gambit injects mutants into the contract and the suite earns credit only for mutants its tests actually fail on.
            Every score is an executable verdict from forge, with no LLM judge.
          </p>
          <div className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-4">
            {[
              ["47.6%", "Stage E headline", "+13.9 pp vs base"],
              ["55.2%", "Default Split", "+23.2 pp vs base"],
              ["11.3%", "Stage F real files", "+6.4 pp vs base"],
              ["≤0.7 pp", "General drift", "thinking off"],
            ].map(([v, l, d]) => (
              <div key={l} className="border-b border-r border-border p-3">
                <div className="whitespace-nowrap font-mono text-3xl font-bold tabular sm:text-[34px] lg:text-[28px] 2xl:text-[34px]">{v}</div>
                <div className="text-xs sm:text-sm font-medium">{l}</div>
                <div className="whitespace-nowrap text-[13px] font-medium text-pass">{d}</div>
              </div>
            ))}
          </div>
          <p className="font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">
            {data.meta.baseModel} · team lead {data.meta.teamLead} · rank-128 stacked LoRA (ck12 SFT self-distill + e2_ep1 SMPO) · ~${data.meta.totalSpendUsd} compute
          </p>
        </div>
        <HeroDiffCard />
      </div>

      <BenchmarkExplorer s={s} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Retrains s={s} />
        <Retention s={s} />
      </div>

      <WhiteCircleStrip s={s} />
    </div>
  );
}

function HeroDiffCard() {
  const { data } = useInvariantGymData();
  const [sel, setSel] = useState(HERO_IDS[0]!.id);
  const ex = data.workedExamples.find((w) => w.id === sel);
  return (
    <Panel title="Worked real-contract mutant" meta={ex ? `${ex.graded} graded mutants · Stage F` : ""}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {HERO_IDS.map((h) => (
          <button
            key={h.id}
            type="button"
            aria-pressed={sel === h.id}
            onClick={() => setSel(h.id)}
            className={`select-none border px-2.5 py-1 font-mono text-[11.5px] sm:px-3.5 sm:py-2 sm:text-sm ${sel === h.id ? "border-foreground bg-foreground text-background" : "border-border bg-card text-ink-2 hover:border-foreground"}`}
          >
            {h.label}
          </button>
        ))}
      </div>
      {ex ? (
        <div className="space-y-3">
          <div>
            <div className="text-sm sm:text-[15px] font-semibold">{ex.title}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">{ex.category}</div>
          </div>
          {ex.mutant_diff ? (
            <>
              <MutantDiffBlock diff={ex.mutant_diff} />
              <p className="text-xs sm:text-sm leading-relaxed text-ink-2">{ex.mutant_diff.explanation}</p>
            </>
          ) : (
            <p className="border border-fail-line bg-fail-soft p-3 text-xs sm:text-sm leading-relaxed text-fail">{ex.note}</p>
          )}
          <SeedMatrix perSeed={ex.per_seed_killed} graded={ex.graded} />
          <Link to="/diffs" search={{ ex: ex.id }} className="inline-block border border-foreground bg-foreground px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-[15px] font-medium text-background hover:bg-ink-2">
            Open Full Suite Diff →
          </Link>
        </div>
      ) : (
        <p className="text-sm sm:text-[15px] text-muted-foreground">Loading worked example…</p>
      )}
    </Panel>
  );
}

type Split = "E" | "D" | "F";

function cmp(label: string, c: Comparison | undefined) {
  return c ? { label, pp: c.pp, ci: c.ci95, p: c.p } : null;
}

function BenchmarkExplorer({ s }: { s: Summary }) {
  const [split, setSplit] = useState<Split>("E");
  let rows: BarRow[] = [];
  let cis: ({ label: string; pp: number; ci: number[]; p?: number } | null)[] = [];
  let note = "";
  if (split === "E") {
    const a = s.stageE.arms;
    const r = (k: string, key: keyof typeof ARM_META, sub: string): BarRow | null => {
      const x = a[k];
      return x ? { label: ARM_META[key].label, sub, value: x.kill, bar: ARM_META[key].bar, seeds: x.perSeed } : null;
    };
    rows = [
      r("base", "base", "google/gemma-4-26B-A4B-it"),
      r("prompted", "prompted", "+ strong prompt (1,757 tok)"),
      r("ck12", "ck12", "Step 1 · SFT self-distill"),
      r("e2_ep1", "e2", "Step 2 · Submitted"),
      r("deepseek", "deepseek", "frontier · 1 seed, reasoning off"),
    ].filter((x): x is BarRow => x !== null);
    const c = s.stageE.comparisons;
    cis = [
      cmp("e2_ep1 − Base", c["e2_ep1_minus_base"]),
      cmp("e2_ep1 − ck12", c["e2_ep1_minus_ck12"]),
      cmp("e2_ep1 − Prompted", c["e2_ep1_minus_prompted"]),
      { label: "DeepSeek − e2_ep1 (tie)", pp: 2.8, ci: [-5.4, 11.2] },
    ];
    note = "194 fresh held-out contracts × 3 seeds = 582 episodes/arm (--fresh 9200:9250). DeepSeek's lead is a statistical tie.";
  } else if (split === "D") {
    const a = s.defaultSplit.arms;
    const r = (k: string, label: string, bar: string, sub: string): BarRow | null => {
      const x = a[k];
      return x ? { label, sub, value: x.kill.mean, bar, seeds: x.kill.per_seed } : null;
    };
    rows = [
      r("base", "Base", "bg-bar-base", "unseen_families"),
      r("prompted", "Base + Prompt", "bg-bar-prompted", "strong system prompt"),
      r("prompted_e2", "e2_ep1 + Prompt", "bg-bar-ck12", "prompt doesn't stack"),
      r("cleanroom_retrain", "Clean-Room Retrain", "bg-bar-ck12", "independent rerun"),
      r("e2_ep1", "Submitted e2_ep1", "bg-bar-e2", "adapter, no prompt"),
    ].filter((x): x is BarRow => x !== null);
    const p = s.defaultSplit.paired;
    const pc = (label: string, k: string) => {
      const x = p[k];
      return x ? { label, pp: x.diff_pp, ci: x.ci95 } : null;
    };
    cis = [pc("e2_ep1 − Base", "tuned-base"), pc("e2_ep1 − Prompted", "tuned-pbase"), pc("Prompted − Base", "pbase-base"), pc("e2+Prompt − e2", "ptuned-tuned")];
    note = "Judges' default split: 111 unseen-family contracts × 3 seeds, clean-room rerun.";
  } else {
    const a = s.stageF.thirdParty.arms;
    const r = (k: string, key: keyof typeof ARM_META): BarRow | null => {
      const x = a[k];
      return x ? { label: ARM_META[key].label, value: x.kill, bar: ARM_META[key].bar, seeds: x.per_seed, sub: `compile ${x.compile}% · valid ${x.valid}%` } : null;
    };
    rows = [r("base", "base"), r("ck12", "ck12"), r("prompted", "prompted"), r("e2_ep1", "e2")].filter((x): x is BarRow => x !== null);
    rows.push({ label: ARM_META.deepseek.label, sub: "frontier · 1 seed", value: 20.5, bar: ARM_META.deepseek.bar });
    const c = s.stageF.thirdParty.comparisons;
    cis = [
      cmp("e2_ep1 − Base", c["e2_ep1_minus_base"]),
      cmp("e2_ep1 − Prompted (unresolved)", c["e2_ep1_minus_prompted"]),
      cmp("e2_ep1 − ck12", c["e2_ep1_minus_ck12"]),
      { label: "DeepSeek − e2_ep1", pp: 9.3, ci: [1.3, 17.9] },
    ];
    note = "75 real third-party files (45 OpenZeppelin v5.4.0, 18 Solady, 12 Solmate) × 3 seeds. 43 of 75 have zero kills from every Gemma arm.";
  }
  const max = split === "F" ? 30 : 70;
  return (
    <Panel
      title="Benchmark & CI explorer"
      meta={<span>paired bootstrap 95% CI over contracts</span>}
    >
      <Segmented<Split>
        label="Benchmark split"
        value={split}
        onChange={setSplit}
        options={[
          { value: "E", label: "Stage E (194×3)" },
          { value: "D", label: "Default Split (111×3)" },
          { value: "F", label: "Stage F Real Files (75×3)" },
        ]}
      />
      <p className="mt-3 text-xs sm:text-sm text-muted-foreground">{note}</p>
      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h3 className="mb-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-ink-2">Mutant kill rate · axis 0–{max}%</h3>
          <BarChart rows={rows} max={max} />
        </div>
        <div className="min-w-0">
          <h3 className="mb-3 text-xs sm:text-sm font-semibold uppercase tracking-wide text-ink-2">Paired differences · axis −10 to +30 pp</h3>
          <div className="space-y-3">
            {cis.filter((x) => x !== null).map((c) => (
              <CiRow key={c.label} label={c.label} pp={c.pp} ci={c.ci} {...(c.p !== undefined ? { p: c.p } : {})} />
            ))}
          </div>
        </div>
      </div>
      {split === "E" ? <FamilyTable s={s} /> : null}
      {split === "F" ? (
        <p className="mt-5 border border-border bg-secondary p-3 text-xs sm:text-sm text-ink-2">
          All 84 Stage F files: Base {s.stageF.allTargets.arms["base"]?.kill}% · ck12 {s.stageF.allTargets.arms["ck12"]?.kill}% · Prompted {s.stageF.allTargets.arms["prompted"]?.kill}% · e2_ep1{" "}
          {s.stageF.allTargets.arms["e2_ep1"]?.kill}% (+{s.stageF.allTargets.comparisons["e2_ep1_minus_base"]?.pp} pp vs base, p={s.stageF.allTargets.comparisons["e2_ep1_minus_base"]?.p}). 44 of 84 are zero-kill for every Gemma arm.
        </p>
      ) : null}
    </Panel>
  );
}

function FamilyTable({ s }: { s: Summary }) {
  const fams = Object.entries(s.stageE.byFamily);
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse font-mono text-xs sm:text-sm tabular">
        <thead>
          <tr className="text-left text-muted-foreground">
            {["family", "n", "base", "prompted", "ck12", "e2_ep1"].map((h) => <th key={h} className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4 font-normal">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {fams.map(([f, r]) => {
            const promptLead = r.prompted > r.e2_ep1;
            return (
              <tr key={f} className={promptLead ? "bg-fail-soft" : ""}>
                <td className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4">{f}</td>
                <td className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4">{r.n}</td>
                <td className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4">{r.base.toFixed(1)}%</td>
                <td className={`border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4 ${promptLead ? "font-semibold text-fail" : ""}`}>{r.prompted.toFixed(1)}%</td>
                <td className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4">{r.ck12.toFixed(1)}%</td>
                <td className={`border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4 font-semibold ${promptLead ? "" : "text-pass"}`}>{r.e2_ep1.toFixed(1)}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-2 text-xs sm:text-sm text-muted-foreground">Shaded row: the strong prompt still beats e2_ep1 on fixed_point (68.2% vs 58.1%).</p>
    </div>
  );
}

function Retrains({ s }: { s: Summary }) {
  const r = s.retrains;
  return (
    <Panel title="Retrain stability · 4 independent Step-2 runs" meta="Stage E · seed 0">
      <BarChart rows={r.runs.map((x, i) => ({ label: x.name, sub: `valid ${x.validS0}% · compile ${x.compileS0}%`, value: x.killS0, bar: i === 0 ? "bg-bar-e2" : "bg-bar-prompted" }))} max={70} />
      <div className="mt-4 grid grid-cols-2 border-l border-t border-border font-mono text-xs sm:text-sm tabular">
        <div className="border-b border-r border-border p-2">mean of 4: <b>{r.meanAllFourS0}%</b></div>
        <div className="border-b border-r border-border p-2">mean of 3 retrains: <b>{r.meanThreeRetrainsS0}%</b></div>
      </div>
      <p className="mt-3 text-xs sm:text-sm text-muted-foreground">The submitted adapter is the lowest of the four, disclosed as-is rather than swapped for a better seed.</p>
    </Panel>
  );
}

function Retention({ s }: { s: Summary }) {
  const [mode, setMode] = useState<"off" | "on">("off");
  const g = s.generalCheck;
  const rows = mode === "off" ? g.thinkingOff : g.thinkingOnWarning;
  return (
    <Panel title="General capability retention" meta={mode === "off" ? `full MMLU-${g.mmluFull14k.n.toLocaleString()}: ${g.mmluFull14k.acc}%` : "100 items · 32k token cap"}>
      <Segmented
        label="Thinking mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: "off", label: "Thinking Off (Required)" },
          { value: "on", label: "Thinking On (32k Regression)" },
        ]}
      />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse font-mono text-[11.5px] sm:text-[13px] tabular sm:min-w-[380px] sm:text-xs">
          <thead>
            <tr className="text-left text-muted-foreground">
              {["benchmark", "base", "e2_ep1", "Δ"].map((h) => <th key={h} className="border-b border-border py-2 pr-1.5 font-normal sm:pr-3">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.bench}>
                <td className="border-b border-border py-2 pr-1.5 sm:pr-3">{r.bench}</td>
                <td className="border-b border-border py-2 pr-1.5 sm:pr-3">{r.base.toFixed(2)}%</td>
                <td className="border-b border-border py-2 pr-1.5 sm:pr-3">{r.e2_ep1.toFixed(2)}%</td>
                <td className="border-b border-border py-2 pr-1.5 sm:pr-3">
                  <Chip tone={r.diff < -1 ? "fail" : r.diff > 0 ? "pass" : "neutral"}>
                    {r.diff > 0 ? "+" : ""}
                    {r.diff.toFixed(2)} pp
                  </Chip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs sm:text-sm text-muted-foreground">{g.note}</p>
    </Panel>
  );
}

function WhiteCircleStrip({ s }: { s: Summary }) {
  const w = s.whiteCircle;
  const flagged = w.onePolicyFlagged + w.twoPolicyFlagged;
  const stages: [string, string, string][] = [
    [String(w.totalPassingAudited), "passing episodes audited", ""],
    [String(w.clean), "clean", "text-pass"],
    [String(flagged), `flagged (${w.onePolicyFlagged} one-policy · ${w.twoPolicyFlagged} two-policy)`, "text-fail"],
    [String(w.zeroStatusErrors), "zero-status", "text-ink-2"],
    [String(w.smpoCleanVsHollowPairs), `clean-vs-hollow pairs in the ${w.totalSmpoPairs}-pair SMPO set`, ""],
  ];
  return (
    <Panel title="White Circle · hollow-suite audit" meta={`${w.excludedAfterCuts} excluded after regrade / kill-rate cuts`}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <ol className="space-y-2 text-sm sm:text-[15px]">
          {w.policies.map((p, i) => (
            <li key={p} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <span className="font-mono text-xs sm:text-sm text-muted-foreground">P{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
        <div className="grid grid-cols-2 border-l border-t border-border sm:grid-cols-5">
          {stages.map(([v, l, c], i) => (
            <div key={l} className="border-b border-r border-border p-3 last:odd:col-span-2 sm:last:odd:col-span-1">
              <div className={`font-mono text-2xl font-semibold tabular ${c}`}>{v}</div>
              <div className="text-[11.5px] sm:text-[13px] leading-snug text-ink-2">{i > 0 && i < 4 ? "→ " : ""}{l}</div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
