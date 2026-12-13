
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
  time: string;
  latency: number;
  statusCode: number;
}

interface MonitorResponseChartProps {
  data: CheckPoint[];
}

export function MonitorResponseChart({
  data,
}: MonitorResponseChartProps) {
  return (
    <section className="rounded-xl border border-[#37332E] bg-[#22201D] p-5">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-medium text-[#EAE4DA]">
            Response time
          </h2>
          <p className="mt-1 text-xs text-[#716B63]">
            Response latency during this session
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#A49B8F]">
          <span className="size-2 rounded-full bg-[#D5A15C]" />
          Latency (ms)
        </div>
      </div>

      {data.length < 2 ? (
        <div className="flex h-65 items-center justify-center text-sm text-[#716B63]">
          Collecting data... Waiting for more checks.
        </div>
      ) : (
        <div className="h-65 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#37332E"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="time"
                tick={{ fill: "#716B63", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                minTickGap={25}
              />

              <YAxis
                tick={{ fill: "#716B63", fontSize: 11 }}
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
                labelStyle={{ color: "#A49B8F" }}
                formatter={(value) => [
                  `${Number(value).toFixed(2)} ms`,
                  "Latency",
                ]}
              />

              <Line
                type="monotone"
                dataKey="latency"
                stroke="#D5A15C"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#D5A15C",
                  stroke: "#22201D",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="mt-4 border-t border-[#37332E] pt-3 text-xs text-[#716B63]">
        {data.length} checks collected
      </div>
    </section>
  );
}
