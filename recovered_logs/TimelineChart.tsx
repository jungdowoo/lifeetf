"import React, { useMemo } from "react";
import { formatKrw, formatKrwKorean } from "../lib/format";

interface YearData {
  year: number;
  label: string;
  totalInvested: number;
  totalShares: number;
  annualDividend: number;
  monthlyDividend: number;
  cumulativeDividend: number;
}

interface TimelineChartProps {
  data: YearData[];
  highlightColor?: string;
}

export { type YearData };

/**
 * 순수 SVG 기반 연도별 배당금 성장 막대 차트
 * - 외부 라이브러리 없음 (번들 최적화)
 * - 호버 툴팁 + 모바일 터치 지원
 */
export const TimelineChart: React.FC<TimelineChartProps> = ({
  data,
  highlightColor = "#10B981",
}) => {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);

  const maxDividend = useMemo(
    () => Math.max(...data.map((d) => d.annualDividend), 1),
    [data]
  );

  const chartWidth = 600;
  const chartHeight = 180;
  const barGap = 8;
  const barWidth = data.length > 0
    ? Math.max(16, (chartWidth - barGap * (data.length + 1)) / data.length)
    : 32;

  return (
    <div className="space-y-3">
      {/* SVG Chart */}
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`}
          className="w-full min-w-[320px]"
          style={{ height: "auto" }}
        >
          {/* Background grid lines */}
          {[0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = chartHeight - chartHeight * ratio;
            return (
              <g key={ratio}>
                <line
                  x1={0}
                  y1={y}
                  x2={chartWidth}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={1}
                />
                <text
                  x={2}
                  y={y - 3}
                  fontSize={9}
                  fill="rgba(255,255,255,0.2)"
                  fontFamily="Prete
<truncated 5923 bytes>