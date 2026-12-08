import cors from "cors";
import express from "express";
import helmet from "helmet";
import type { AppConfig } from "./config.js";
import { errorHandler, notFound } from "./middleware/errors.js";

export function createApp(config: Pick<AppConfig, "corsOrigins">) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: config.corsOrigins.length ? config.corsOrigins : false }));
  app.use(express.json({ limit: "100kb" }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "jirvo-api", time: new Date().toISOString() });
  });

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
