import { MockMarketDataProvider } from "@lifeetf/provider-adapters";
import { assets, findAsset } from "../lib/mock-db";
import { json, notFound } from "../lib/response";
import { countrySchema } from "../lib/validation";

const provider = new MockMarketDataProvider(assets);

export const handleAssets = async (request: Request, pathParts: string[]): Promise<Response> => {
  const url = new URL(request.url);

  if (pathParts.length === 1) {
    const country = url.searchParams.get("country");
    const result = country
      ? countrySchema.safeParse(country).success
        ? assets.filter((asset) => asset.country === country)
        : []
      : assets;

    return json({ data: result });
  }

  const symbol = pathParts[1];
  if (!symbol) {
    return notFound("Asset symbol is required");
  }

  if (pathParts.length === 2) {
    const asset = findAsset(symbol);
    return asset ? json({ data: asset }) : notFound("Asset not found");
  }

  if (pathParts.length === 3 && pathParts[2] === "dividends") {
    const asset = findAsset(symbol);
    if (!asset) {
      return notFound("Asset not found");
    }

    return json({ data: await provider.getDividends(asset.symbol) });
  }

  return notFound("Asset route not found");
};
