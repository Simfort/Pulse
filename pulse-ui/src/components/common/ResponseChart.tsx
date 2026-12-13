
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { time: "00:00", response: 120 },
  { time: "04:00", response: 145 },
  { time: "08:00", response: 110 },
  { time: "12:00", response: 180 },
  { time: "16:00", response: 135 },
  { time: "20:00", response: 125 },
  { time: "24:00", response: 140 },
];

export function ResponseChart() {
  return (
    <div className="h-62.5 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D5A15C" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#D5A15C" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="#37332E"
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="time"
            stroke="#716B63"
            tickLine={false}
            axisLine={false}
            fontSize={11}
          />

          <YAxis
            stroke="#716B63"
            tickLine={false}
            axisLine={false}
            fontSize={11}
            unit=" ms"
          />

          <Tooltip
            contentStyle={{
              background: "#22201D",
              border: "1px solid #37332E",
              borderRadius: 8,
              color: "#EAE4DA",
              fontSize: 12,
            }}
          />

          <Area
            type="monotone"
            dataKey="response"
            stroke="#D5A15C"
            strokeWidth={2}
            fill="url(#responseGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
