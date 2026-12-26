
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export interface CheckPoint {
  checkedAt: string;
  time: string;
  latency: number;
  statusCode: number;
}

interface MonitorResponseChartProps {
  data: CheckPoint[];
  isLoading?: boolean;
  isError?: boolean;
}

export function MonitorResponseChart({
  data,
  isLoading = false,
  isError = false,
}: MonitorResponseChartProps) {
  const latencies = data.map((point) => point.latency);

  const averageLatency =
    latencies.length > 0
      ? latencies.reduce((sum, value) => sum + value, 0) /
        latencies.length
      : 0;

  const minLatency =
    latencies.length > 0 ? Math.min(...latencies) : 0;

  const maxLatency =
    latencies.length > 0 ? Math.max(...latencies) : 0;

  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D] p-5">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-medium text-[#EAE4DA]">
            Response time
          </h2>

          <p className="mt-1 text-xs text-[#716B63]">
            Historical response latency
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#A49B8F]">
          <span className="size-2 rounded-full bg-[#D5A15C]" />
          Latency (ms)
        </div>
      </div>

      {/* Chart */}
      {isLoading ? (
        <div className="flex h-65 items-center justify-center text-sm text-[#A49B8F]">
          Loading history...
        </div>
      ) : isError ? (
        <div className="flex h-65 items-center justify-center text-sm text-[#C9786D]">
          Failed to load monitoring history.
        </div>
      ) : data.length === 0 ? (
        <div className="flex h-65 flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm text-[#A49B8F]">
            No monitoring data yet
          </p>

          <p className="text-xs text-[#716B63]">
            Historical checks will appear here.
          </p>
        </div>
      ) : (
        <div className="h-65 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 10,
                right: 10,
                left: -20,
                bottom: 0,
              }}
            >
              <CartesianGrid
                stroke="#37332E"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                tick={{
                  fill: "#716B63",
                  fontSize: 11,
                }}
                axisLine={false}
                tickLine={false}
                minTickGap={25}
              />

              <YAxis
                tick={{
                  fill: "#716B63",
                  fontSize: 11,
                }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value} ms`}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#2C2925",
                  border: "1px solid #37332E",
                  borderRadius: "8px",
                  color: "#EAE4DA",
                }}
                labelStyle={{
                  color: "#A49B8F",
                }}
                formatter={(value, name, props) => {
                  if (name === "latency") {
                    return [
                      `${Number(value).toFixed(2)} ms`,
                      "Latency",
                    ];
                  }

                  return [value, name];
                }}
                labelFormatter={(_, payload) => {
                  const point = payload?.[0]?.payload as
                    | CheckPoint
                    | undefined;

                  if (!point) return "";

                  return new Date(
                    point.checkedAt
                  ).toLocaleString();
                }}
              />

              <Line
                type="monotone"
                dataKey="latency"
                stroke="#D5A15C"
                strokeWidth={2}
                dot={{
                  r: 3,
                  fill: "#D5A15C",
                  strokeWidth: 0,
                }}
                activeDot={{
                  r: 5,
                  fill: "#D5A15C",
                  stroke: "#22201D",
                  strokeWidth: 2,
                }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Statistics */}
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#37332E] pt-4">
        <div>
          <p className="text-xs text-[#716B63]">
            Average
          </p>

          <p className="mt-1 text-sm font-medium text-[#EAE4DA]">
            {data.length > 0
              ? `${averageLatency.toFixed(2)} ms`
              : "—"}
          </p>
        </div>

        <div>
          <p className="text-xs text-[#716B63]">
            Minimum
          </p>

          <p className="mt-1 text-sm font-medium text-[#8EAA86]">
            {data.length > 0
              ? `${minLatency.toFixed(2)} ms`
              : "—"}
          </p>
        </div>

        <div>
          <p className="text-xs text-[#716B63]">
            Maximum
          </p>

          <p className="mt-1 text-sm font-medium text-[#C9786D]">
            {data.length > 0
              ? `${maxLatency.toFixed(2)} ms`
              : "—"}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between text-xs text-[#716B63]">
        <span>{data.length} checks collected</span>
        <span>Last {data.length} checks</span>
      </div>
    </section>
  );
}
