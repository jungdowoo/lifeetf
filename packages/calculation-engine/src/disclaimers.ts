import type { SimulationAssumptions } from "@lifeetf/shared-types";

export const defaultAssumptions: SimulationAssumptions = {
  basis: "최근 12개월 배당금 합계(TTM)를 기준으로 계산합니다.",
  price: "현재 저장된 최신 종가 또는 전일 종가가 유지된다고 가정합니다.",
  dividend: "미래 배당 성장률, 삭감, 특별배당은 예측하지 않습니다.",
  tax: "세전 단순 시뮬레이션이며 세금과 거래 비용은 반영하지 않습니다.",
  payout: "월평균 배당금은 환산값이며 실제 매월 지급을 의미하지 않습니다."
};

export const investmentDisclaimer =
  "본 결과는 투자 추천이 아닌 정보 제공 및 단순 시뮬레이션입니다. 실제 투자 판단은 사용자의 책임입니다.";

export const monthlySimulationGuidance =
  "현재 저장 가격과 최근 12개월 배당금이 유지된다고 가정한 단순 시뮬레이션입니다.";
