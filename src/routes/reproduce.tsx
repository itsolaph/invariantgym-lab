import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CopyButton, Panel } from "../components/ig-ui";
import { useInvariantGymData } from "../lib/ig-data";
import { promptSavings } from "../lib/ig-explorer";

export const Route = createFileRoute("/reproduce")({
  head: () => ({
    meta: [
      { title: "Reproduce & Stack — InvariantGym Lab" },
      { name: "description", content: "Replay commands, prompt-overhead calculator, honest limitations and the platforms used for the InvariantGym Halo entry." },
      { property: "og:title", content: "Reproduce & Stack — InvariantGym Lab" },
      { property: "og:description", content: "Exact eval commands, limitations and platform disclosure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reproduce,
});

const CMDS = [
  ["Base · seed 0", "eval.sh --model base --seed 0 --out results/base_s0"],
  ["Tuned · seed 0", "eval.sh --model tuned --seed 0 --out results/tuned_s0"],
  ["Prompted base · seed 0", "eval.sh --model base --system-extra prompts/strong_baseline.md --seed 0 --out results/prompted_s0"],
  ["Stage E fresh · seed 0", "eval.sh --model tuned --fresh 9200:9250 --seed 0 --out results/stageE_s0"],
  ["Retrain Step 2", "bash competition/invariantgym/scripts/train_e2.sh"],
] as const;

function Reproduce() {
  const { data } = useInvariantGymData();
  const m = data.meta;
  const [calls, setCalls] = useState(10_000);
  const [price, setPrice] = useState(0.5);
  const sv = promptSavings(calls, price, m.promptTokensSaved);
  const platforms: [string, string, string][] = [
    ["Team Lead", m.teamLead, "https://github.com/itsolaph/halo/tree/work"],
    ["Halo 1.3.0", "Competition harness and ft-gemma track tooling", "https://github.com/whitecircle/halo"],
    ["White Circle", "4-policy hollow-test audit as an RL reward guard + 25 SMPO clean-vs-hollow pairs", "https://whitecircle.ai"],
    ["Nebius AI Cloud & Token Factory", "H200 SMPO training, Gate 1, Qwen3-30B-A3B / DeepSeek probes", "https://nebius.com"],
    ["OpenRouter", "Qwen3-Coder teacher rollouts, calibration suites, thinking probe", "https://openrouter.ai"],
    ["Hugging Face", "Jobs, Hub adapter + dataset hosting, static Writeup Space", "https://huggingface.co/spaces/olaphlol/invariantgym-writeup"],
    ["Lovable", "This public interactive mutation-kill & trajectory explorer workbench", "https://lovable.dev"],
  ];
  const links: [string, string][] = [
    ["Writeup Space", m.writeupSpace],
    ["Adapter", m.adapterRepo],
    ["Dataset", m.datasetRepo],
    ["Public Fork", m.forkRepo],
    ["X Post", m.xPost],
  ];
  return (
    <div className="space-y-6 sm:space-y-10">
      <h1 className="text-2xl font-bold">Reproduce & stack</h1>
      <Panel title="Exact replay commands" meta="run from the fork root">
        <ul className="space-y-2">
          {CMDS.map(([l, c]) => (
            <li key={c} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border border-border bg-secondary p-2">
              <div className="min-w-0">
                <div className="text-[11.5px] sm:text-[13px] text-muted-foreground">{l}</div>
                <code className="block overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-sm">$ {c}</code>
              </div>
              <CopyButton text={c} />
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Prompt-overhead calculator" meta={`${m.promptTokensSaved.toLocaleString()} tok/call saved`}>
          <div className="space-y-4">
            <label className="block select-none">
              <span className="flex justify-between text-sm sm:text-[15px]"><span>Test-generation calls / month</span><b className="font-mono tabular">{calls.toLocaleString()}</b></span>
              <input type="range" min={100} max={100_000} step={100} value={calls} onChange={(e) => setCalls(Number(e.target.value))} className="mt-2 w-full accent-foreground" />
            </label>
            <label className="block select-none">
              <span className="flex justify-between text-sm sm:text-[15px]"><span>Input price per 1M tokens</span><b className="font-mono tabular">${price.toFixed(2)}</b></span>
              <input type="range" min={0.05} max={2} step={0.05} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="mt-2 w-full accent-foreground" />
            </label>
            <div className="grid grid-cols-2 border-l border-t border-border font-mono tabular">
              <div className="border-b border-r border-border p-3"><div className="text-[11.5px] sm:text-[13px] uppercase text-muted-foreground">input tokens eliminated / mo</div><div className="text-xl font-semibold">{sv.tokens.toLocaleString()}</div></div>
              <div className="border-b border-r border-border p-3"><div className="text-[11.5px] sm:text-[13px] uppercase text-muted-foreground">input cost saved / mo</div><div className="text-xl font-semibold">${sv.usd.toFixed(2)}</div></div>
            </div>
            <p className="text-xs sm:text-sm text-ink-2">e2_ep1 drops the 1,757-token strong system prompt and still kills <b className="text-pass">+5.6 pp</b> more mutants than the prompted base on Stage E (CI [+0.28, +10.78], p=0.0432).</p>
          </div>
        </Panel>
        <Panel title="Honest limitations & negative results">
          <ul className="list-disc space-y-2 pl-4 text-sm sm:text-[15px] leading-relaxed">
            <li>On 75 real third-party files, DeepSeek V4 Pro reaches <b>20.5%</b> vs e2_ep1's <b>11.3%</b> (+9.3 pp, CI [+1.3, +17.9]).</li>
            <li><b>44 of 84</b> Stage F files (43 of 75 third-party) have zero kills from every Gemma arm.</li>
            <li>e2_ep1 vs prompted base on real files is +3.99 pp, CI [−0.36, +8.45], p=0.085: unresolved.</li>
            <li>Thinking on regresses IFEval by <b>−22 pp</b> and GSM8K by −21 pp; serve with thinking off.</li>
            <li>The strong prompt still leads on fixed_point (68.2% vs 58.1%).</li>
            <li>The submitted adapter is the lowest of the four Step-2 retrains.</li>
            <li>Negative results: GRPO alone didn't help; teacher SFT cost −20 pp; a second self-distill round cost −3.3 pp.</li>
          </ul>
        </Panel>
      </div>

      <Panel title="Platforms used" meta={`total compute ~$${m.totalSpendUsd}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm sm:text-[15px]">
            <tbody>
              {platforms.map(([n, r, href]) => (
                <tr key={n}>
                  <td className="w-56 border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4 align-top font-semibold">
                    <a href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{n}</a>
                  </td>
                  <td className="border-b border-border py-2 pr-3 sm:py-3.5 sm:pr-4 text-ink-2">{r}</td>
                  <td className="border-b border-border py-2 text-right"><a href={href} target="_blank" rel="noopener noreferrer" className="select-none font-mono text-xs sm:text-sm underline underline-offset-2">open ↗</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {links.map(([l, u]) => (
            <a key={l} href={u} target="_blank" rel="noopener noreferrer" className="select-none border border-border bg-secondary px-2.5 py-1 font-mono text-xs sm:text-sm hover:border-foreground">{l} ↗</a>
          ))}
        </div>
      </Panel>
    </div>
  );
}
