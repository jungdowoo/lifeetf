"import { useMemo, useState } from "react";
import { calculateLumpSum, calculateMonthlyInvestment } from "@lifeetf/calculation-engine";
import type { Asset } from "@lifeetf/shared-types";
import { formatKrw, formatKrwKorean, formatNumber, formatPercent } from "../lib/format";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { AdSenseSlot } from "./AdSenseSlot";
import { TimelineChart, type YearData } from "./TimelineChart";

interface LumpSumCalculatorProps {
  assets: Asset[];
}

type TabType = "lumpSum" | "monthly" | "timeline";

// ── 연도별 타임라인 계산 ──────────────────────────────
function buildTimeline(
  asset: Asset,
  monthlyKrw: number,
  years: number,
  reinvest: boolean
): YearData[] {
  const results: YearData[] = [];
  const yieldRate = asset.metrics.dividendYieldTtm;
  const priceKrw = asset.metrics.latestPriceKrw;

  let totalShares = 0;
  let cumulativeDividend = 0;

  for (let yr = 1; yr <= years; yr++) {
    // 이번 연도 매월 매수
    const sharesPerMonth = priceKrw > 0 ? monthlyKrw / priceKrw : 0;
    let yearDividend = 0;

    for (let m = 0; m < 12; m++) {
      totalShares += sharesPerMonth;
      const monthlyDiv = totalShares * priceKrw * yieldRate / 12;
      yearDividend += monthlyDiv;

      // 배당 재투자
      if (reinvest && priceKrw > 0) {
        totalShares += monthlyDiv / priceKrw;
      }
    }

    cumulativeDividend += yearDividend;
    const totalInvested = monthlyKrw * 12 * yr;

    results.push({
      year: yr,
      label: `${yr}년 후`,
      totalInvested,
      totalShares,
      annualDividend: yearDividend,
      monthlyDividend: yearDividend / 12,
      cumulativeDividend,
    });
  }

  return results;
}

export const LumpSumCalculator = ({ assets }: LumpSumCalculatorProps
<truncated 21737 bytes>