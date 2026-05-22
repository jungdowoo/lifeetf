import type { Asset, Currency, DividendEvent } from "@lifeetf/shared-types";

export interface PriceQuote {
  symbol: string;
  priceDate: string;
  closePrice: number;
  adjustedClose: number | null;
  currency: Currency;
  source: string;
  fetchedAt: string;
}

export interface ExchangeRateQuote {
  rateDate: string;
  baseCurrency: Currency;
  quoteCurrency: Currency;
  rate: number;
  source: string;
  fetchedAt: string;
}

export interface MarketDataProvider {
  name: string;
  getAssets(): Promise<Asset[]>;
  getPrice(symbol: string): Promise<PriceQuote | null>;
  getDividends(symbol: string): Promise<DividendEvent[]>;
}

export interface ExchangeRateProvider {
  name: string;
  getUsdKrwRate(): Promise<ExchangeRateQuote>;
}
