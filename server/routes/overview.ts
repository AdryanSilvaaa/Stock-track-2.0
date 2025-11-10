import { RequestHandler } from "express";
import type { OverviewResponse } from "@shared/api";

export const handleOverview: RequestHandler = (_req, res) => {
  const response: OverviewResponse = {
    kpis: { deposits: 3, areas: 8, shelves: 97, packages: 156 },
    metrics: { totalCapacity: 3000, occupied: 2250 },
    deposits: [
      { id: "d1", name: "Depósito Central", areas: 4, occupancy: 75 },
      { id: "d2", name: "Depósito Norte", areas: 3, occupancy: 45 },
      { id: "d3", name: "Depósito Sul", areas: 2, occupancy: 95 },
    ],
  };
  res.json(response);
};
