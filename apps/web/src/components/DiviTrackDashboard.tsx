import { useState, useMemo } from "react";
import { assets } from "@lifeetf/market-data";
import type { Asset } from "@lifeetf/shared-types";
import { formatKrwKorean, formatPercent, formatKrw } from "../lib/format";
import TimelineChart from "./TimelineChart";

interface PortfolioItem {
  asset: Asset;
  weight: number;
}

const INVESTMENT_STYLES = [
  { id: "all", label: "전체" },
  { id: "conservative", label: "안정형 (우량가치주)" },
  { id: "aggressive", label: "공격형 (초고배당주)" },
  { id: "monthly", label: "월배당" },
  { id: "growth", label: "배당성장" },
  { id: "coveredCall", label: "커버드콜" },
];

export function DiviTrackDashboard() {
  const [initialInvestment, setInitialInvestment] = useState(0);
  const [monthlySavings, setMonthlySavings] = useState(0);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStyle, setActiveStyle] = useState("all");

  const handleAddAsset = (asset: Asset) => {
    if (portfolio.some((p) => p.asset.symbol === asset.symbol)) return;
    
    setPortfolio((prev) => {
      const newPortfolio = [...prev, { asset, weight: 0 }];
      const equalWeight = 100 / newPortfolio.length;
      return newPortfolio.map((p) => ({ ...p, weight: equalWeight }));
    });
    setSearchQuery("");
  };

  const handleRemoveAsset = (symbol: string) => {
    setPortfolio((prev) => {
      const newPortfolio = prev.filter((p) => p.asset.symbol !== symbol);
      if (newPortfolio.length === 0) return [];
      const equalWeight = 100 / newPortfolio.length;
      return newPortfolio.map((p) => ({ ...p, weight: equalWeight }));
    });
  };

  const handleWeightChange = (symbol: string, newWeight: number) => {
    setPortfolio((prev) => {
      const idx = prev.findIndex((p) => p.asset.symbol === symbol);
      if (idx === -1) return prev;
      
      const newPortfolio = [...prev];
      newPortfolio[idx].weight = newWeight;
      
      const remainingWeight = 100 - newWeight;
      const otherAssets = newPortfolio.filter((p) => p.asset.symbol !== symbol);
      
      if (otherAssets.length > 0) {
        const equalWeight = remainingWeight / otherAssets.length;
        otherAssets.forEach((p) => {
          const pIdx = newPortfolio.findIndex((item) => item.asset.symbol === p.asset.symbol);
          newPortfolio[pIdx].weight = equalWeight;
        });
      }
      
      return newPortfolio;
    });
  };

  const filteredAssets = useMemo(() => {
    let result = assets;
    if (activeStyle !== "all") {
      result = result.filter((a) => a.investmentStyles?.includes(activeStyle as any));
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) => a.symbol.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
      );
    }
    return result.slice(0, 10); // Show max 10 results
  }, [activeStyle, searchQuery]);

  const simulationData = useMemo(() => {
    let currentCapital = initialInvestment;
    const data = [];
    
    const weightedYield = portfolio.reduce((acc, p) => {
      return acc + (p.asset.metrics.dividendYieldTtm * (p.weight / 100));
    }, 0);

    // Assume 5% average capital growth for the overall portfolio if there is a yield
    const avgGrowth = portfolio.length > 0 ? 0.05 : 0; 
    let accumulatedDividend = 0;

    for (let year = 1; year <= 10; year++) {
      currentCapital = currentCapital * (1 + avgGrowth) + (monthlySavings * 12);
      const annualDividend = currentCapital * weightedYield;
      accumulatedDividend += annualDividend;

      data.push({
        year,
        investment: initialInvestment + (monthlySavings * 12 * year),
        capital: currentCapital,
        annualDividend,
        accumulatedDividend
      });
    }

    return {
      data,
      finalCapital: currentCapital,
      finalDividend: data[data.length - 1]?.annualDividend || 0,
      weightedYield
    };
  }, [initialInvestment, monthlySavings, portfolio]);

  return (
    <div className="space-y-8">
      {/* Introduction Text */}
      <div className="rounded-2xl border border-white/5 bg-[#161B22]/50 p-6 backdrop-blur-xl">
        <h3 className="text-lg font-bold text-white mb-2">시뮬레이션 설정</h3>
        <p className="text-gray-400">
          나의 초기 투자자본은 <span className="font-black text-emerald-400">{formatKrwKorean(initialInvestment)}</span>이고 
          매월 <span className="font-black text-emerald-400">{formatKrwKorean(monthlySavings)}</span>씩 추가 저축할 계획이에요.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-white/10 hover:shadow-emerald-500/5">
            <label className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-300">초기 투자자본</span>
              <span className="text-xl font-black text-emerald-400">{formatKrwKorean(initialInvestment)}</span>
            </label>
            <input
              type="range"
              min="0"
              max="1000000000"
              step="1000000"
              value={initialInvestment}
              onChange={(e) => setInitialInvestment(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-emerald-500"
            />
            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>0원</span>
              <span>10억원</span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-white/10 hover:shadow-emerald-500/5">
            <label className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-300">매월 추가 저축액</span>
              <span className="text-xl font-black text-emerald-400">{formatKrwKorean(monthlySavings)}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10000000"
              step="100000"
              value={monthlySavings}
              onChange={(e) => setMonthlySavings(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-emerald-500"
            />
            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>0원</span>
              <span>1000만원</span>
            </div>
          </div>

          {/* Portfolio Builder */}
          <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl shadow-2xl">
            <h3 className="mb-4 text-sm font-bold text-white">포트폴리오 구성</h3>
            
            <div className="space-y-4">
              {portfolio.map((item) => (
                <div key={item.asset.symbol} className="rounded-xl border border-white/5 bg-black/20 p-4 transition-colors hover:border-white/10">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-emerald-400">{item.asset.symbol}</span>
                        <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-gray-400">
                          {formatPercent(item.asset.metrics.dividendYieldTtm)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{item.asset.name}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveAsset(item.asset.symbol)}
                      className="text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-gray-400">비중</span>
                      <span className="font-bold text-white">{item.weight.toFixed(0)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={item.weight}
                      onChange={(e) => handleWeightChange(item.asset.symbol, Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-purple-500"
                    />
                  </div>
                </div>
              ))}

              {portfolio.length === 0 && (
                <div className="rounded-xl border border-dashed border-gray-700 p-6 text-center">
                  <p className="text-sm text-gray-500">아래에서 종목을 검색하여 추가해주세요</p>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="종목 검색 (예: SCHD, SPY)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
              />
              
              <div className="flex flex-wrap gap-2">
                {INVESTMENT_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setActiveStyle(style.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeStyle === style.id
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-white/5 text-gray-400 border border-transparent hover:bg-white/10"
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>

              <div className="max-h-60 overflow-y-auto rounded-xl border border-white/5 bg-black/20">
                {filteredAssets.map((asset) => (
                  <div
                    key={asset.symbol}
                    onClick={() => handleAddAsset(asset)}
                    className="flex cursor-pointer items-center justify-between border-b border-white/5 px-4 py-3 transition-colors hover:bg-white/5"
                  >
                    <div>
                      <p className="font-bold text-white">{asset.symbol}</p>
                      <p className="text-xs text-gray-500">{asset.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-emerald-400">{formatPercent(asset.metrics.dividendYieldTtm)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl transition-all duration-500 hover:border-white/10 hover:shadow-lg">
              <p className="mb-2 text-sm font-medium text-gray-400">10년 후 예상 총 자산</p>
              <p className="text-3xl font-black text-white">{formatKrwKorean(simulationData.finalCapital)}</p>
            </div>
            
            <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl transition-all duration-500 hover:border-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/5 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className="relative z-10">
                <p className="mb-2 text-sm font-medium text-gray-400">10년 후 예상 월 배당금</p>
                <p className="text-3xl font-black text-emerald-400">{formatKrwKorean(simulationData.finalDividend / 12)}</p>
                <p className="mt-1 text-xs text-gray-500">연 배당수익률 {formatPercent(simulationData.weightedYield)} 기준</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-[#161B22]/70 p-6 backdrop-blur-xl">
            <h3 className="mb-6 text-sm font-bold text-white">자산 성장 시뮬레이션 (10년)</h3>
            <TimelineChart data={simulationData.data} minHeight={320} />
          </div>
        </div>
      </div>
    </div>
  );
}