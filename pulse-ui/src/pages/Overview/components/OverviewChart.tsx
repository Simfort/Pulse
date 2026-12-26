import { Activity } from "lucide-react";
import { ResponseChart } from "../../../components/common/ResponseChart";

import type { ResponsePoint } from "../../../components/common/ResponseChart";

interface OverviewChartProps {
  data: ResponsePoint[];
  isLoading: boolean;
  isError: boolean;
}

export function OverviewChart({
  data,
  isLoading,
  isError,
}: OverviewChartProps) {
  return (
    <section className="rounded-lg border border-[#37332E] bg-[#22201D] p-3 sm:p-4">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium">
            Response time
          </h2>

          <p className="mt-1 text-xs text-[#716B63]">
            Historical response time
          </p>
        </div>

        <Activity
          size={18}
          className="shrink-0 text-[#D5A15C]"
        />
      </div>

      {isError ? (
        <p className="py-10 text-center text-sm text-[#C9786D]">
          Failed to load monitoring history.
        </p>
      ) : (
        <ResponseChart
          data={data}
          isLoading={isLoading}
        />
      )}
    </section>
  );
}
