import { Link } from "@tanstack/react-router";
import { useInvariantGymData } from "../lib/ig-data";

export function SiteHeader() {
  const { data, status } = useInvariantGymData();
  const n = data.contracts.length || 278;
  const tabs = [
    { to: "/", label: "Report", short: "Report" },
    { to: "/explorer", label: `Explorer (${n})`, short: "Explorer" },
    { to: "/diffs", label: "Suite Diffs", short: "Diffs" },
    { to: "/reproduce", label: "Reproduce & Stack", short: "Stack" },
  ] as const;
  const ext = "shrink-0 select-none font-mono text-[13px] font-medium text-ink-2 md:text-[14.5px] hover:text-foreground";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:flex md:items-center md:justify-between md:h-16 md:gap-4">
        <div className="flex items-center justify-between gap-2 py-2 md:py-0">
          <div className="flex min-w-0 items-center gap-2">
            <Link to="/" className="text-lg font-bold sm:text-[18px] tracking-[-0.03em]">InvariantGym</Link>
            <span className="hidden border border-border bg-secondary px-1.5 py-0.5 font-mono text-[11.5px] sm:text-[13px] text-ink-2 sm:inline">HALO · ft-gemma</span>
            <span className="hidden font-mono text-[11.5px] sm:text-[13px] text-muted-foreground lg:inline">
              {status === "live" ? "data: live" : status === "error" ? "data: embedded" : "data: loading…"}
            </span>
          </div>
          <div className="flex items-center gap-3 md:hidden">
            <a href={data.meta.writeupSpace} target="_blank" rel="noopener noreferrer" className={ext}>Writeup ↗</a>
            <a href={data.meta.forkRepo} target="_blank" rel="noopener noreferrer" className={ext}>Fork ↗</a>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <nav className="grid w-full grid-cols-4 md:flex md:w-auto">
            {tabs.map((t) => (
              <Link
                key={t.to}
                to={t.to}
                activeOptions={{ exact: true }}
                className="min-w-0 select-none border-b-2 border-transparent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground px-1 py-2 text-center text-sm font-medium text-ink-2 hover:text-foreground md:px-3.5 md:py-2 md:text-[15px]"
                activeProps={{ className: "!border-foreground !text-foreground font-medium" }}
              >
                <span className="md:hidden">{t.short}</span>
                <span className="hidden md:inline">{t.label}</span>
              </Link>
            ))}
          </nav>
          <span className="mx-1 hidden h-4 w-px shrink-0 bg-border md:block" />
          <a href={data.meta.writeupSpace} target="_blank" rel="noopener noreferrer" className={`${ext} hidden px-2 py-1.5 md:inline`}>Writeup Space ↗</a>
          <a href={data.meta.forkRepo} target="_blank" rel="noopener noreferrer" className={`${ext} hidden px-2 py-1.5 md:inline`}>GitHub Fork ↗</a>
        </div>
      </div>
    </header>
  );
}
