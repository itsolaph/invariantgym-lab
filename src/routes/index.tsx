import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Badge, Panel } from "../components/Panel";
import { contracts, suiteResults, whiteCirclePolicies } from "../lib/showcase-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Contract & Mutant Inspector — InvariantGym" },
      { name: "description", content: "Inspect ShareVault and AccessRegistry: repair timeline, Gambit mutant kill matrix and White Circle hollow-suite checks." },
      { property: "og:title", content: "Contract & Mutant Inspector — InvariantGym" },
      { property: "og:description", content: "Repair timeline, mutant kill matrix and White Circle hollow-suite checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Inspector,
});

const PASTE = "__paste__";

function Inspector() {
  const [selected, setSelected] = useState<string>(contracts[0]!.file);
  const [suite, setSuite] = useState<"good" | "hollow">("good");
  const contract = contracts.find((c) => c.file === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Contract">
        {[...contracts.map((c) => c.file), PASTE].map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={selected === f}
            onClick={() => setSelected(f)}
            className={`border px-3 py-1.5 font-mono text-xs ${selected === f ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground"}`}
          >
            {f === PASTE ? "+ Paste Solidity" : f}
          </button>
        ))}
      </div>

      {contract ? (
        <>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <Panel title="Source under test" meta={`${contract.file} · ${contract.topic}`}>
              <pre className="max-h-[520px] overflow-auto bg-muted p-3 font-mono text-[12px] leading-relaxed">{contract.source}</pre>
            </Panel>
            <Panel title="Compiler-feedback repair" meta="3 turns · forge build → forge test → gambit">
              <ol className="relative space-y-4 border-l border-border pl-5">
                {contract.turns.map((t) => (
                  <li key={t.turn} className="relative">
                    <span className={`absolute -left-[26px] top-1 h-2.5 w-2.5 border ${t.status === "PASS" ? "border-pass bg-pass" : "border-fail bg-card"}`} />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">turn {t.turn}</span>
                      <Badge tone={t.status === "PASS" ? "pass" : "fail"}>{t.status.replace("_", " ")}</Badge>
                    </div>
                    <p className="mt-1 text-sm">{t.summary}</p>
                    <pre className="mt-2 overflow-x-auto border border-border bg-background p-2 font-mono text-[11px] leading-relaxed text-muted-foreground">{t.log}</pre>
                  </li>
                ))}
              </ol>
            </Panel>
          </div>

          <Panel
            title="Mutant kill matrix"
            meta={
              <span>
                {contract.mutants.length}/{contract.mutants.length} killed · kill_rate=<span className="text-pass">1.000</span>
              </span>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse font-mono text-[11px]">
                <thead>
                  <tr>
                    <th className="border-b border-border p-2 text-left font-medium">mutant</th>
                    {contract.invariants.map((inv) => (
                      <th key={inv} className="border-b border-l border-border p-1 align-bottom font-normal text-muted-foreground">
                        <span className="block whitespace-nowrap [writing-mode:vertical-rl] rotate-180">{inv.replace("invariant_", "")}</span>
                      </th>
                    ))}
                    <th className="border-b border-l border-border p-2 text-left font-medium">result</th>
                  </tr>
                </thead>
                <tbody>
                  {contract.mutants.map((m) => (
                    <tr key={m.id} className="hover:bg-muted">
                      <td className="border-b border-border p-2" title={m.description}>
                        <div>{m.id}</div>
                        <div className="font-sans text-[11px] text-muted-foreground">{m.description}</div>
                      </td>
                      {contract.invariants.map((inv) => (
                        <td key={inv} className="border-b border-l border-border text-center">
                          {inv === m.killedBy ? <span className="inline-block h-3 w-3 bg-pass" aria-label="killed by this invariant" /> : <span className="text-border">·</span>}
                        </td>
                      ))}
                      <td className="border-b border-l border-border p-2">
                        <Badge tone="pass">Killed</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </>
      ) : (
        <PastePreview />
      )}

      <Panel
        title="White Circle · Hollow Test Suite policy"
        meta={`${suiteResults[suite].flagged.filter(Boolean).length}/4 flagged · ${suiteResults[suite].latency.toFixed(2)}s`}
      >
        <div className="mb-4 inline-flex border border-border" role="group" aria-label="Suite">
          {(["good", "hollow"] as const).map((s) => (
            <button
              key={s}
              aria-pressed={suite === s}
              onClick={() => setSuite(s)}
              className={`px-3 py-1.5 font-mono text-xs ${suite === s ? "bg-foreground text-background" : "bg-card hover:bg-muted"}`}
            >
              {s === "good" ? "Good Suite" : "Hollow Suite"}
            </button>
          ))}
        </div>
        <ul className="divide-y divide-border border border-border">
          {whiteCirclePolicies.map((p, i) => {
            const flagged = suiteResults[suite].flagged[i] ?? false;
            return (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3">
                <div className="min-w-0">
                  <div className="font-mono text-xs text-muted-foreground">{p.id}</div>
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.detail}</div>
                </div>
                <Badge tone={flagged ? "fail" : "pass"}>{flagged ? "Flagged" : "Pass"}</Badge>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          A flagged suite receives zero reward regardless of kill rate, so the policy cannot be bypassed by suites that "kill" mutants
          through reverts or vacuous assertions.
        </p>
      </Panel>
    </div>
  );
}

function PastePreview() {
  const [src, setSrc] = useState("");
  const info = useMemo(() => {
    const contractsFound = [...src.matchAll(/\bcontract\s+(\w+)/g)].map((m) => m[1] ?? "");
    const fns = [...src.matchAll(/\bfunction\s+(\w+)\s*\(([^)]*)\)([^{;]*)/g)].map((m) => ({
      name: m[1] ?? "",
      mods: (m[3] ?? "").trim(),
    }));
    const pragma = src.match(/pragma\s+solidity\s+([^;]+);/)?.[1] ?? null;
    return { contractsFound, fns, pragma, lines: src ? src.split("\n").length : 0 };
  }, [src]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Paste Solidity" meta="static preview · not compiled">
        <label htmlFor="sol" className="sr-only">Solidity source</label>
        <textarea
          id="sol"
          value={src}
          onChange={(e) => setSrc(e.target.value)}
          spellCheck={false}
          placeholder={"pragma solidity ^0.8.24;\n\ncontract MyVault { ... }"}
          className="h-[420px] w-full resize-y border border-border bg-muted p-3 font-mono text-[12px] outline-hidden focus:border-foreground"
        />
      </Panel>
      <Panel title="Surface preview" meta={`${info.lines} lines`}>
        {info.lines === 0 ? (
          <p className="text-sm text-muted-foreground">Paste a contract to list its contracts, functions and access modifiers — the attack surface the policy would write handlers for.</p>
        ) : (
          <dl className="space-y-3 font-mono text-xs">
            <div><dt className="text-muted-foreground">pragma</dt><dd>{info.pragma ?? "—"}</dd></div>
            <div><dt className="text-muted-foreground">contracts</dt><dd>{info.contractsFound.join(", ") || "—"}</dd></div>
            <div>
              <dt className="text-muted-foreground">functions ({info.fns.length})</dt>
              <dd>
                <ul className="mt-1 divide-y divide-border border border-border">
                  {info.fns.map((f, i) => (
                    <li key={`${f.name}-${i}`} className="flex justify-between gap-2 p-1.5">
                      <span>{f.name}()</span>
                      <span className="truncate text-muted-foreground">{f.mods}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        )}
      </Panel>
    </div>
  );
}
