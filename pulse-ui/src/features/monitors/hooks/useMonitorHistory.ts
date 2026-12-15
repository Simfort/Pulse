// hooks/useMonitorHistory.ts

import { useQuery } from "@tanstack/react-query";
import { monitorsApi } from "../api/monitors";

export function useMonitorHistory(
  siteId?: number,
  enabled = true,
  refetchInterval: number | false = false,
) {
  return useQuery({
    queryKey: ["monitor-history", siteId ?? "all"],
    queryFn: () => monitorsApi.getHistory(siteId),
    enabled,
    refetchInterval,
    refetchIntervalInBackground: false,
  });
}
