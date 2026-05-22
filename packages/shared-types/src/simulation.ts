export interface SimulationAssumptions {
  basis: string;
  price: string;
  dividend: string;
  tax: string;
  payout: string;
}

export interface LumpSumSimulationInput {
  assetSymbol: string;
  investmentAmountKrw: number;
}

export interface LumpSumSimulationResult {
  assetSymbol: string;
  investmentAmountKrw: number;
  estimatedShares: number;
  annualDividendKrw: number;
  monthlyAverageDividendKrw: number;
  dividendYieldTtm: number;
  calculationBasisDate: string;
  assumptions: SimulationAssumptions;
  disclaimer: string;
}

export interface MonthlyInvestmentSimulationInput {
  assetSymbol: string;
  monthlyInvestmentKrw: number;
  investmentMonths: number;
  reinvestDividend: boolean;
}

export interface MonthlyInvestmentSimulationResult {
  assetSymbol: string;
  monthlyInvestmentKrw: number;
  investmentMonths: number;
  reinvestDividend: boolean;
  totalInvestmentKrw: number;
  estimatedShares: number;
  annualDividendKrw: number;
  monthlyAverageDividendKrw: number;
  dividendYieldTtm: number;
  calculationBasisDate: string;
  guidance: string;
  assumptions: SimulationAssumptions;
  disclaimer: string;
}

export interface GoalSimulationInput {
  goalSlug: string;
  assetSymbol: string;
  monthlyInvestmentKrw: number;
}

export interface GoalSimulationResult {
  goalSlug: string;
  assetSymbol: string;
  monthlyTargetAmount: number;
  requiredInvestmentKrw: number;
  estimatedMonthsToGoal: number | null;
  monthlyAverageDividendAtGoal: number;
  assumptions: SimulationAssumptions;
  disclaimer: string;
}
