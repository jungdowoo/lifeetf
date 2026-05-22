import {
  calculateGoal,
  calculateLumpSum,
  calculateMonthlyInvestment
} from "@lifeetf/calculation-engine";
import { findAsset, findGoal } from "../lib/mock-db";
import { badRequest, json, notFound } from "../lib/response";
import { goalSimulationSchema, lumpSumSchema, monthlyInvestmentSchema } from "../lib/validation";

const readJson = async (request: Request): Promise<unknown> => request.json().catch(() => null);

export const handleSimulations = async (request: Request, pathParts: string[]): Promise<Response> => {
  if (request.method !== "POST") {
    return badRequest("Simulation endpoints require POST");
  }

  const action = pathParts[1];
  const body = await readJson(request);

  if (action === "lump-sum") {
    const parsed = lumpSumSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest("Invalid lump-sum input", parsed.error.flatten());
    }

    const asset = findAsset(parsed.data.assetSymbol);
    return asset ? json({ data: calculateLumpSum(asset, parsed.data.investmentAmountKrw) }) : notFound("Asset not found");
  }

  if (action === "monthly-investment") {
    const parsed = monthlyInvestmentSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest("Invalid monthly investment input", parsed.error.flatten());
    }

    const asset = findAsset(parsed.data.assetSymbol);
    return asset
      ? json({
          data: calculateMonthlyInvestment(
            asset,
            parsed.data.monthlyInvestmentKrw,
            parsed.data.investmentMonths,
            parsed.data.reinvestDividend
          )
        })
      : notFound("Asset not found");
  }

  if (action === "goal") {
    const parsed = goalSimulationSchema.safeParse(body);
    if (!parsed.success) {
      return badRequest("Invalid goal simulation input", parsed.error.flatten());
    }

    const asset = findAsset(parsed.data.assetSymbol);
    const goal = findGoal(parsed.data.goalSlug);
    if (!asset) {
      return notFound("Asset not found");
    }
    if (!goal) {
      return notFound("Goal not found");
    }

    return json({ data: calculateGoal(goal, asset, parsed.data.monthlyInvestmentKrw) });
  }

  return notFound("Simulation route not found");
};
