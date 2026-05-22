import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { formatKrwKorean } from "../lib/format";

export interface TimelineDataPoint {
  year: number;
  investment: number;
  capital: number;
  annualDividend: number;
}

interface TimelineChartProps {
  data: TimelineDataPoint[];
  minHeight?: number;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string | number;
}) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#161B22]/95 px-4 py-3 shadow-2xl backdrop-blur-xl">
      <p className="mb-2 text-sm font-semibold text-white">{label}년차</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 py-0.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-gray-400">{entry.name}:</span>
          <span className="text-xs font-medium text-white">
            {formatKrwKorean(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function TimelineChart({
  data,
  minHeight = 360,
}: TimelineChartProps) {
  const maxValue = useMemo(() => {
    if (data.length === 0) return 0;
    return Math.max(...data.map((d) => Math.max(d.capital, d.investment)));
  }, [data]);

  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center rounded-xl border border-white/5 bg-[#161B22]/50"
        style={{ minHeight }}
      >
        <p className="text-sm text-gray-500">데이터를 입력하면 차트가 표시됩니다</p>
      </div>
    );
  }

  const formatYAxis = (value: number) => {
    if (value >= 100_000_000) return `${Math.round(value / 100_000_000)}억`;
    if (value >= 10_000) return `${Math.round(value / 10_000)}만`;
    return String(value);
  };

  return (
    <div className="w-full" style={{ minHeight }}>
      <ResponsiveContainer width="100%" height={minHeight}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="gradientCapital" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient
              id="gradientInvestment"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gradientDividend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="year"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickLine={false}
            tickFormatter={(v) => `${v}년`}
          />
          <YAxis
            tick={{ fill: "#9CA3AF", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatYAxis}
            width={55}
            domain={[0, maxValue * 1.1]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: "12px" }}
            formatter={(value: string) => (
              <span className="text-xs text-gray-300">{value}</span>
            )}
          />
          <Area
            type="monotone"
            dataKey="capital"
            name="총 자산"
            stroke="#10B981"
            strokeWidth={2.5}
            fill="url(#gradientCapital)"
            dot={false}
            activeDot={{
              r: 5,
              fill: "#10B981",
              stroke: "#0D1117",
              strokeWidth: 2,
            }}
          />
          <Area
            type="monotone"
            dataKey="investment"
            name="투자원금"
            stroke="#8B5CF6"
            strokeWidth={2}
            fill="url(#gradientInvestment)"
            dot={false}
            activeDot={{
              r: 4,
              fill: "#8B5CF6",
              stroke: "#0D1117",
              strokeWidth: 2,
            }}
          />
          <Area
            type="monotone"
            dataKey="annualDividend"
            name="연간 배당금"
            stroke="#F59E0B"
            strokeWidth={1.5}
            fill="url(#gradientDividend)"
            dot={false}
            activeDot={{
              r: 4,
              fill: "#F59E0B",
              stroke: "#0D1117",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
