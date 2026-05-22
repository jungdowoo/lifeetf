"import React, { useEffect, useState } from "react";

interface RateItem {
  pair: string;
  label: string;          // 헤더 표시용 짧은 레이블
  rate: number;
  formatted: string;
  change: "up" | "down" | "neutral";
}

/**
 * 헤더용 실시간 환율 티커
 * - frankfurter.app 무료 공개 API를 브라우저에서 직접 호출 (인증 불필요, 상업용 가능)
 * - 1시간마다 갱신 (ECB 고시 환율 기준, 유럽 영업일 기준 업데이트)
 * - Workers API가 없어도 실제 데이터 표시
 * - 로컬/배포 모두 동일하게 동작
 */
export const ExchangeRateTicker: React.FC = () => {
  const [rates, setRates] = useState<RateItem[]>([]);
  const [prevMap, setPrevMap] = useState<Record<string, number>>({});
  const [status, setStatus] = useState<"loading" | "live" | "error">("loading");
  const [updatedAt, setUpdatedAt] = useState<string>("");

  const fetchRates = async (isFirstLoad = false) => {
    try {
      // ECB 기준 무료 환율 API - 인증 없음, 상업용 가능
      // USD 기준으로 KRW, JPY, EUR, GBP 요청
      const res = await fetch(
        "https://api.frankfurter.app/latest?from=USD&to=KRW,JPY,EUR,GBP,CNY",
        { signal: AbortSignal.timeout(8000) }
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json() as {
        amount: number;
        base: string;
        date: string;
        rates: Record<string, number>;
      };

      const r = data.rates;
      const usdKrw = r["KRW"] ?? 1380;
      const jpyKrw = usdKrw / (r["JPY"] ?? 149);
      const eurKrw = usdKrw / (r["EUR"] ?? 0.92);

      const newRates: RateItem[] = [
        {
          pair: "USD/KRW",
          label: "달러",
          rate: usdKrw,
          formatted: Math.round(usdKrw).toLocaleString("ko-KR"),
          change: "neutral",
        },
        {
          pair: "JPY/KRW",
          label: "엔화",
          rate: jpyKrw,
  
<truncated 3721 bytes>