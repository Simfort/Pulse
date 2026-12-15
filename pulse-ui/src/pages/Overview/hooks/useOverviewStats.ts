import { useMemo } from "react";
import { useMonitors } from "../../../features/monitors/hooks/useMonitors";
import { useMonitorHistory } from "../../../features/monitors/hooks/useMonitorHistory";

export function useOverviewStats() {
  const monitorsQuery = useMonitors();

  const historyQuery = useMonitorHistory(
    undefined,
    true,
    30_000
  );

  const monitors = monitorsQuery.data?.data ?? [];
  const history = historyQuery.data?.data ?? [];

  const stats = useMemo(() => {
    const latestBySite = new Map<number, (typeof history)[number]>();

    for (const check of history) {
      if (!latestBySite.has(check.site_id)) {
        latestBySite.set(check.site_id, check);
      }
    }

    const latestChecks = Array.from(latestBySite.values());

    const operational = latestChecks.filter(
      (check) => check.is_up
    ).length;

    const down = latestChecks.filter(
      (check) => !check.is_up
    ).length;

    const averageLatency = history.length
      ? history.reduce((sum, check) => sum + check.latency, 0) /
        history.length
      : null;

    return {
      totalMonitors: monitors.length,
      operational,
      down,
      averageLatency,
    };
  }, [monitors, history]);

  const chartData = useMemo(
    () =>
      [...history].reverse().map((check) => ({
        time: new Date(check.created_at).toLocaleTimeString(),
        latency: check.latency,
        statusCode: check.status_code,
      })),
    [history]
  );

  return {
    monitorsQuery,
    historyQuery,
    stats,
    chartData,
  };
}
