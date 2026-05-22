import { currentUsdToKrw, lastUpdatedAt } from "@lifeetf/market-data";
import { formatKrw } from "../lib/format";

export default function ExchangeRateTicker() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#161B22]/70 px-4 py-1.5 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/30 hover:shadow-[0_0_12px_rgba(16,185,129,0.1)]">
      <span className="text-xs font-medium text-gray-400">USD/KRW</span>
      <span className="text-sm font-bold text-emerald-400">
        {formatKrw(currentUsdToKrw).replace("원", "")}
      </span>
      <span className="text-[10px] text-gray-500">{lastUpdatedAt}</span>
    </div>
  );
}