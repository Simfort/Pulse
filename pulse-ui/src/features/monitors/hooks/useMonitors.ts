
import { useQuery } from "@tanstack/react-query";
import { monitorsApi } from "../api/monitors";

export function useMonitors() {
  return useQuery({
    queryKey: ["monitors"],
    queryFn: monitorsApi.getAll,
  });
}
