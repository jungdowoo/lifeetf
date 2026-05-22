import type {
  Asset,
  GoalSimulationResult,
  LifeGoal,
  LumpSumSimulationResult,
  MonthlyInvestmentSimulationResult
} from "@lifeetf/shared-types";
import {
  defaultAssumptions,
  investmentDisclaimer,
  monthlySimulationGuidance
} from "./disclaimers";

const round = (value: number, digits = 2): number => {
  const multiplier = 10 ** digits;
  return Math.round((value + Number.EPSILON) * multiplier) / multiplier;
};

const assertPositive = (value: number, field: string): void => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${field} must be a positive number`);
  }
};

export const calculateLumpSum = (
  asset: Asset,
  investmentAmountKrw: number
): LumpSumSimulationResult => {
  assertPositive(investmentAmountKrw, "investmentAmountKrw");
  assertPositive(asset.metrics.latestPriceKrw, "latestPriceKrw");

  const estimatedShares = investmentAmountKrw / asset.metrics.latestPriceKrw;
  const annualDividendKrw = estimatedShares * asset.metrics.annualDividendTtmKrw;

  return {
    assetSymbol: asset.symbol,
    investmentAmountKrw,
    estimatedShares: round(estimatedShares, 6),
    annualDividendKrw: round(annualDividendKrw),
    monthlyAverageDividendKrw: round(annualDividendKrw / 12),
    dividendYieldTtm: asset.metrics.dividendYieldTtm,
    calculationBasisDate: asset.metrics.calculationBasisDate,
    assumptions: defaultAssumptions,
    disclaimer: investmentDisclaimer
  };
};

export const calculateMonthlyInvestment = (
  asset: Asset,
  monthlyInvestmentKrw: number,
  investmentMonths: number,
  reinvestDividend: boolean
): MonthlyInvestmentSimulationResult => {
  assertPositive(monthlyInvestmentKrw, "monthlyInvestmentKrw");
  assertPositive(investmentMonths, "investmentMonths");
  assertPositive(asset.metrics.latestPriceKrw, "latestPriceKrw");

  let totalInvestmentKrw = 0;
  let shares = 0;

  for (let month = 0; month < investmentMonths; month += 1) {
    totalInvestmentKrw += monthlyInvestmentKrw;
    shares += monthlyInvestmentKrw / asset.metrics.latestPriceKrw;

    if (reinvestDividend) {
      const monthlyDividend = shares * asset.metrics.monthlyAverageDividendPerShare;
      shares += monthlyDividend / asset.metrics.latestPriceKrw;
    }
  }

  const annualDividendKrw = shares * asset.metrics.annualDividendTtmKrw;

  return {
    assetSymbol: asset.symbol,
    monthlyInvestmentKrw,
    investmentMonths,
    reinvestDividend,
    totalInvestmentKrw: round(totalInvestmentKrw),
    estimatedShares: round(shares, 6),
    annualDividendKrw: round(annualDividendKrw),
    monthlyAverageDividendKrw: round(annualDividendKrw / 12),
    dividendYieldTtm: asset.metrics.dividendYieldTtm,
    calculationBasisDate: asset.metrics.calculationBasisDate,
    guidance: monthlySimulationGuidance,
    assumptions: defaultAssumptions,
    disclaimer: investmentDisclaimer
  };
};

export const calculateGoal = (
  goal: LifeGoal,
  asset: Asset,
  monthlyInvestmentKrw: number
): GoalSimulationResult => {
  assertPositive(monthlyInvestmentKrw, "monthlyInvestmentKrw");
  assertPositive(goal.monthlyTargetAmount, "monthlyTargetAmount");
  assertPositive(asset.metrics.dividendYieldTtm, "dividendYieldTtm");

  const requiredInvestmentKrw = (goal.monthlyTargetAmount * 12) / asset.metrics.dividendYieldTtm;
  const estimatedMonthsToGoal =
    monthlyInvestmentKrw > 0 ? Math.ceil(requiredInvestmentKrw / monthlyInvestmentKrw) : null;

  return {
    goalSlug: goal.slug,
    assetSymbol: asset.symbol,
    monthlyTargetAmount: goal.monthlyTargetAmount,
    requiredInvestmentKrw: round(requiredInvestmentKrw),
    estimatedMonthsToGoal,
    monthlyAverageDividendAtGoal: goal.monthlyTargetAmount,
    assumptions: defaultAssumptions,
    disclaimer: investmentDisclaimer
  };
};
