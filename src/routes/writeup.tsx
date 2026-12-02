import { createFileRoute } from "@tanstack/react-router";
import { Panel } from "../components/Panel";

export const Route = createFileRoute("/writeup")({
  head: () => ({
    meta: [
      { title: "Writeup & Platforms Used — InvariantGym" },
      { name: "description", content: "Engineering writeup: the first-compile bottleneck, static and White Circle anti-gaming, and the train/held-out split." },
      { property: "og:title", content: "Writeup & Platforms Used — InvariantGym" },
      { property: "og:description", content: "Why first-try compile is the bottleneck and how reward hacking is blocked." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Writeup,
});

const platforms = [
  { name: "Halo 1.3.0", use: "RL environment runtime: episode orchestration, sandboxed forge / gambit execution, reward plumbing." },
  { name: "White Circle", use: "Policy layer scoring each submitted suite against 4 hollow-test-suite policies; a flag zeroes reward." },
  { name: "Hugging Face", use: "Base checkpoint (Gemma 4 26B-A4B) hosting, dataset of procedural families, training artefacts." },
  { name: "OpenRouter", use: "Reference model rollouts (ref2_sonnet55, ref2_dsv4pro) for baselines and SFT trace collection." },
  { name: "Lovable", use: "This public showcase site." },
];

function Writeup() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <article className="space-y-8 border border-border bg-card p-6 text-[15px] leading-relaxed sm:p-8">
        <header>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Engineering writeup</p>
          <h2 className="mt-1 text-2xl font-bold">Teaching a small model to write invariants that bite</h2>
        </header>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">1. The bottleneck is compiling, not reasoning</h3>
          <p>
            The base Gemma model compiles on its first try in only <strong className="font-mono text-fail">18.8%</strong> of episodes,
            and recovers from a compile error just 28.9% of the time. Yet when its suite does pass, it kills{" "}
            <strong className="font-mono">90.1%</strong> of mutants — close to the 98.1% of the strongest reference. The model already
            knows <em>what</em> to assert; it fails on Foundry plumbing: cheatcode signatures, import paths, handler and ghost-variable
            wiring.
          </p>
          <p>
            Pass rate is bounded by compile success, so every point of first-try compile turns almost directly into reward. That is why
            the SFT stage trains on repaired, compiling traces and GRPO adds a reward term for fewer turns.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">2. Anti-gaming: static checks, then White Circle</h3>
          <p>
            Mutant kill rate is easy to game: a suite that reverts on every call or asserts something unrelated to state can look like it
            "kills" mutants. Two layers block this:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Static gate</strong> — the suite must run cleanly on the original contract, target the system under test, and pass a solc AST scan for banned patterns before any mutant is run.</li>
            <li><strong>White Circle policies</strong> — four hollow-suite checks (tautological asserts, no-op handlers, swallowed reverts, excluded targets). A good suite clears 0/4 in 0.62s; a deliberately hollow one is flagged 4/4 in 0.73s.</li>
          </ul>
          <p>Any flag sets reward to zero, so kill rate counts only for suites that actually exercise the contract.</p>
        </section>

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">3. Generalisation split</h3>
          <p>
            Training uses <strong className="font-mono">10</strong> procedural contract families. Evaluation uses <strong className="font-mono">4</strong>{" "}
            held-out families the model never sees, plus a <code className="font-mono text-sm">real_bugs</code> set drawn from audited
            protocol bugs. ShareVault (ERC-4626 rounding) and AccessRegistry (2-step ownable, fee cap, pause) are both shown on the Inspector tab.
          </p>
          <pre className="overflow-x-auto border border-border bg-muted p-3 font-mono text-xs">{`train      : 10 procedural families
held-out   :  4 procedural families
real_bugs  :  audited protocol bug reproductions
reward     :  kill_rate · pass · (1 - turn_penalty) · ¬flagged`}</pre>
        </section>
      </article>

      <aside>
        <Panel title="Platforms used" meta="disclosure">
          <ul className="divide-y divide-border">
            {platforms.map((p) => (
              <li key={p.name} className="py-3 first:pt-0 last:pb-0">
                <div className="font-mono text-sm font-medium">{p.name}</div>
                <p className="mt-0.5 text-xs text-muted-foreground">{p.use}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </aside>
    </div>
  );
}
