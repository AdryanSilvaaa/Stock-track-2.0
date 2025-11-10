import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleCreatePackaging } from "./routes/packaging";
import { handleCreateStructure } from "./routes/structure";
import { handleOverview } from "./routes/overview";
import { handleDepositAreas } from "./routes/deposit-areas";
import { handleAreaShelves } from "./routes/area-shelves";
import { handleShelfPackages } from "./routes/shelf-packages";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Domain routes
  app.get("/api/overview", handleOverview);
  app.get("/api/deposit-areas/:depositId", handleDepositAreas);
  app.get("/api/area-shelves/:depositId/:areaId", handleAreaShelves);
  app.get("/api/shelf-packages/:depositId/:areaId/:shelfId", handleShelfPackages);
  app.post("/api/packaging", handleCreatePackaging);
  app.post("/api/structure", handleCreateStructure);

  return app;
}
