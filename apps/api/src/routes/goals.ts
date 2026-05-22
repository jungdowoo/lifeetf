import { calculateGoal } from "@lifeetf/calculation-engine";
import { assets, findGoal, goals } from "../lib/mock-db";
import { json, notFound } from "../lib/response";

export const handleGoals = (request: Request, pathParts: string[]): Response => {
  const url = new URL(request.url);

  if (pathParts.length === 1) {
    return json({ data: goals });
  }

  const slug = pathParts[1];
  if (!slug) {
    return notFound("Goal slug is required");
  }

  const goal = findGoal(slug);
  if (!goal) {
    return notFound("Goal not found");
  }

  if (pathParts.length === 2) {
    return json({ data: goal });
  }

  if (pathParts.length === 3 && pathParts[2] === "assets") {
    const monthlyInvestment = Number(url.searchParams.get("monthlyInvestment") ?? 300000);
    const snapshots = assets
      .filter((asset) => asset.isActive)
      .map((asset) => calculateGoal(goal, asset, monthlyInvestment))
      .sort((a, b) => (a.estimatedMonthsToGoal ?? 0) - (b.estimatedMonthsToGoal ?? 0));

    return json({ data: snapshots });
  }

  return notFound("Goal route not found");
};
