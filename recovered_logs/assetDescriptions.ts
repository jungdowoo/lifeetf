"export const getAssetLongDescription = (symbol: string, defaultDesc: string, name: string): string => {
  const descriptions: Record<string, string> = {
    // US ETFs & Stocks
    "SCHD": "SCHD(Schwab US Dividend Equity ETF)는 다우존스 US Dividend 100 지수를 추종하는 전 세계에서 가장 인기 있는 배당성장 ETF입니다. 10년 이상 꾸준히 배당을 늘려온 우량 기업만을 선별하여 편입하며, 배당률과 기업의 펀더멘탈(ROE, 부채비율 등)을 깐깐하게 심사합니다. 장기 투자 시 주가 상승(자본 이득)과 배당금 증가를 동시에 누릴 수 있어 연금 계좌나 적립식 장기 투자에 가장 강력하게 추천되는 상품입니다.",
    "JEPI": "JEPI(JPMorgan Equity Premium Income ETF)는 액티브 펀드매니저가 우량주를 선별 투자하는 동시에, S&P 500 지수 연동 콜옵션을 매도하여 옵션 프리미엄 수익을 창출하는 '커버드콜' ETF입니다. 횡보장이나 하락장에서도 매월 7~9% 수준의 매우 높은 고배당(인컴)을 안정적으로 지급하여 현금 흐름 창출에 탁월합니다. 다만, 강세장에서는 주가 상승이 다소 제한될 수 있습니다.",
    "O": "리얼티 인컴(Realty Income)은 'The Monthly Dividend Company'라는 상표를 등록할 정도로 월배당의 대명사로 불리는 미국의 세계적인 상업용 리츠(REITs) 기업입니다. 월마트, 세븐일레븐, 페덱스 등 초우량 기업들을 대상으로 장기 임대 계약을 맺어 안정적인 월세를 받고 있으며, 이를 바탕으로 50년 이상 꾸준히 배당금을 늘려오고 있는 배당귀족주입니다.",
    "VYM": "VYM(Vanguard High Dividend Yield ETF)은 뱅가드에서 운용하는 고배당 ETF로, 평균 이상의 높은 배당수익률을 기록하는 미국 주식 400여 개에 분산 투자합니다. 리츠(REITs)를 제외한 다양한 산업군의 대형 우량 가치주 위주로 구성되어 있어 포트폴리오의 안정성을 
<truncated 7127 bytes>