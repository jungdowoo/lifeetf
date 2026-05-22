import { json, notFound } from "../lib/response";

/**
 * 환율 라우트
 * - 무료 오픈 API: exchangerate-api.com 오픈 엔드포인트 (인증 불필요, 24시간 캐싱)
 * - 폴백: frankfurter.app (무료, 인증 불필요)
 */

const CACHE_TTL_MS = 60 * 60 * 1000; // 1시간
let rateCache: { usdKrw: number; jpyKrw: number; eurKrw: number; cachedAt: number } | null = null;

async function fetchLiveRates(): Promise<{ usdKrw: number; jpyKrw: number; eurKrw: number }> {
  // 캐시 유효성 확인
  if (rateCache && Date.now() - rateCache.cachedAt < CACHE_TTL_MS) {
    return { usdKrw: rateCache.usdKrw, jpyKrw: rateCache.jpyKrw, eurKrw: rateCache.eurKrw };
  }

  try {
    // 1차: frankfurter.app - 완전 무료, 인증 불필요
    const res = await fetch("https://api.frankfurter.app/latest?from=USD&to=KRW,JPY,EUR", {
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const data = await res.json() as { rates: Record<string, number> };
      const usdKrw = data.rates["KRW"] ?? 1380;
      const jpyKrw = usdKrw / (data.rates["JPY"] ?? 149.5); // USD/JPY → JPY/KRW
      const eurKrw = usdKrw / (data.rates["EUR"] ?? 0.92);   // 여기선 EUR to USD → EUR/KRW
      rateCache = { usdKrw, jpyKrw, eurKrw, cachedAt: Date.now() };
      return { usdKrw, jpyKrw, eurKrw };
    }
  } catch {
    // 폴백 진행
  }

  try {
    // 2차 폴백: exchangerate-api.com 무료 오픈 엔드포인트
    const res2 = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: AbortSignal.timeout(5000),
    });
    if (res2.ok) {
      const d = await res2.json() as { rates: Record<string, number> };
      const usdKrw = d.rates["KRW"] ?? 1380;
      const jpyUsd = d.rates["JPY"] ?? 149.5;
      const eurUsd = d.rates["EUR"] ?? 0.92;
      const jpyKrw = usdKrw / jpyUsd;
      const eurKrw = usdKrw / eurUsd;
      rateCache = { usdKrw, jpyKrw, eurKrw, cachedAt: Date.now() };
      return { usdKrw, jpyKrw, eurKrw };
    }
  } catch {
    // 최종 폴백
  }

  // 최종 폴백: 하드코딩 기본값
  return { usdKrw: 1380, jpyKrw: 9.24, eurKrw: 1500 };
}

export const handleRates = async (pathParts: string[]): Promise<Response> => {
  if (pathParts.length >= 2) {
    const pair = pathParts[1];

    const rates = await fetchLiveRates();

    if (pair === "USD-KRW") {
      return json({
        data: {
          pair: "USD/KRW",
          rate: Math.round(rates.usdKrw),
          source: "frankfurter.app",
          cachedAt: rateCache?.cachedAt ?? Date.now(),
        },
      });
    }

    if (pair === "all") {
      return json({
        data: {
          "USD/KRW": Math.round(rates.usdKrw),
          "JPY/KRW": parseFloat(rates.jpyKrw.toFixed(2)),
          "EUR/KRW": Math.round(rates.eurKrw),
          source: "frankfurter.app",
          cachedAt: rateCache?.cachedAt ?? Date.now(),
        },
      });
    }
  }

  return notFound("Rate route not found. Use /api/v1/rates/USD-KRW or /api/v1/rates/all");
};
