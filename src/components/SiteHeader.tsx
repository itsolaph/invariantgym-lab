import { Link } from "@tanstack/react-router";
import { useInvariantGymData } from "../lib/ig-data";

export function SiteHeader() {
  const { data, status } = useInvariantGymData();
  const n = data.contracts.length || 278;
  const tabs = [
    { to: "/", label: "Report" },
    { to: "/explorer", label: `Explorer (${n})` },
    { to: "/diffs", label: "Suite Diffs" },
    { to: "/reproduce", label: "Reproduce & Stack" },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="text-lg font-bold tracking-[-0.03em]">InvariantGym</Link>
          <span className="border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-ink-2">HALO · ft-gemma</span>
          <span className="font-mono text-[10px] text-muted-foreground" title="Data source">
            {status === "live" ? "data: live" : status === "error" ? "data: embedded" : "data: loading…"}
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          <nav className="flex shrink-0">
            {tabs.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                activeOptions={{ exact: true }}
                className="shrink-0 border-b-2 border-transparent px-3 py-1.5 text-sm text-ink-2 hover:text-foreground"
                activeProps={{ className: "!border-foreground !text-foreground font-medium" }}
              >
                {t.label}
              </Link>
            ))}
          </nav>
          <span className="mx-1 h-4 w-px shrink-0 bg-border" />
          <a href={data.meta.writeupSpace} target="_blank" rel="noreferrer" className="shrink-0 px-2 py-1.5 font-mono text-[11px] text-ink-2 hover:text-foreground">Writeup Space ↗</a>
          <a href={data.meta.forkRepo} target="_blank" rel="noreferrer" className="shrink-0 px-2 py-1.5 font-mono text-[11px] text-ink-2 hover:text-foreground">GitHub Fork ↗</a>
        </div>
      </div>
    </header>
  );
}
