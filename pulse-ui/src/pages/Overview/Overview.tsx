import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AddMonitorModal } from "../../features/monitors/AddMonitorModal";
import { monitorsApi } from "../../features/monitors/api/monitors";
import type { CreateSiteData } from "../../features/monitors/types";

import { useOverviewStats } from "./hooks/useOverviewStats";

import { OverviewHeader } from "./components/OverviewHeader";
import { OverviewStats } from "./components/OverviewStats";
import { OverviewChart } from "./components/OverviewChart";
import { OverviewMonitors } from "./components/OverviewMonitors";

export function Overview() {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    monitorsQuery,
    historyQuery,
    stats,
    chartData,
  } = useOverviewStats();

  const createMutation = useMutation({
    mutationFn: (data: CreateSiteData) =>
      monitorsApi.create(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["monitors"],
      });

      setIsModalOpen(false);
    },
  });

  if (monitorsQuery.isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#A49B8F]">
        Loading overview...
      </div>
    );
  }

  if (monitorsQuery.isError) {
    return (
      <div className="rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-5">
        <p className="font-medium text-[#C9786D]">
          Failed to load overview
        </p>

        <p className="mt-1 text-sm text-[#A49B8F]">
          {monitorsQuery.error instanceof Error
            ? monitorsQuery.error.message
            : "Unknown error"}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-350 space-y-5 sm:space-y-7">
      <OverviewHeader
        onAddMonitor={() => setIsModalOpen(true)}
      />

      {createMutation.isError && (
        <div className="rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-3 text-sm text-[#C9786D]">
          {createMutation.error instanceof Error
            ? createMutation.error.message
            : "Failed to create monitor"}
        </div>
      )}

      <OverviewStats
        {...stats}
        isLoading={historyQuery.isLoading}
      />

      <OverviewChart
        data={chartData}
        isLoading={historyQuery.isLoading}
        isError={historyQuery.isError}
      />

      <OverviewMonitors
        totalMonitors={stats.totalMonitors}
      />

      {isModalOpen && (
        <AddMonitorModal
          onClose={() => setIsModalOpen(false)}
          onSubmit={(data) => createMutation.mutate(data)}
          isPending={createMutation.isPending}
        />
      )}
    </div>
  );
}
