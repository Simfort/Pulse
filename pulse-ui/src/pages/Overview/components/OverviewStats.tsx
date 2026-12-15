import { StatCard } from "../../../components/common/StatCard";

interface OverviewStatsProps {
  totalMonitors: number;
  operational: number;
  down: number;
  averageLatency: number | null;
  isLoading: boolean;
}

export function OverviewStats({
  totalMonitors,
  operational,
  down,
  averageLatency,
  isLoading,
}: OverviewStatsProps) {
  return (
    <section className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total monitors"
        value={String(totalMonitors)}
        description="Configured monitors"
      />

      <StatCard
        label="Operational"
        value={isLoading ? "..." : String(operational)}
        description="Latest successful checks"
        accent="#8EAA86"
      />

      <StatCard
        label="Down"
        value={isLoading ? "..." : String(down)}
        description="Latest failed checks"
        accent="#C9786D"
      />

      <StatCard
        label="Avg. response"
        value={
          isLoading
            ? "..."
            : averageLatency !== null
              ? `${averageLatency.toFixed(2)} ms`
              : "—"
        }
        description="Average of recent checks"
        accent="#D5A15C"
      />
    </section>
  );
}
