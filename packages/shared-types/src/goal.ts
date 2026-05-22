export type GoalSlug =
  | "coffee"
  | "mobile-bill"
  | "transport"
  | "gas"
  | "grocery"
  | "dining"
  | "travel"
  | "rent"
  | "education"
  | "retirement";

export interface LifeGoal {
  slug: GoalSlug;
  title: string;
  emoji: string;
  monthlyTargetAmount: number;
  description: string;
  displayOrder: number;
  isActive: boolean;
  /** 이 목표에 추천되는 종목 심볼 목록 (인기순) */
  recommendedSymbols: string[];
  /** 카드 강조 색상 (Tailwind 클래스용 hex) */
  accentColor: string;
}

export interface GoalAssetSnapshot {
  goalSlug: string;
  assetSymbol: string;
  requiredInvestmentKrw: number;
  monthlyInvestment300kMonths: number | null;
  monthlyInvestment500kMonths: number | null;
  calculationBasisDate: string;
  updatedAt: string;
}
