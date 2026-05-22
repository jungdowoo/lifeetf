import type { Asset, DividendEvent } from "@lifeetf/shared-types";
import type {
  ExchangeRateProvider,
  ExchangeRateQuote,
  MarketDataProvider,
  PriceQuote
} from "./types";

export class MockMarketDataProvider implements MarketDataProvider {
  public readonly name = "mock";

  public constructor(private readonly assets: Asset[]) {}

  public async getAssets(): Promise<Asset[]> {
    return this.assets;
  }

  public async getPrice(symbol: string): Promise<PriceQuote | null> {
    const asset = this.assets.find((item) => item.symbol === symbol);
    if (!asset) {
      return null;
    }

    return {
      symbol: asset.symbol,
      priceDate: asset.metrics.calculationBasisDate,
      closePrice: asset.metrics.latestPrice,
      adjustedClose: asset.metrics.latestPrice,
      currency: asset.currency,
      source: this.name,
      fetchedAt: new Date().toISOString()
    };
  }

  public async getDividends(symbol: string): Promise<DividendEvent[]> {
    const asset = this.assets.find((item) => item.symbol === symbol);
    if (!asset) {
      return [];
    }

    return [
      {
        assetSymbol: asset.symbol,
        exDividendDate: asset.metrics.calculationBasisDate,
        paymentDate: null,
        dividendAmount: asset.metrics.annualDividendTtm / 4,
        currency: asset.currency,
        source: this.name,
        fetchedAt: new Date().toISOString()
      }
    ];
  }
}

export class MockExchangeRateProvider implements ExchangeRateProvider {
  public readonly name = "mock-frankfurter";

  public async getUsdKrwRate(): Promise<ExchangeRateQuote> {
    return {
      rateDate: "2026-05-21",
      baseCurrency: "USD",
      quoteCurrency: "KRW",
      rate: 1360,
      source: this.name,
      fetchedAt: new Date().toISOString()
    };
  }
}
