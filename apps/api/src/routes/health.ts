import { json } from "../lib/response";

export const handleHealth = (): Response =>
  json({
    data: {
      ok: true,
      service: "lifeetf-api",
      checkedAt: new Date().toISOString()
    }
  });
