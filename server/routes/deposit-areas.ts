import { RequestHandler } from "express";
import type { DepositAreasResponse } from "@shared/api";

const depositAreas: Record<string, { name: string; areas: { id: string; name: string; shelves: number; occupancy: number; image: string }[] }> = {
  d1: {
    name: "Depósito Central",
    areas: [
      { id: "a1", name: "Área 01", shelves: 12, occupancy: 80, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a2", name: "Área 02", shelves: 8, occupancy: 65, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a3", name: "Área 03", shelves: 15, occupancy: 90, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a4", name: "Área 04", shelves: 6, occupancy: 45, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
    ],
  },
  d2: {
    name: "Depósito Norte",
    areas: [
      { id: "a5", name: "Área 01", shelves: 10, occupancy: 70, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a6", name: "Área 02", shelves: 7, occupancy: 55, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a7", name: "Área 03", shelves: 9, occupancy: 40, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
    ],
  },
  d3: {
    name: "Depósito Sul",
    areas: [
      { id: "a8", name: "Área 01", shelves: 20, occupancy: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
      { id: "a9", name: "Área 02", shelves: 14, occupancy: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
    ],
  },
};

export const handleDepositAreas: RequestHandler = (req, res) => {
  const { depositId } = req.params;
  const deposit = depositAreas[depositId];

  if (!deposit) {
    res.status(404).json({ error: "Depósito não encontrado" });
    return;
  }

  const totalCapacity = deposit.areas.reduce((sum, area) => sum + area.shelves * 100, 0);
  const occupied = deposit.areas.reduce((sum, area) => sum + (area.shelves * 100 * area.occupancy) / 100, 0);
  const totalShelves = deposit.areas.reduce((sum, area) => sum + area.shelves, 0);
  const totalPackages = deposit.areas.length * 15;

  const response: DepositAreasResponse = {
    id: depositId,
    name: deposit.name,
    totalAreas: deposit.areas.length,
    areas: deposit.areas,
    metrics: { totalCapacity, occupied },
    kpis: { shelves: totalShelves, packages: totalPackages },
  };

  res.json(response);
};
