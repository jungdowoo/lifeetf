import { useState, useMemo } from "react";
import type { Asset } from "@lifeetf/shared-types";
import { formatKrwKorean, formatPercent } from "../lib/format";
import TimelineChart from "./TimelineChart";

interface AssetSpecificCalculatorProps {
  asset: Asset;
}

export default function AssetSpecificCalculator({ asset }: AssetSpecificCalculatorProps) {
  const [initialInvestment, setInitialInvestment] = useState(10_000_000);
  const [monthlySavings, setMonthlySavings] = useState(500_000);

  const simulationData = useMemo(() => {
    let currentCapital = initialInvestment;
    const data = [];
    
    const yieldRate = asset.metrics.dividendYieldTtm;
    const avgGrowth = 0.05; // Base capital growth assumption
    let accumulatedDividend = 0;

    for (let year = 1; year <= 10; year++) {
      currentCapital = currentCapital * (1 + avgGrowth) + (monthlySavings * 12);
      const annualDividend = currentCapital * yieldRate;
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
    };
  }, [initialInvestment, monthlySavings, asset.metrics.dividendYieldTtm]);

  return (
    <div className="rounded-3xl border border-white/5 bg-[#161B22]/70 p-6 md:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden mt-8">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="relative z-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-2">{asset.symbol} 투자 시뮬레이터</h3>
            <p className="text-sm text-gray-400">10년 간의 장기 투자 시뮬레이션입니다.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="flex items-center justify-between text-sm mb-3">
                <span className="font-bold text-gray-300">초기 투자금</span>
                <span className="font-black text-emerald-400 text-lg">{formatKrwKorean(initialInvestment)}</span>
              </label>
              <input 
                type="range" 
                min="0" max="1000000000" step="1000000"
                value={initialInvestment} 
                onChange={(e) => setInitialInvestment(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0원</span>
                <span>10억원</span>
              </div>
            </div>
            
            <div>
              <label className="flex items-center justify-between text-sm mb-3">
                <span className="font-bold text-gray-300">매월 추가 저축액</span>
                <span className="font-black text-emerald-400 text-lg">{formatKrwKorean(monthlySavings)}</span>
              </label>
              <input 
                type="range" 
                min="0" max="10000000" step="100000"
                value={monthlySavings} 
                onChange={(e) => setMonthlySavings(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>0원</span>
                <span>1000만원</span>
              </div>
            </div>
          </div>
          
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5">
            <p className="text-xs font-medium text-emerald-400 mb-1">10년 후 예상 연 배당금</p>
            <p className="text-2xl font-black text-white">{formatKrwKorean(simulationData.finalDividend)}</p>
            <p className="text-xs text-gray-400 mt-2">
              현재 배당률 {formatPercent(asset.metrics.dividendYieldTtm)} 및 연 5% 자산 성장 가정
            </p>
          </div>
        </div>
        
        <div className="lg:col-span-8">
          <div className="h-full rounded-2xl border border-white/5 bg-black/20 p-6 backdrop-blur-sm">
            <TimelineChart data={simulationData.data} minHeight={300} />
          </div>
        </div>
      </div>
    </div>
  );
}
