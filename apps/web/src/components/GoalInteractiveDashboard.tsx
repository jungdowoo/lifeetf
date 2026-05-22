import { useState, useMemo } from "react";
import { calculateGoal } from "@lifeetf/calculation-engine";
import type { Asset, GoalSimulationResult } from "@lifeetf/shared-types";
import { formatKrwKorean, formatPercent } from "../lib/format";

interface GoalInteractiveDashboardProps {
  assets: Asset[];
}

export default function GoalInteractiveDashboard({ assets }: GoalInteractiveDashboardProps) {
  const [targetMonthlyIncome, setTargetMonthlyIncome] = useState(1_000_000);
  const [monthlySavings, setMonthlySavings] = useState(1_000_000);

  const results = useMemo(() => {
    // For this simulation, we'll create a mock Goal object just to pass into calculateGoal
    const dummyGoal = {
      slug: "custom",
      title: "Custom",
      emoji: "🎯",
      monthlyTargetAmount: targetMonthlyIncome,
      description: "",
      displayOrder: 1,
      isActive: true,
      recommendedSymbols: [],
      accentColor: "#10B981"
    };

    return assets.map(asset => {
      try {
        const result = calculateGoal(dummyGoal, asset, monthlySavings);
        return { asset, result };
      } catch (e) {
        return { asset, result: null };
      }
    }).filter(r => r.result !== null && r.result.estimatedMonthsToGoal !== null)
      .sort((a, b) => (a.result!.estimatedMonthsToGoal! - b.result!.estimatedMonthsToGoal!));
  }, [assets, targetMonthlyIncome, monthlySavings]);

  const bestAsset = results[0];

  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      {/* Settings Panel */}
      <div className="rounded-3xl border border-white/5 bg-[#161B22]/70 p-6 md:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-4">
            <label className="flex items-center justify-between text-sm">
              <span className="font-bold text-white">목표 월 배당금</span>
              <span className="font-black text-purple-400 text-xl">{formatKrwKorean(targetMonthlyIncome)}</span>
            </label>
            <input 
              type="range" 
              min="100000" max="10000000" step="100000"
              value={targetMonthlyIncome} 
              onChange={(e) => setTargetMonthlyIncome(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>10만원</span>
              <span>1,000만원</span>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between text-sm">
              <span className="font-bold text-white">매월 저축 가능액</span>
              <span className="font-black text-purple-400 text-xl">{formatKrwKorean(monthlySavings)}</span>
            </label>
            <input 
              type="range" 
              min="100000" max="10000000" step="100000"
              value={monthlySavings} 
              onChange={(e) => setMonthlySavings(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>10만원</span>
              <span>1,000만원</span>
            </div>
          </div>
        </div>
      </div>

      {/* Best Result Highlight */}
      {bestAsset && bestAsset.result && bestAsset.result.estimatedMonthsToGoal && (
        <div className="rounded-3xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 via-purple-500/5 to-transparent p-8 md:p-12 relative overflow-hidden group">
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
            <svg className="w-96 h-96 text-purple-500" fill="currentColor" viewBox="0 0 24 24"><path d="M13.5 22.5c-.2 0-.4-.1-.5-.2l-11-11c-.3-.3-.3-.8 0-1.1l11-11c.3-.3.8-.3 1.1 0s.3.8 0 1.1L3.6 10.8h18.9c.4 0 .8.3.8.8s-.4.8-.8.8H3.6l10.5 10.5c.3.3.3.8 0 1.1-.2.1-.3.2-.5.2z"/></svg>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <p className="text-sm font-bold text-purple-400 tracking-widest mb-3 flex items-center justify-center md:justify-start gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" /> 가장 빠른 달성 종목
              </p>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
                {Math.floor(bestAsset.result.estimatedMonthsToGoal / 12)}년 {bestAsset.result.estimatedMonthsToGoal % 12}개월
              </h2>
              <p className="text-lg text-gray-400 font-medium">
                <span className="text-white bg-white/10 px-3 py-1 rounded-lg border border-white/10 mr-2">{bestAsset.asset.name}</span>
                에 투자할 경우
              </p>
            </div>
            
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="rounded-2xl border border-white/5 bg-black/30 p-5 md:min-w-[280px] backdrop-blur-md">
                <p className="text-xs font-medium text-gray-400 mb-1">목표 달성 필요 자산</p>
                <p className="text-2xl font-black text-white">{formatKrwKorean(bestAsset.result.requiredInvestmentKrw)}</p>
              </div>
              <div className="rounded-2xl border border-white/5 bg-black/30 p-5 backdrop-blur-md">
                <p className="text-xs font-medium text-gray-400 mb-1">현재 배당 수익률</p>
                <p className="text-2xl font-black text-purple-400">{formatPercent(bestAsset.asset.metrics.dividendYieldTtm)}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Results */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6 pl-3 border-l-4 border-purple-500">
          모든 종목 달성 기간 비교
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item, idx) => (
            <a key={item.asset.symbol} href={`/assets/${item.asset.symbol}/`} className="group">
              <div className="h-full rounded-2xl border border-white/5 bg-[#161B22]/50 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-[#161B22]/80 hover:border-purple-500/50 relative overflow-hidden flex flex-col justify-between">
                {idx === 0 && (
                  <div className="absolute top-0 right-0 bg-purple-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">1위</div>
                )}
                
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2 py-1 rounded-md">{item.asset.symbol}</span>
                    <span className="text-[10px] font-medium text-gray-400 border border-white/5 px-2 py-1 rounded-md">
                      {formatPercent(item.asset.metrics.dividendYieldTtm)}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-semibold text-white mb-5 line-clamp-1 group-hover:text-purple-400 transition-colors">
                    {item.asset.name}
                  </h4>
                  
                  {item.result?.estimatedMonthsToGoal ? (
                    <div>
                      <p className="text-xs font-medium text-gray-500 mb-1">예상 달성 기간</p>
                      <p className="text-xl font-bold text-white">
                        {Math.floor(item.result.estimatedMonthsToGoal / 12)}년 {item.result.estimatedMonthsToGoal % 12}개월
                      </p>
                      
                      <div className="w-full h-1.5 bg-black/40 rounded-full mt-4 overflow-hidden">
                        <div 
                          className="h-full bg-purple-500 rounded-full" 
                          style={{ 
                            width: `${Math.min(100, Math.max(10, (results[results.length-1].result!.estimatedMonthsToGoal! / item.result.estimatedMonthsToGoal) * 20))}%` 
                          }} 
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-16 text-sm font-medium text-red-400 bg-red-400/10 rounded-xl mt-4">
                      달성 불가능
                    </div>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}