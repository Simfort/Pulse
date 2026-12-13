
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Activity, Plus } from "lucide-react";

import { StatCard } from "../components/common/StatCard";
import { ResponseChart } from "../components/common/ResponseChart";
import { MonitorTable } from "../features/monitors/MonitorTable";
import { AddMonitorModal } from "../features/monitors/AddMonitorModal";
import { monitorsApi } from "../features/monitors/api/monitors";
import { useMonitors } from "../features/monitors/hooks/useMonitors";
import type { CreateSiteData } from "../features/monitors/types";

export function Overview() {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError, error } = useMonitors();

  const createMutation = useMutation({
    mutationFn: (data: CreateSiteData) => monitorsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["monitors"] });
      setIsModalOpen(false);
    },
  });

  const monitors = data?.data ?? [];
  const totalMonitors = monitors.length;

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#A49B8F]">
        Loading overview...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-5">
        <p className="font-medium text-[#C9786D]">
          Failed to load overview
        </p>
        <p className="mt-1 text-sm text-[#A49B8F]">
          {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-350 space-y-5 sm:space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold sm:text-2xl">Overview</h1>
          <p className="mt-1 text-sm text-[#A49B8F]">
            Monitor your infrastructure.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D5A15C] px-3 py-2.5 text-sm font-medium text-[#191816] transition-colors hover:bg-[#E2B574] sm:w-auto"
        >
          <Plus size={16} />
          Add monitor
        </button>
      </header>

      {createMutation.isError && (
        <div className="rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-3 text-sm text-[#C9786D]">
          {createMutation.error.message}
        </div>
      )}

      <section className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total monitors"
          value={String(totalMonitors)}
          description="Configured monitors"
        />

        <StatCard
          label="Operational"
          value="—"
          description="Monitoring not implemented"
          accent="#8EAA86"
        />

        <StatCard
          label="Down"
          value="—"
          description="Monitoring not implemented"
          accent="#C9786D"
        />

        <StatCard
          label="Avg. response"
          value="—"
          description="No measurements yet"
          accent="#D5A15C"
        />
      </section>

      <section className="rounded-lg border border-[#37332E] bg-[#22201D] p-3 sm:p-4">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-medium">Response time</h2>
            <p className="mt-1 text-xs text-[#716B63]">
              Historical response time
            </p>
          </div>

          <Activity size={18} className="shrink-0 text-[#D5A15C]" />
        </div>

        <ResponseChart />
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium">Monitors</h2>

          <span className="text-xs text-[#716B63]">
            {totalMonitors} configured
          </span>
        </div>

        <MonitorTable />
      </section>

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
