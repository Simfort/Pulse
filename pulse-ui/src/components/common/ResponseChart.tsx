
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ResponsePoint {
  time: string;
  latency: number;
  statusCode: number;
}

interface ResponseChartProps {
  data: ResponsePoint[];
  isLoading?: boolean;
}

export function ResponseChart({
  data,
  isLoading = false,
}: ResponseChartProps) {
  return (
    <div className="h-62.5 w-full">
      {isLoading ? (
        <div className="flex h-full items-center justify-center text-sm text-[#A49B8F]">
          Loading response history...
        </div>
      ) : data.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
          <p className="text-sm text-[#A49B8F]">
            No response data yet
          </p>

          <p className="text-xs text-[#716B63]">
            Historical checks will appear here.
          </p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="responseGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#D5A15C"
                  stopOpacity={0.2}
                />

                <stop
                  offset="95%"
                  stopColor="#D5A15C"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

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
              tickLine={false}
              axisLine={false}
              minTickGap={25}
            />

            <YAxis
              tick={{
                fill: "#716B63",
                fontSize: 11,
              }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value} ms`}
            />

            <Tooltip
              contentStyle={{
                background: "#22201D",
                border: "1px solid #37332E",
                borderRadius: 8,
                color: "#EAE4DA",
                fontSize: 12,
              }}
              labelStyle={{
                color: "#A49B8F",
              }}
              formatter={(value) => [
                `${Number(value).toFixed(2)} ms`,
                "Response time",
              ]}
            />

            <Area
              type="monotone"
              dataKey="latency"
              stroke="#D5A15C"
              strokeWidth={2}
              fill="url(#responseGradient)"
              activeDot={{
                r: 5,
                fill: "#D5A15C",
                stroke: "#22201D",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
