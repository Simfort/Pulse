
import { useQuery } from "@tanstack/react-query";
import { monitorsApi } from "../api/monitors";
import { useMonitoringSettings } from "./useMonitoringSettings";


export function useMonitorHistory(
  siteId?: number,
  enabled = true,
) {
  const { settings } = useMonitoringSettings();

  return useQuery({
    queryKey: ["monitor-history", siteId ?? "all"],

    queryFn: () => monitorsApi.getHistory(siteId),

    enabled,

    refetchInterval: settings.checkInterval * 1000,

    refetchIntervalInBackground: false,
  });
}
