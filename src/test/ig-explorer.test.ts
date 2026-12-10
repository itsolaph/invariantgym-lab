import { describe, expect, it } from "vitest";
import { computeKpis, filterContracts, promptSavings } from "@/lib/ig-explorer";
import { fixMojibake } from "@/lib/ig-data";
import type { ContractRow, GemmaCell } from "@/lib/ig-types";

const g = (m: number): GemmaCell => ({ k: [m, m, m], m, v: 3, c: 3, t: 1, st0: ["graded"] });
const row = (id: string, base: number, prompted: number, e2: number, ds?: number): ContractRow => ({
  id, sp: "stageE", fam: "f", mut: 24, base: g(base), prompted: g(prompted), ck12: g(0), e2: g(e2),
  ...(ds !== undefined ? { ds: { m: ds, v: 1, c: 1, t: 1, st0: [] } } : {}),
});
const rows = [row("a", 10, 30, 20, 50), row("b", 0, 0, 0), row("c", 40, 10, 40, 10)];
const q = { split: "all", fam: "all", sort: "id", q: "" } as const;

describe("explorer", () => {
  it("filters outcomes", () => {
    expect(filterContracts(rows, { ...q, outcome: "e2_gt_base" }).map((r) => r.id)).toEqual(["a"]);
    expect(filterContracts(rows, { ...q, outcome: "prompted_gt_e2" }).map((r) => r.id)).toEqual(["a"]);
    expect(filterContracts(rows, { ...q, outcome: "ds_wins" }).map((r) => r.id)).toEqual(["a"]);
    expect(filterContracts(rows, { ...q, outcome: "all_zero" }).map((r) => r.id)).toEqual(["b"]);
  });
  it("computes W/L/T and means", () => {
    const k = computeKpis(rows);
    expect(k.vsBase).toEqual({ w: 1, l: 0, t: 2 });
    expect(k.e2).toBe(20);
    expect(k.ds).toBe(30);
  });
  it("prompt savings uses 1,757 tokens per call", () => {
    expect(promptSavings(10_000, 0.5, 1757)).toEqual({ tokens: 17_570_000, usd: 8.785 });
  });
  it("repairs mojibake", () => {
    expect(fixMojibake("Stage F \u00c2\u00b7 17")).toBe("Stage F · 17");
  });
});
