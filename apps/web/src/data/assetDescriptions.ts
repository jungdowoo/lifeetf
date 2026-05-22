/**
 * 주요 ETF/주식 종목 상세 한국어 설명
 */
export const assetDescriptions: Record<string, string> = {
  SCHD: "Schwab US Dividend Equity ETF (SCHD)는 다우존스 US 배당 100 지수를 추종하며, 10년 이상 연속 배당을 지급한 미국 우량 기업 100여 개에 분산 투자합니다. 낮은 보수(0.06%)와 꾸준한 배당 성장이 장점으로, 장기 자본 성장과 안정적 배당 수익을 동시에 추구하는 투자자에게 적합합니다.",
  SPY: "SPDR S&P 500 ETF Trust (SPY)는 미국 대형주 500개를 담은 S&P 500 지수를 추종하는 세계 최대 규모의 ETF입니다. 미국 경제 전체에 분산 투자하며, 장기적으로 연평균 약 10%의 수익률을 기록해왔습니다. 배당수익률은 낮지만 자본 성장 잠재력이 매우 높습니다.",
  QQQ: "Invesco QQQ Trust (QQQ)는 나스닥 100 지수를 추종하며, Apple, Microsoft, NVIDIA 등 글로벌 기술 선도 기업에 집중 투자합니다. 성장주 중심 포트폴리오로 높은 자본 이익 잠재력을 제공하지만, 변동성이 상대적으로 큽니다.",
  VYM: "Vanguard High Dividend Yield ETF (VYM)는 FTSE High Dividend Yield 지수를 추종하며, 400개 이상의 미국 고배당 대형주에 폭넓게 분산 투자합니다. 낮은 보수(0.06%)와 안정적인 배당 수입을 원하는 보수적 투자자에게 인기가 높습니다.",
  DVY: "iShares Select Dividend ETF (DVY)는 다우존스 US Select Dividend 지수를 추종하며, 5년 이상 배당을 지급한 미국 고배당 주식 약 100개에 투자합니다. 유틸리티, 금융 등 전통 배당 업종 비중이 높아 경기 방어적 성격이 강합니다.",
  JEPI: "JPMorgan Equity Premium Income ETF (JEPI)는 S&P 500 대형주에 투자하면서 ELN(주가연계증권)을 활용한 커버드콜 전략으로 월배당 수익을 극대화합니다. 7~10%대의 높은 배당수익률과 월배당 구조로 현금흐름을 중시하는 투자자에게 적합합니다.",
  SPHD: "Invesco S&P 500 High Dividend Low Volatility ETF (SPHD)는 S&P 500 내 고배당·저변동 종목 50개에 집중 투자합니다. 월배당을 지급하며 변동성을 줄이면서도 높은 배당 수익을 추구하는 안정형 전략 ETF입니다.",
  O: "Realty Income Corporation (O)는 '월배당 기업'으로 유명한 미국 대형 리츠(REIT)입니다. 소매점포, 편의점, 약국 등 15,000개 이상의 상업용 부동산에 투자하며, 1994년부터 매월 배당을 지급해왔습니다. 안정적인 월배당 현금흐름이 최대 장점입니다.",
  KO: "The Coca-Cola Company (KO)는 60년 이상 연속 배당을 증가시킨 '배당왕(Dividend King)' 기업입니다. 전 세계 200개국 이상에서 음료를 판매하며, 경기 변동에 강한 필수소비재 대표주로 안정적인 배당 수익을 제공합니다.",
  JEPQ: "JPMorgan Nasdaq Equity Premium Income ETF (JEPQ)는 나스닥 100 종목에 투자하면서 커버드콜 전략으로 월배당 수익을 추구합니다. 기술 성장주의 상승 잠재력과 옵션 프리미엄 수익을 동시에 노릴 수 있습니다.",
  SPYI: "NEOS S&P 500 High Income ETF (SPYI)는 S&P 500 지수 추종과 함께 옵션 전략으로 월별 높은 인컴 수익을 추구합니다. 세금 효율적 배당 구조가 특징입니다.",
  QYLD: "Global X NASDAQ 100 Covered Call ETF (QYLD)는 나스닥 100 지수에 대해 매월 콜옵션을 매도하여 높은 월배당을 지급합니다. 10% 이상의 배당수익률이 매력이지만, 주가 상승 여력은 제한됩니다.",
  HDV: "iShares Core High Dividend ETF (HDV)는 모닝스타 배당 수익률 초점 지수를 추종하며, 경제적 해자를 보유한 미국 고배당 우량주 약 75개에 투자합니다. 에너지, 헬스케어 등 방어적 업종 비중이 높습니다.",
  DIVO: "Amplify CWP Enhanced Dividend Income ETF (DIVO)는 배당성장 우량주에 투자하면서 선별적 커버드콜 전략을 병행하여 월배당과 자본 성장을 동시에 추구합니다.",
  MAIN: "Main Street Capital (MAIN)은 미국 중소기업에 대출 및 지분 투자를 하는 BDC(Business Development Company)로, 매월 배당을 지급하며 6~7%대의 안정적 배당수익률을 유지합니다.",
};

/**
 * 종목별 상세 설명 반환 함수
 * @param symbol 종목 심볼
 * @param defaultDesc 기본 설명 (없을 경우 제네릭 설명 사용)
 * @param name 종목명 (제네릭 설명 내 활용)
 */
export function getAssetLongDescription(
  symbol: string,
  defaultDesc?: string,
  name?: string
): string {
  // 정확한 심볼 매칭
  if (assetDescriptions[symbol]) {
    return assetDescriptions[symbol];
  }

  // 한국 미국배당다우존스 ETF 시리즈
  if (symbol.includes("미국배당다우존스") || (name && name.includes("미국배당다우존스"))) {
    const brandMatch = name?.match(/(TIGER|SOL|KODEX|ACE)/);
    const brand = brandMatch ? brandMatch[1] : "";
    return `${brand ? brand + " " : ""}미국배당다우존스 ETF는 미국 SCHD ETF와 동일한 다우존스 US 배당 100 지수를 추종하는 국내 상장 ETF입니다. 환노출형으로 달러 자산에 투자하는 효과가 있으며, 개인연금(IRP), ISA 계좌에서 매수하여 세제 혜택을 극대화할 수 있습니다. 한국 투자자가 미국 배당성장 전략을 손쉽게 실행할 수 있는 대표 ETF입니다.`;
  }

  // 한국 커버드콜 ETF 시리즈
  if (name && name.includes("커버드콜")) {
    return `${name}은(는) 커버드콜 전략을 활용하여 옵션 프리미엄 수익과 기초자산 배당 수익을 동시에 추구하는 국내 상장 ETF입니다. 월배당 구조로 안정적인 현금흐름을 제공하며, 횡보장에서도 인컴 수익을 확보할 수 있습니다.`;
  }

  // 한국 고배당 ETF
  if (name && (name.includes("고배당") || name.includes("배당"))) {
    return `${name}은(는) 국내 상장된 배당 중심 ETF로, 배당수익률이 높은 종목들에 분산 투자합니다. 정기적인 배당 지급을 통해 안정적인 현금흐름을 창출하며, 장기 투자 시 복리 효과를 극대화할 수 있습니다.`;
  }

  // 리츠(REIT)
  if (name && name.includes("리츠")) {
    return `${name}은(는) 부동산에 간접 투자하는 리츠(REIT) 상품으로, 임대 수익을 기반으로 안정적인 배당금을 지급합니다. 소액으로도 상업용·주거용 부동산에 분산 투자할 수 있어 부동산 자산 배분에 효과적입니다.`;
  }

  // 기본 설명 반환
  if (defaultDesc) {
    return defaultDesc;
  }

  const displayName = name || symbol;
  return `${displayName}은(는) 장기적인 우상향을 기대할 수 있는 시장 대표 지수 또는 검증된 배당 전략을 추구하는 투자 상품입니다. 정기적인 배당 지급을 통해 현금흐름을 창출하며, 분산 투자와 복리 효과를 통해 자산을 안정적으로 성장시킬 수 있습니다.`;
}