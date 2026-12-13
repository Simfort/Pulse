
import { Link } from "react-router";
import { Globe, ArrowUpRight } from "lucide-react";

import { useMonitors } from "./hooks/useMonitors";

export function MonitorTable() {
  const { data, isLoading, isError } = useMonitors();

  const monitors = data?.data ?? [];

  if (isLoading) {
    return (
      <div className="rounded-lg border border-[#37332E] bg-[#22201D] p-8 text-center text-sm text-[#A49B8F]">
        Loading monitors...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-[#C9786D]/30 bg-[#C9786D]/10 p-5 text-sm text-[#C9786D]">
        Failed to load monitors.
      </div>
    );
  }

  if (monitors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-[#37332E] bg-[#22201D] py-12">
        <Globe size={28} className="text-[#716B63]" />

        <p className="mt-3 text-sm font-medium text-[#EAE4DA]">
          No monitors yet
        </p>

        <p className="mt-1 text-xs text-[#A49B8F]">
          Add your first website or API endpoint.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#37332E]">
      <table className="w-full text-left">
        <thead className="bg-[#22201D]">
          <tr className="text-[11px] uppercase tracking-wider text-[#716B63]">
            <th className="px-4 py-3 font-medium">Monitor</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Details</th>
          </tr>
        </thead>

        <tbody>
          {monitors.map((monitor) => (
            <tr
              key={monitor.id}
              className="border-t border-[#37332E] transition-colors hover:bg-[#22201D]/70"
            >
              <td className="px-4 py-3">
                <Link
                  to={`/monitors/${monitor.id}`}
                  className="group flex items-center gap-3"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#2C2925]">
                    <Globe size={17} className="text-[#D5A15C]" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#EAE4DA] transition-colors group-hover:text-[#D5A15C]">
                      {monitor.title}
                    </p>

                    <p className="mt-1 truncate font-mono text-xs text-[#716B63]">
                      {monitor.url}
                    </p>
                  </div>
                </Link>
              </td>

              <td className="px-4 py-3">
                <span className="text-xs text-[#A49B8F]">
                  Not checked
                </span>
              </td>

              <td className="px-4 py-3 text-right">
                <Link
                  to={`/monitors/${monitor.id}`}
                  className="inline-flex items-center gap-1 text-xs text-[#A49B8F] transition hover:text-[#D5A15C]"
                >
                  Details
                  <ArrowUpRight size={14} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
