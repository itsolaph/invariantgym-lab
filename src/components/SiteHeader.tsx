import { Link } from "@tanstack/react-router";

const tabs = [
  { to: "/", label: "01 Contract & Mutant Inspector" },
  { to: "/eval", label: "02 Eval & Retention" },
  { to: "/writeup", label: "03 Writeup & Platforms" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Technical report · v0.3</p>
            <h1 className="text-2xl font-bold sm:text-3xl">InvariantGym</h1>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            An RL environment where a small model writes Foundry invariant suites, rewarded by Gambit mutant kill rate and
            guarded by White Circle policies.
          </p>
        </div>
        <nav className="mt-6 flex gap-0 overflow-x-auto">
          {tabs.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              activeOptions={{ exact: true }}
              className="shrink-0 border border-b-0 border-transparent px-4 py-2 font-mono text-xs text-muted-foreground hover:text-foreground"
              activeProps={{ className: "!border-border bg-card !text-foreground -mb-px" }}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
