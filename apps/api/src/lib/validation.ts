import { z } from "zod";

export const countrySchema = z.enum(["US", "KR"]);

export const lumpSumSchema = z.object({
  assetSymbol: z.string().min(1),
  investmentAmountKrw: z.number().positive()
});

export const monthlyInvestmentSchema = z.object({
  assetSymbol: z.string().min(1),
  monthlyInvestmentKrw: z.number().positive(),
  investmentMonths: z.number().int().positive().max(1200),
  reinvestDividend: z.boolean().default(false)
});

export const goalSimulationSchema = z.object({
  goalSlug: z.string().min(1),
  assetSymbol: z.string().min(1),
  monthlyInvestmentKrw: z.number().positive()
});
