"import { useMemo, useState } from "react";
import { calculateGoal } from "@lifeetf/calculation-engine";
import type { Asset, LifeGoal } from "@lifeetf/shared-types";
import { formatKrw, formatKrwKorean, formatNumber, formatPercent } from "../lib/format";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface GoalInteractiveDashboardProps {
  goal: LifeGoal;
  assets: Asset[];
}

export const GoalInteractiveDashboard = ({ goal, assets }: GoalInteractiveDashboardProps) => {
  const [monthlySavings, setMonthlySavings] = useState(300_000);
  const [filterCountry, setFilterCountry] = useState<"ALL" | "US" | "KR">("ALL");

  const handleQuickAdd = (val: number) => {
    if (val === 0) setMonthlySavings(0);
    else setMonthlySavings((prev) => prev + val);
  };

  // Run calculation dynamically
  const simulationResults = useMemo(() => {
    return assets.map((asset) => {
      try {
        const result = calculateGoal(goal, asset, monthlySavings || 10_000);
        return {
          asset,
          result
        };
      } catch (e) {
        return {
          asset,
          result: null
        };
      }
    });
  }, [goal, assets, monthlySavings]);

  // Filtered results
  const filteredResults = useMemo(() => {
    return simulationResults.filter(({ asset }) => {
      if (filterCountry === "ALL") return true;
      return asset.country === filterCountry;
    });
  }, [simulationResults, filterCountry]);

  // Highlight analysis (e.g. lowest required investment)
  const analysis = useMemo(() => {
    const valid = simulationResults.filter(r => r.result !== null && r.result.requiredInvestmentKrw > 0);
    if (valid.length === 0) return null;
    
    // Find asset with lowest required investment (highest dividend yield)
    const lowestInvestment = [...valid].sort((a, b) => 
      (a.result?.requiredInvestmentKrw ?? I
<truncated 11801 bytes>