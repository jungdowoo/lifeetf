export type Country = "US" | "KR";
export type Currency = "USD" | "KRW";
export type AssetType = "ETF" | "STOCK" | "REIT";

/**
 * 투자 성향 태그
 * - conservative: 안정형 (저변동, 우량주, 배당성장)
 * - aggressive:   공격형 (고수익, 커버드콜, BDC)
 * - monthly:      월배당
 * - quarterly:    분기배당
 * - highYield:    고배당 (배당수익률 5% 이상)
 * - growth:       배당성장 (꾸준히 배당 늘리는 종목)
 * - reit:         리츠 (부동산 간접투자)
 * - coveredCall:  커버드콜 (옵션 프리미엄 수익)
 */
export type InvestmentStyle =
  | "conservative"
  | "aggressive"
  | "monthly"
  | "quarterly"
  | "highYield"
  | "growth"
  | "reit"
  | "coveredCall";

export interface AssetMetrics {
  latestPrice: number;
  latestPriceKrw: number;
  annualDividendTtm: number;
  annualDividendTtmKrw: number;
  dividendYieldTtm: number;
  monthlyAverageDividendPerShare: number;
  calculationBasisDate: string;
}

export interface Asset {
  symbol: string;
  name: string;
  country: Country;
  currency: Currency;
  assetType: AssetType;
  category: string;
  exchange: string;
  dividendFrequency: string;
  description: string;
  riskTag: string;
  popularityRank: number;
  isFeatured: boolean;
  isActive: boolean;
  /** 투자 성향 태그 (복수 허용) */
  investmentStyles: InvestmentStyle[];
  metrics: AssetMetrics;
}

export interface DividendEvent {
  assetSymbol: string;
  exDividendDate: string;
  paymentDate: string | null;
  dividendAmount: number;
  currency: Currency;
  source: string;
  fetchedAt: string;
}
