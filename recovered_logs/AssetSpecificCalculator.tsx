"import { useMemo, useState } from "react";
import { calculateLumpSum, calculateMonthlyInvestment } from "@lifeetf/calculation-engine";
import type { Asset } from "@lifeetf/shared-types";
import { formatKrw, formatKrwKorean, formatNumber, formatPercent } from "../lib/format";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";

interface AssetSpecificCalculatorProps {
  asset: Asset;
}

export const AssetSpecificCalculator = ({ asset }: AssetSpecificCalculatorProps) => {
  const [tab, setTab] = useState<"lumpSum" | "monthly">("lumpSum");
  
  // Lump Sum State
  const [investmentAmount, setInvestmentAmount] = useState(10_000_000);
  
  // Monthly State
  const [monthlyAmount, setMonthlyAmount] = useState(500_000);
  const [durationYears, setDurationYears] = useState(3);
  const [reinvest, setReinvest] = useState(true);

  // Lump Sum Calculation
  const lumpSumResult = useMemo(() => {
    if (!asset || investmentAmount <= 0) return null;
    try {
      return calculateLumpSum(asset, investmentAmount);
    } catch {
      return null;
    }
  }, [investmentAmount, asset]);

  // Monthly Calculation
  const monthlyResult = useMemo(() => {
    if (!asset || monthlyAmount <= 0 || durationYears <= 0) return null;
    try {
      return calculateMonthlyInvestment(
        asset,
        monthlyAmount,
        durationYears * 12,
        reinvest
      );
    } catch {
      return null;
    }
  }, [asset, monthlyAmount, durationYears, reinvest]);

  const handleQuickAddLumpSum = (val: number) => {
    if (val === 0) setInvestmentAmount(0);
    else setInvestmentAmount((prev) => prev + val);
  };

  const handleQuickAddMonthly = (val: number) => {
    if (val === 0) setMonthlyAmount(0);
    else setMonthlyAmount((prev) => prev + val);
  };

  return (
    <Card className="border border-border/50 bg-card/60 backdrop-blur-md shadow-xl rounded-3xl overflow-hidden">
      <Ca
<truncated 12253 bytes>