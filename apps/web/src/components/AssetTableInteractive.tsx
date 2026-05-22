import { useState, useMemo } from "react";
import type { Asset } from "@lifeetf/shared-types";
import { Badge } from "./ui/badge";
import { formatKrw, formatPercent, formatKrwKorean } from "../lib/format";

interface AssetTableInteractiveProps {
  assets: Asset[];
}

const COUNTRY_LABELS: Record<string, { label: string; color: string }> = {
  US: { label: "미국", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  KR: { label: "한국", color: "bg-rose-500/20 text-rose-400 border-rose-500/30" },
};

const FREQUENCY_LABELS: Record<string, string> = {
  monthly: "월배당",
  quarterly: "분기배당",
  semiannual: "반기배당",
  annual: "연배당",
};

export default function AssetTableInteractive({
  assets,
}: AssetTableInteractiveProps) {
  const [sortKey, setSortKey] = useState<string>("popularityRank");
  const [sortAsc, setSortAsc] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === "popularityRank");
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return assets;
    return assets.filter(
      (a) =>
        a.symbol.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [assets, searchQuery]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let valA: number;
      let valB: number;

      switch (sortKey) {
        case "dividendYieldTtm":
          valA = a.metrics.dividendYieldTtm;
          valB = b.metrics.dividendYieldTtm;
          break;
        case "latestPriceKrw":
          valA = a.metrics.latestPriceKrw;
          valB = b.metrics.latestPriceKrw;
          break;
        case "annualDividendTtmKrw":
          valA = a.metrics.annualDividendTtmKrw;
          valB = b.metrics.annualDividendTtmKrw;
          break;
        case "popularityRank":
        default:
          valA = a.popularityRank;
          valB = b.popularityRank;
          break;
      }

      return sortAsc ? valA - valB : valB - valA;
    });
  }, [filtered, sortKey, sortAsc]);

  const SortIcon = ({ column }: { column: string }) => {
    if (sortKey !== column) {
      return (
        <svg className="ml-1 inline h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return (
      <svg className="ml-1 inline h-3 w-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortAsc ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
      </svg>
    );
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="종목명 또는 심볼로 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#161B22]/70 py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 backdrop-blur-md transition-colors focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#161B22]/50 backdrop-blur-xl">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">
                종목
              </th>
              <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">
                국가
              </th>
              <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">
                배당주기
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 transition-colors hover:text-emerald-400"
                onClick={() => handleSort("latestPriceKrw")}
              >
                현재가 <SortIcon column="latestPriceKrw" />
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 transition-colors hover:text-emerald-400"
                onClick={() => handleSort("dividendYieldTtm")}
              >
                배당수익률 <SortIcon column="dividendYieldTtm" />
              </th>
              <th
                className="cursor-pointer px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400 transition-colors hover:text-emerald-400"
                onClick={() => handleSort("annualDividendTtmKrw")}
              >
                연배당금(주당) <SortIcon column="annualDividendTtmKrw" />
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((asset, idx) => {
              const countryInfo = COUNTRY_LABELS[asset.country] || {
                label: asset.country,
                color: "bg-gray-500/20 text-gray-400",
              };
              const freqLabel =
                FREQUENCY_LABELS[asset.dividendFrequency] ||
                asset.dividendFrequency;

              return (
                <tr
                  key={asset.symbol}
                  className="group cursor-pointer border-b border-white/[0.03] transition-colors duration-200 hover:bg-white/[0.03]"
                  onClick={() => {
                    window.location.href = `/assets/${asset.symbol}/`;
                  }}
                  style={{
                    animationDelay: `${idx * 30}ms`,
                  }}
                >
                  {/* 종목 */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-purple-500/10 text-xs font-bold text-emerald-400">
                        {asset.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-white transition-colors group-hover:text-emerald-400">
                          {asset.symbol}
                        </p>
                        <p className="max-w-[200px] truncate text-xs text-gray-500">
                          {asset.name}
                        </p>
                      </div>
                    </div>
                  </td>
                  {/* 국가 */}
                  <td className="px-4 py-3.5">
                    <Badge
                      className={`border text-[10px] ${countryInfo.color}`}
                    >
                      {countryInfo.label}
                    </Badge>
                  </td>
                  {/* 배당주기 */}
                  <td className="px-4 py-3.5 text-gray-300">{freqLabel}</td>
                  {/* 현재가 */}
                  <td className="px-4 py-3.5 font-mono text-gray-200">
                    {formatKrwKorean(asset.metrics.latestPriceKrw)}
                  </td>
                  {/* 배당수익률 */}
                  <td className="px-4 py-3.5">
                    <span
                      className={`font-semibold ${
                        asset.metrics.dividendYieldTtm >= 0.05
                          ? "text-emerald-400"
                          : asset.metrics.dividendYieldTtm >= 0.03
                            ? "text-green-400"
                            : "text-gray-300"
                      }`}
                    >
                      {formatPercent(asset.metrics.dividendYieldTtm)}
                    </span>
                  </td>
                  {/* 연배당금 */}
                  <td className="px-4 py-3.5 font-mono text-gray-200">
                    {formatKrw(asset.metrics.annualDividendTtmKrw)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <div className="flex items-center justify-center py-12">
            <p className="text-sm text-gray-500">검색 결과가 없습니다</p>
          </div>
        )}
      </div>

      <p className="text-right text-xs text-gray-600">
        총 {sorted.length}개 종목
      </p>
    </div>
  );
}