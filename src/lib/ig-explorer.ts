import type { ContractRow } from "./ig-types";

export type SplitFilter = "all" | "stageE" | "stageF";
export type OutcomeFilter = "all" | "e2_gt_base" | "e2_gt_prompted" | "prompted_gt_e2" | "ds_wins" | "all_zero";
export type SortKey = "d_base" | "d_prompted" | "e2" | "ds" | "id";

export interface ExplorerQuery {
  split: SplitFilter;
  fam: string;
  outcome: OutcomeFilter;
  sort: SortKey;
  q: string;
}

export function matchesOutcome(c: ContractRow, o: OutcomeFilter): boolean {
  switch (o) {
    case "e2_gt_base":
      return c.e2.m > c.base.m;
    case "e2_gt_prompted":
      return c.e2.m > c.prompted.m;
    case "prompted_gt_e2":
      return c.prompted.m > c.e2.m;
    case "ds_wins":
      return c.ds !== undefined && c.ds.m > c.e2.m;
    case "all_zero":
      return c.base.m === 0 && c.prompted.m === 0 && c.ck12.m === 0 && c.e2.m === 0;
    default:
      return true;
  }
}

export function filterContracts(rows: ContractRow[], q: ExplorerQuery): ContractRow[] {
  const needle = q.q.trim().toLowerCase();
  const out = rows.filter(
    (c) =>
      (q.split === "all" || c.sp === q.split) &&
      (q.fam === "all" || c.fam === q.fam) &&
      matchesOutcome(c, q.outcome) &&
      (needle === "" || c.id.toLowerCase().includes(needle) || c.fam.toLowerCase().includes(needle)),
  );
  const key = (c: ContractRow): number =>
    q.sort === "d_base" ? c.e2.m - c.base.m : q.sort === "d_prompted" ? c.e2.m - c.prompted.m : q.sort === "e2" ? c.e2.m : (c.ds?.m ?? -1);
  return q.sort === "id" ? out.sort((a, b) => a.id.localeCompare(b.id)) : out.sort((a, b) => key(b) - key(a) || a.id.localeCompare(b.id));
}

export interface Kpis {
  n: number;
  base: number;
  prompted: number;
  e2: number;
  ds: number | null;
  vsBase: { w: number; l: number; t: number };
  vsPrompted: { w: number; l: number; t: number };
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

function wlt(rows: ContractRow[], other: "base" | "prompted") {
  let w = 0, l = 0, t = 0;
  for (const c of rows) {
    const d = c.e2.m - c[other].m;
    if (d > 0) w++;
    else if (d < 0) l++;
    else t++;
  }
  return { w, l, t };
}

export function computeKpis(rows: ContractRow[]): Kpis {
  const ds = rows.flatMap((c) => (c.ds ? [c.ds.m] : []));
  return {
    n: rows.length,
    base: mean(rows.map((c) => c.base.m)),
    prompted: mean(rows.map((c) => c.prompted.m)),
    e2: mean(rows.map((c) => c.e2.m)),
    ds: ds.length ? mean(ds) : null,
    vsBase: wlt(rows, "base"),
    vsPrompted: wlt(rows, "prompted"),
  };
}

/** Monthly input tokens and dollars saved by dropping the strong system prompt. */
export function promptSavings(callsPerMonth: number, usdPerMTok: number, tokensPerCall: number) {
  const tokens = callsPerMonth * tokensPerCall;
  return { tokens, usd: (tokens / 1_000_000) * usdPerMTok };
}
