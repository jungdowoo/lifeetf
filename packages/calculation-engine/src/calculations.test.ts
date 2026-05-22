import { describe, expect, it } from "vitest";
import type { Asset, LifeGoal } from "@lifeetf/shared-types";
import { calculateGoal, calculateLumpSum, calculateMonthlyInvestment } from "./calculations";

const asset: Asset = {
  symbol: "TEST",
  name: "Test Dividend ETF",
  country: "KR",
  currency: "KRW",
  assetType: "ETF",
  category: "Test",
  exchange: "KRX",
  dividendFrequency: "Quarterly",
  description: "test",
  riskTag: "test",
  popularityRank: 1,
  isFeatured: true,
  isActive: true,
  investmentStyles: ["conservative", "quarterly"],
  metrics: {
    latestPrice: 10000,
    latestPriceKrw: 10000,
    annualDividendTtm: 500,
    annualDividendTtmKrw: 500,
    dividendYieldTtm: 0.05,
    monthlyAverageDividendPerShare: 41.666667,
    calculationBasisDate: "2026-05-21"
  }
};

const goal: LifeGoal = {
  slug: "coffee",
  title: "한 달 커피값 벌기",
  emoji: "☕",
  monthlyTargetAmount: 30000,
  description: "test",
  displayOrder: 1,
  isActive: true,
  recommendedSymbols: ["SCHD", "JEPI"],
  accentColor: "#a16207",
};

describe("calculateLumpSum", () => {
  it("calculates monthly average dividend from a lump-sum investment", () => {
    const result = calculateLumpSum(asset, 1_000_000);

    expect(result.estimatedShares).toBe(100);
    expect(result.annualDividendKrw).toBe(50_000);
    expect(result.monthlyAverageDividendKrw).toBe(4166.67);
  });
});

describe("calculateMonthlyInvestment", () => {
  it("calculates simple monthly investment without growth assumptions", () => {
    const result = calculateMonthlyInvestment(asset, 100_000, 10, false);

    expect(result.totalInvestmentKrw).toBe(1_000_000);
    expect(result.estimatedShares).toBe(100);
    expect(result.monthlyAverageDividendKrw).toBe(4166.67);
  });

  it("can include simple dividend reinvestment", () => {
    const result = calculateMonthlyInvestment(asset, 100_000, 10, true);

    expect(result.estimatedShares).toBeGreaterThan(100);
  });
});

describe("calculateGoal", () => {
  it("calculates required investment and months to reach a goal", () => {
    const result = calculateGoal(goal, asset, 300_000);

    expect(result.requiredInvestmentKrw).toBe(7_200_000);
    expect(result.estimatedMonthsToGoal).toBe(24);
  });
});
