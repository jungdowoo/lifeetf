import { useState, useMemo } from "react";
import { calculateLumpSum, calculateMonthlyInvestment } from "@lifeetf/calculation-engine";
import type { Asset } from "@lifeetf/shared-types";
import { formatKrwKorean, formatPercent } from "../lib/format";

interface LumpSumCalculatorProps {
  assets: Asset[];
}

export default function LumpSumCalculator({ assets }: LumpSumCalculatorProps) {
  const [tab, setTab] = useState<"lumpSum" | "monthly">("monthly");
  const [assetSymbol, setAssetSymbol] = useState(assets[0]?.symbol ?? "");
  const [investmentAmount, setInvestmentAmount] = useState(10_000_000);
  const [monthlyAmount, setMonthlyAmount] = useState(500_000);
  const [durationYears, setDurationYears] = useState(10);
  const [reinvest, setReinvest] = useState(true);

  const selectedAsset = assets.find((a) => a.symbol === assetSymbol) ?? assets[0];

  const result = useMemo(() => {
    if (!selectedAsset) return null;
    try {
      if (tab === "lumpSum") {
        return calculateLumpSum(selectedAsset, investmentAmount);
      } else {
        return calculateMonthlyInvestment(selectedAsset, monthlyAmount, durationYears * 12, reinvest);
      }
    } catch {
      return null;
    }
  }, [tab, selectedAsset, investmentAmount, monthlyAmount, durationYears, reinvest]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 max-w-6xl mx-auto">
      {/* Input Form */}
      <div className="lg:col-span-5 rounded-3xl border border-white/5 bg-[#161B22]/70 p-6 md:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
        
        <div className="flex bg-black/40 rounded-xl p-1 relative z-10 mb-8">
          <button 
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold transition-all duration-300 ${tab === 'monthly' ? 'bg-emerald-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            onClick={() => setTab("monthly")}
          >
            적립식 투자 시뮬레이션
          </button>
          <button 
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-bold transition-all duration-300 ${tab === 'lumpSum' ? 'bg-emerald-500 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            onClick={() => setTab("lumpSum")}
          >
            거치식 투자 시뮬레이션
          </button>
        </div>

        <div className="space-y-8 relative z-10">
          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm">
              <span className="font-bold text-white">투자 종목 선택</span>
              {selectedAsset && (
                <span className="text-xs font-medium bg-white/5 text-gray-400 px-2 py-1 rounded-md border border-white/5">
                  {selectedAsset.country === 'US' ? '🇺🇸 미국' : '🇰🇷 한국'}
                </span>
              )}
            </label>
            <div className="relative">
              <select 
                value={assetSymbol} 
                onChange={(e) => setAssetSymbol(e.target.value)}
                className="w-full bg-black/40 border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 rounded-xl px-4 py-3.5 text-white font-semibold appearance-none transition-all outline-none"
              >
                {assets.map(a => <option key={a.symbol} value={a.symbol}>{a.symbol} - {a.name}</option>)}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {selectedAsset && (
              <p className="text-xs text-emerald-400 font-medium pl-1">
                현재 배당수익률: {formatPercent(selectedAsset.metrics.dividendYieldTtm)}
              </p>
            )}
          </div>

          {tab === "lumpSum" ? (
            <div className="space-y-4">
              <label className="flex items-center justify-between text-sm">
                <span className="font-bold text-white">초기 투자금</span>
                <span className="font-black text-emerald-400 text-base">{formatKrwKorean(investmentAmount)}</span>
              </label>
              <input 
                type="range" 
                min="0" max="1000000000" step="1000000"
                value={investmentAmount} 
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0원</span>
                <span>10억원</span>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                <label className="flex items-center justify-between text-sm">
                  <span className="font-bold text-white">매월 투자금</span>
                  <span className="font-black text-emerald-400 text-base">{formatKrwKorean(monthlyAmount)}</span>
                </label>
                <input 
                  type="range" 
                  min="0" max="10000000" step="100000"
                  value={monthlyAmount} 
                  onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0원</span>
                  <span>1000만원</span>
                </div>
              </div>
              
              <div className="space-y-4 pt-2">
                <label className="flex items-center justify-between text-sm">
                  <span className="font-bold text-white">투자 기간</span>
                  <span className="font-black text-emerald-400 text-base">{durationYears}년</span>
                </label>
                <input 
                  type="range" 
                  min="1" max="40" step="1"
                  value={durationYears} 
                  onChange={(e) => setDurationYears(Number(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>1년</span>
                  <span>40년</span>
                </div>
              </div>
              
              <label className="flex items-center gap-3 cursor-pointer pt-2 group">
                <div className={`relative flex items-center justify-center w-5 h-5 rounded border transition-colors ${reinvest ? 'bg-emerald-500 border-emerald-500' : 'bg-black/40 border-white/20 group-hover:border-emerald-500/50'}`}>
                  <input 
                    type="checkbox" 
                    checked={reinvest} 
                    onChange={(e) => setReinvest(e.target.checked)}
                    className="absolute opacity-0 w-full h-full cursor-pointer"
                  />
                  {reinvest && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                </div>
                <span className="font-medium text-white text-sm select-none">배당금 재투자 (복리 효과)</span>
              </label>
            </>
          )}
        </div>
      </div>

      {/* Results Dashboard */}
      <div className="lg:col-span-7 rounded-3xl border border-white/5 bg-[#161B22]/50 p-6 md:p-8 backdrop-blur-xl relative overflow-hidden flex flex-col justify-center min-h-[400px]">
        {/* Glow effect */}
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl -ml-40 -mb-40 pointer-events-none" />

        <div className="relative z-10 w-full">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <span className="text-2xl">✨</span> 예상 투자 결과
            </h3>
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-gray-400">
              {tab === 'monthly' ? `${durationYears}년 후` : '현재 기준'}
            </span>
          </div>
          
          {result ? (
            <div className="space-y-6">
              {/* Highlight Result */}
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6 md:p-8 text-center relative overflow-hidden group transition-all hover:bg-emerald-500/15">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer" />
                <p className="text-sm font-bold text-emerald-400 mb-2">예상 연간 배당금</p>
                <div className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  {formatKrwKorean(result.annualDividendKrw)}
                </div>
              </div>

              {/* Grid Metrics */}
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="rounded-xl border border-white/5 bg-black/20 p-5">
                  <p className="text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> 
                    {tab === 'monthly' ? '누적 투자 원금' : '투자 원금'}
                  </p>
                  <p className="text-2xl font-bold text-white">
                    {formatKrwKorean('totalInvestmentKrw' in result ? result.totalInvestmentKrw : result.investmentAmountKrw)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-black/20 p-5">
                  <p className="text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> 확보한 주식 수
                  </p>
                  <p className="text-2xl font-bold text-white">
                    {Math.floor(result.estimatedShares).toLocaleString()}주
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-black/20 p-5 col-span-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> 평균 월 배당금
                      </p>
                      <p className="text-2xl font-bold text-emerald-400">
                        {formatKrwKorean(result.monthlyAverageDividendKrw)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-gray-400 mb-1.5">배당 수익률</p>
                      <p className="text-lg font-bold text-white">
                        {formatPercent(result.dividendYieldTtm)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center">
              <p className="text-gray-500 font-medium">결과를 계산할 수 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}