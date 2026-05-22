import { handleAssets } from "./routes/assets";
import { handleGoals } from "./routes/goals";
import { handleHealth } from "./routes/health";
import { handleRates } from "./routes/rates";
import { handleSimulations } from "./routes/simulations";
import { json, notFound } from "./lib/response";

export interface Env {
  DATA_PROVIDER_MODE?: string;
}

const route = async (request: Request): Promise<Response> => {
  const url = new URL(request.url);
  const pathParts = url.pathname.split("/").filter(Boolean);

  if (request.method === "OPTIONS") {
    return json({});
  }

  if (pathParts[0] !== "api" || pathParts[1] !== "v1") {
    return notFound("Route not found");
  }

  if (pathParts[2] === "health") {
    return handleHealth();
  }

  if (pathParts[2] === "assets") {
    return handleAssets(request, pathParts.slice(2));
  }

  if (pathParts[2] === "goals") {
    return handleGoals(request, pathParts.slice(2));
  }

  if (pathParts[2] === "rates") {
    return handleRates(pathParts.slice(2));
  }

  if (pathParts[2] === "simulations") {
    return handleSimulations(request, pathParts.slice(2));
  }

  return notFound("Route not found");
};

export default {
  fetch: route
};
