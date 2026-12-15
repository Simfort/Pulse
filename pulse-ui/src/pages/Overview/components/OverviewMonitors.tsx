import { MonitorTable } from "../../../features/monitors/MonitorTable";

interface OverviewMonitorsProps {
  totalMonitors: number;
}

export function OverviewMonitors({
  totalMonitors,
}: OverviewMonitorsProps) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium">
          Monitors
        </h2>

        <span className="text-xs text-[#716B63]">
          {totalMonitors} configured
        </span>
      </div>

      <MonitorTable />
    </section>
  );
}
