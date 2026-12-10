import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Chip, Panel, StageStepper } from "../components/ig-ui";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../components/ui/sheet";
import { useInvariantGymData } from "../lib/ig-data";
import { computeKpis, filterContracts, type OutcomeFilter, type SortKey, type SplitFilter } from "../lib/ig-explorer";
import type { ContractRow, GemmaCell } from "../lib/ig-types";

interface Search {
  split?: string;
  fam?: string;
  out?: string;
  sort?: string;
  q?: string;
}

export const Route = createFileRoute("/explorer")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    for (const k of ["split", "fam", "out", "sort", "q"] as const) {
      const v = s[k];
      if (typeof v === "string" && v !== "") out[k] = v;
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Explorer (278) — InvariantGym Lab" },
      { name: "description", content: "Filter and sort all 278 evaluated contracts with per-seed kill rates for Base, Prompted, ck12, e2_ep1 and DeepSeek V4 Pro." },
      { property: "og:title", content: "Explorer (278) — InvariantGym Lab" },
      { property: "og:description", content: "Per-contract mutation kill matrix across 194 Stage E and 84 Stage F contracts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explorer,
});

const SPLITS: SplitFilter[] = ["all", "stageE", "stageF"];
const OUTCOMES: { v: OutcomeFilter; l: string }[] = [
  { v: "all", l: "All" },
  { v: "e2_gt_base", l: "e2_ep1 > Base" },
  { v: "e2_gt_prompted", l: "e2_ep1 > Prompted" },
  { v: "prompted_gt_e2", l: "Prompted > e2_ep1" },
  { v: "ds_wins", l: "DeepSeek Wins" },
  { v: "all_zero", l: "All Zero-Kill" },
];
const SORTS: { v: SortKey; l: string }[] = [
  { v: "d_base", l: "Δ e2 − Base" },
  { v: "d_prompted", l: "Δ e2 − Prompted" },
  { v: "e2", l: "e2_ep1 Kill %" },
  { v: "ds", l: "DeepSeek Kill %" },
  { v: "id", l: "Contract ID" },
];

const sel = "w-full border border-border bg-card px-2 py-1.5 font-mono text-xs sm:h-10 sm:text-sm outline-hidden focus:border-foreground";

function Explorer() {
  const { data, status } = useInvariantGymData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const split: SplitFilter = SPLITS.includes(search.split as SplitFilter) ? (search.split as SplitFilter) : "all";
  const outcome: OutcomeFilter = OUTCOMES.some((o) => o.v === search.out) ? (search.out as OutcomeFilter) : "all";
  const sort: SortKey = SORTS.some((o) => o.v === search.sort) ? (search.sort as SortKey) : "d_base";
  const fam = search.fam ?? "all";
  const q = search.q ?? "";
  const set = (patch: Partial<Record<keyof Search, string>>) =>
    navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next: Search = { ...prev };
        for (const [k, v] of Object.entries(patch) as [keyof Search, string][]) {
          if (v === "" || v === "all") delete next[k];
          else next[k] = v;
        }
        return next;
      },
    });

  const families = useMemo(() => [...new Set(data.contracts.map((c) => c.fam))].sort(), [data.contracts]);
  const rows = useMemo(() => filterContracts(data.contracts, { split, fam, outcome, sort, q }), [data.contracts, split, fam, outcome, sort, q]);
  const k = computeKpis(rows);
  // selected drives open/closed; lastShown keeps the content painted during the close animation
  const [selected, setSelected] = useState<ContractRow | null>(null);
  const [lastShown, setLastShown] = useState<ContractRow | null>(null);
  const setOpen = (c: ContractRow | null) => {
    if (c) setLastShown(c);
    setSelected(c);
  };
  const workedIds = new Set(data.workedExamples.map((w) => w.id));
  const nE = data.contracts.filter((c) => c.sp === "stageE").length;
  const nF = data.contracts.length - nE;

  if (data.contracts.length === 0) {
    return (
      <Panel title="Explorer">
        <p className="text-sm sm:text-[15px] text-muted-foreground">
          {status === "error" ? "The live contract bundle couldn't be reached, so the 278-contract matrix isn't available. Try reloading." : "Loading all 278 contracts from lovable_data.json…"}
        </p>
      </Panel>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Contract explorer</h1>
        <p className="text-sm sm:text-[15px] text-ink-2">Every evaluated contract, each arm's mean kill rate over 3 seeds. Click a row for seeds, compile counts and the seed-0 repair path.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr_1.3fr]">
        <div role="group" aria-label="Split" className="flex flex-wrap border border-border">
          {SPLITS.map((s) => (
            <button key={s} type="button"  aria-pressed={split === s} onClick={() => set({ split: s })} className={`select-none px-2.5 py-1.5 font-mono text-xs sm:text-sm ${split === s ? "bg-foreground text-background" : "text-ink-2 hover:bg-secondary"}`}>
              {s === "all" ? `All ${data.contracts.length}` : s === "stageE" ? `Stage E (${nE})` : `Stage F Real (${nF})`}
            </button>
          ))}
        </div>
        <label className="min-w-0">
          <span className="sr-only">Family</span>
          <select aria-label="Family" className={sel} value={fam} onChange={(e) => set({ fam: e.target.value })}>
            <option value="all">All families</option>
            {families.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <select aria-label="Outcome" className={sel} value={outcome} onChange={(e) => set({ out: e.target.value })}>
          {OUTCOMES.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
        </select>
        <select aria-label="Sort" className={sel} value={sort} onChange={(e) => set({ sort: e.target.value === "d_base" ? "" : e.target.value })}>
          {SORTS.map((o) => <option key={o.v} value={o.v}>Sort: {o.l}</option>)}
        </select>
        <input aria-label="Search contracts" placeholder="Search contract id…" className={sel} value={q} onChange={(e) => set({ q: e.target.value })} />
      </div>

      <div className="grid grid-cols-2 border-l border-t border-border font-mono tabular sm:grid-cols-4 lg:grid-cols-7">
        {[
          ["contracts", String(k.n), ""],
          ["Base", `${k.base.toFixed(2)}%`, ""],
          ["Prompted", `${k.prompted.toFixed(2)}%`, ""],
          ["e2_ep1", `${k.e2.toFixed(2)}%`, "font-semibold"],
          ["DeepSeek", k.ds === null ? "—" : `${k.ds.toFixed(2)}%`, "text-frontier"],
          ["W/L/T vs Base", `${k.vsBase.w}/${k.vsBase.l}/${k.vsBase.t}`, ""],
          ["W/L/T vs Prompted", `${k.vsPrompted.w}/${k.vsPrompted.l}/${k.vsPrompted.t}`, ""],
        ].map(([l, v, c]) => (
          <div key={l} className="border-b border-r border-border bg-secondary p-2.5 last:odd:col-span-2 sm:last:odd:col-span-1">
            <div className="text-[11.5px] sm:text-[13px] uppercase tracking-wide text-muted-foreground">{l}</div>
            <div className={`text-lg ${c}`}>{v}</div>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-border border border-border sm:hidden">
        {rows.length === 0 ? (
          <li className="p-4 text-center text-sm sm:text-[15px] text-muted-foreground">No contracts match these filters.</li>
        ) : (
          rows.map((c) => {
            const dB = c.e2.m - c.base.m;
            return (
              <li key={c.id}>
                <button type="button" onClick={() => setOpen(c)} className="block w-full select-none p-3 text-left hover:bg-secondary">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs sm:text-sm font-medium">{c.id}{workedIds.has(c.id) ? " ★" : ""}</div>
                      <div className="mt-0.5 font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">{c.fam} · {c.sp === "stageE" ? "Stage E" : "Stage F"}</div>
                    </div>
                    <Chip tone={dB > 0 ? "pass" : dB < 0 ? "fail" : "neutral"}>Δ {dB > 0 ? "+" : ""}{dB.toFixed(1)}</Chip>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1 font-mono text-[11.5px] sm:text-[13px] tabular">
                    <span><span className="text-muted-foreground">Base </span>{c.base.m.toFixed(1)}</span>
                    <span><span className="text-muted-foreground">Prompt </span>{c.prompted.m.toFixed(1)}</span>
                    <span className="font-semibold"><span className="font-normal text-muted-foreground">e2 </span>{c.e2.m.toFixed(1)}</span>
                  </div>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <div className="hidden overflow-x-auto border border-border sm:block">
        <table className="w-full min-w-[820px] border-collapse font-mono text-xs sm:text-sm tabular">
          <thead className="bg-secondary text-left text-muted-foreground">
            <tr>
              {["contract", "split", "family", "mut", "base", "prompted", "ck12", "e2_ep1", "DeepSeek", "Δ base", "Δ prompt"].map((h) => (
                <th key={h} className="border-b border-border px-2 py-2 font-normal sm:px-4 sm:py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={11} className="px-2 py-6 text-center text-muted-foreground">No contracts match these filters.</td></tr>
            ) : (
              rows.map((c) => {
                const dB = c.e2.m - c.base.m;
                const dP = c.e2.m - c.prompted.m;
                return (
                  <tr key={c.id} tabIndex={0} onClick={() => setOpen(c)} onKeyDown={(e) => e.key === "Enter" && setOpen(c)} className="cursor-pointer hover:bg-secondary focus:bg-secondary focus:outline-hidden">
                    <td className="max-w-[280px] truncate border-b border-border px-2 py-2 sm:px-4 sm:py-3.5" title={c.id}>
                      {c.id}
                      {workedIds.has(c.id) ? <span className="ml-1 text-muted-foreground">★</span> : null}
                    </td>
                    <td className="border-b border-border px-2 py-2 sm:px-4 sm:py-3.5">{c.sp === "stageE" ? "E" : "F"}</td>
                    <td className="border-b border-border px-2 py-2 sm:px-4 sm:py-3.5">{c.fam}</td>
                    <td className="border-b border-border px-2 py-2 sm:px-4 sm:py-3.5">{c.mut}</td>
                    <Pct v={c.base.m} />
                    <Pct v={c.prompted.m} />
                    <Pct v={c.ck12.m} />
                    <Pct v={c.e2.m} bold />
                    <Pct v={c.ds?.m ?? null} />
                    <Delta v={dB} />
                    <Delta v={dP} />
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <p className="font-mono text-[11.5px] sm:text-[13px] text-muted-foreground">★ = one of the 8 worked examples with full generated suites.</p>

      <Sheet open={selected !== null} onOpenChange={(o) => { if (!o) setSelected(null); }}>
        <SheetContent hideClose className="w-full overflow-y-auto sm:max-w-lg">
          {lastShown ? <Drawer c={lastShown} worked={workedIds.has(lastShown.id)} onClose={() => setSelected(null)} /> : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function Pct({ v, bold }: { v: number | null; bold?: boolean }) {
  return <td className={`border-b border-border px-2 py-2 sm:px-4 sm:py-3.5 ${bold ? "font-semibold" : ""} ${v === 0 ? "text-muted-foreground" : ""}`}>{v === null ? "—" : v.toFixed(1)}</td>;
}
function Delta({ v }: { v: number }) {
  return <td className={`border-b border-border px-2 py-2 sm:px-4 sm:py-3.5 ${v > 0 ? "text-pass" : v < 0 ? "text-fail" : "text-muted-foreground"}`}>{v > 0 ? "+" : ""}{v.toFixed(1)}</td>;
}

function Drawer({ c, worked, onClose }: { c: ContractRow; worked: boolean; onClose: () => void }) {
  const arms: [string, GemmaCell][] = [["Base", c.base], ["Prompted", c.prompted], ["ck12 SFT", c.ck12], ["e2_ep1 SMPO", c.e2]];
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button type="button" onClick={(e) => { e.stopPropagation(); onClose(); }} className="relative z-10 select-none border border-border bg-card px-2.5 py-1 font-mono text-xs sm:text-sm hover:border-foreground">
          Close
        </button>
      </div>
      <SheetHeader>
        <SheetTitle className="break-all font-mono text-base">{c.id}</SheetTitle>
        <SheetDescription className="font-mono text-xs sm:text-sm">
          {c.sp === "stageE" ? "Stage E held-out" : "Stage F real"} · {c.fam} · {c.mut} mutants
        </SheetDescription>
      </SheetHeader>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse font-mono text-xs sm:text-sm tabular">
          <thead className="text-left text-muted-foreground">
            <tr>{["arm", "s0", "s1", "s2", "mean", "valid", "comp", "turns"].map((h) => <th key={h} className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4 font-normal">{h}</th>)}</tr>
          </thead>
          <tbody>
            {arms.map(([n, a]) => (
              <tr key={n}>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{n}</td>
                {[0, 1, 2].map((i) => {
                  const v = a.k[i] ?? 0;
                  return <td key={i} className={`border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4 ${v > 0 ? "text-pass" : "text-fail"}`}>{v.toFixed(1)}</td>;
                })}
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4 font-semibold">{a.m.toFixed(1)}</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{a.v}/3</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{a.c}/3</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{a.t.toFixed(1)}</td>
              </tr>
            ))}
            {c.ds ? (
              <tr className="text-frontier">
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">DeepSeek V4 Pro</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4" colSpan={3}>1 seed</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4 font-semibold">{c.ds.m.toFixed(1)}</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{c.ds.v}/1</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{c.ds.c}/1</td>
                <td className="border-b border-border py-2 pr-2 sm:py-3.5 sm:pr-4">{c.ds.t}</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="space-y-2">
        <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-ink-2">Seed-0 repair path</h3>
        {[...arms, ...(c.ds ? ([["DeepSeek V4 Pro", c.ds]] as const) : [])].map(([n, a]) => (
          <div key={n} className="grid gap-1 sm:grid-cols-[110px_minmax(0,1fr)] sm:items-center">
            <span className="text-xs sm:text-sm">{n}</span>
            {a.st0.length ? <StageStepper stages={a.st0} passed={a.st0.at(-1) === "graded"} /> : <Chip tone="neutral">no trajectory</Chip>}
          </div>
        ))}
      </div>
      {worked ? (
        <Link to="/diffs" search={{ ex: c.id }} className="inline-block border border-foreground bg-foreground px-4 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-[15px] font-medium text-background">
          Inspect Generated Solidity Suites →
        </Link>
      ) : null}
    </div>
  );
}
