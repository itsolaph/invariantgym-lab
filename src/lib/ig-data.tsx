import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { FALLBACK_DATA } from "./ig-fallback";
import type { IgData } from "./ig-types";

export const DATA_URL = "https://raw.githubusercontent.com/itsolaph/invariantgym/main/demo/lovable_data.json";

export type LoadStatus = "loading" | "live" | "error";

interface Ctx {
  data: IgData;
  status: LoadStatus;
}

const IgContext = createContext<Ctx>({ data: FALLBACK_DATA, status: "loading" });

// Windows-1252 code points above 0x7F that aren't Latin-1, mapped back to their byte.
const CP1252: Record<number, number> = {
  0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88,
  0x2030: 0x89, 0x0160: 0x8a, 0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93,
  0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b,
  0x0153: 0x9c, 0x017e: 0x9e, 0x0178: 0x9f,
};
const decoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { fatal: true }) : null;

/** Repairs UTF-8 text that was decoded as Windows-1252 (e.g. "Â·" → "·"). */
export function fixMojibake(s: string): string {
  if (!decoder || !/[\u00c2-\u00f4]/.test(s)) return s;
  const bytes: number[] = [];
  for (const ch of s) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp < 0x100) bytes.push(cp);
    else {
      const b = CP1252[cp];
      if (b === undefined) return s;
      bytes.push(b);
    }
  }
  try {
    return decoder.decode(new Uint8Array(bytes));
  } catch {
    return s;
  }
}

function deepFix<T>(v: T): T {
  if (typeof v === "string") return fixMojibake(v) as T;
  if (Array.isArray(v)) return v.map(deepFix) as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) out[k] = deepFix(x);
    return out as T;
  }
  return v;
}

export function IgDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Ctx>({ data: FALLBACK_DATA, status: "loading" });
  useEffect(() => {
    let alive = true;
    fetch(DATA_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<IgData>;
      })
      .then((raw) => {
        if (!alive) return;
        const d = deepFix(raw);
        if (!Array.isArray(d.contracts) || !Array.isArray(d.workedExamples) || !d.summary) throw new Error("bad shape");
        setState({ data: d, status: "live" });
      })
      .catch(() => {
        if (alive) setState((s) => ({ ...s, status: "error" }));
      });
    return () => {
      alive = false;
    };
  }, []);
  return <IgContext.Provider value={state}>{children}</IgContext.Provider>;
}

export function useInvariantGymData() {
  return useContext(IgContext);
}
