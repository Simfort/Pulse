
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  Globe,
  RefreshCw,
  Pause,
  Play,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import { monitorsApi } from "../features/monitors/api/monitors";
import { useMonitorHistory } from "../features/monitors/hooks/useMonitorHistory";
import { MetricCard } from "../features/monitors/components/MetricCard";
import { MonitorResponseChart } from "../features/monitors/components/MonitorResponseChart";
import { MonitorInformation } from "../features/monitors/components/MonitorInformation";

export function MonitorDetails() {
  const { id } = useParams();
  const monitorId = Number(id);

  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  // Monitor information
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["monitor", monitorId],
    queryFn: () => monitorsApi.getById(monitorId),
    enabled: Number.isInteger(monitorId) && monitorId > 0,
    refetchInterval: isAutoRefresh ? 30_000 : false,
    refetchIntervalInBackground: false,
  });

  const monitor = data?.data?.monitor;
  const site = data?.data?.site;

  // Monitor history
  const {
    data: historyData,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
  } = useMonitorHistory(
    monitorId,
    Number.isInteger(monitorId) && monitorId > 0,
    isAutoRefresh ? 30_000 : false
  );

  const history = historyData?.data ?? [];

  // Invalid ID
  if (!Number.isInteger(monitorId) || monitorId <= 0) {
    return (
      <div className="text-red-400">
        Invalid monitor ID.
      </div>
    );
  }

  // Loading
  if (isLoading) {
    return (
      <div className="text-[#A49B8F]">
        Loading monitor...
      </div>
    );
  }

  // Error
  if (isError && !data) {
    return (
      <div className="space-y-4">
        <p className="text-red-400">
          {error instanceof Error
            ? error.message
            : "Failed to load monitor"}
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg bg-[#D5A15C] px-4 py-2 text-[#191816]"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!site || !monitor) return null;

  const isUp =
    monitor.status_code >= 200 &&
    monitor.status_code < 400;

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Link
            to="/monitors"
            className="flex items-center gap-2 text-sm text-[#A49B8F] hover:text-[#EAE4DA]"
          >
            <ArrowLeft size={16} />
            Back to monitors
          </Link>

          <div>
            <h1 className="text-2xl font-semibold text-[#EAE4DA]">
              {site.title}
            </h1>

            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 flex items-center gap-2 text-sm text-[#A49B8F] hover:text-[#D5A15C]"
            >
              <Globe size={14} />
              {site.url}
            </a>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAutoRefresh((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg border border-[#37332E] bg-[#22201D] px-4 py-2 text-sm text-[#EAE4DA] transition hover:bg-[#2C2925]"
          >
            {isAutoRefresh ? (
              <>
                <Pause size={16} />
                Pause
              </>
            ) : (
              <>
                <Play size={16} />
                Auto refresh
              </>
            )}
          </button>

          <button
            onClick={() => {
              refetch();
            }}
            disabled={isFetching}
            className="flex items-center gap-2 rounded-lg bg-[#D5A15C] px-4 py-2 text-sm font-medium text-[#191816] transition hover:bg-[#E2B574] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={isFetching ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* Status */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm ${
            isUp
              ? "bg-[#8EAA86]/10 text-[#8EAA86]"
              : "bg-[#C9786D]/10 text-[#C9786D]"
          }`}
        >
          {isUp ? (
            <CheckCircle2 size={16} />
          ) : (
            <XCircle size={16} />
          )}

          {isUp ? "Operational" : "Unavailable"}
        </div>

        <span className="text-sm text-[#716B63]">
          {isAutoRefresh
            ? "Automatic refresh every 30 seconds"
            : "Automatic refresh paused"}
        </span>
      </div>

      {/* Latest check */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#EAE4DA]">
          Latest check
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Response time"
            value={`${monitor.latency.toFixed(2)} ms`}
            description="Latest response latency"
            icon={RefreshCw}
          />

          <MetricCard
            label="Status code"
            value={String(monitor.status_code)}
            description="HTTP response status"
            icon={Globe}
          />

          <MetricCard
            label="Response size"
            value={`${(monitor.bytes_length / 1024).toFixed(2)} KB`}
            description="Downloaded response body"
            icon={Globe}
          />

          <MetricCard
            label="Last checked"
            value={new Date(monitor.start_time).toLocaleTimeString()}
            description="Time of latest check"
            icon={RefreshCw}
          />
        </div>
      </section>

      {/* History chart */}
      <section className="space-y-3">
        {isHistoryError && (
          <p className="text-sm text-red-400">
            Failed to load monitor history.
          </p>
        )}

        <MonitorResponseChart
          data={history.map((item) => ({
            checkedAt: item.created_at,
            time: new Date(item.created_at).toLocaleTimeString(),
            latency: item.latency,
            statusCode: item.status_code,
          }))}
          isLoading={isHistoryLoading}
          isError={isHistoryError}
        />

        {!isHistoryLoading && history.length === 0 && !isHistoryError && (
          <p className="text-sm text-[#A49B8F]">
            No monitoring history yet.
          </p>
        )}
      </section>

      {/* Monitor information */}
      <MonitorInformation
        site={site}
        monitor={monitor}
      />
    </div>
  );
}
