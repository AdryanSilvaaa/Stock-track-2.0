import { RequestHandler } from "express";
import type { AreaShelvesResponse } from "@shared/api";

const depositData: Record<string, { name: string; areas: Record<string, { name: string; shelves: { id: string; name: string; racks: number; occupancy: number; image: string }[] }> }> = {
  d1: {
    name: "Depósito Central",
    areas: {
      a1: {
        name: "Área 01",
        shelves: [
          { id: "s1", name: "Estante 01", racks: 5, occupancy: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s2", name: "Estante 02", racks: 4, occupancy: 75, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s3", name: "Estante 03", racks: 3, occupancy: 80, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a2: {
        name: "Área 02",
        shelves: [
          { id: "s4", name: "Estante 01", racks: 4, occupancy: 70, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s5", name: "Estante 02", racks: 4, occupancy: 60, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a3: {
        name: "Área 03",
        shelves: [
          { id: "s6", name: "Estante 01", racks: 5, occupancy: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s7", name: "Estante 02", racks: 5, occupancy: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s8", name: "Estante 03", racks: 5, occupancy: 90, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a4: {
        name: "Área 04",
        shelves: [
          { id: "s9", name: "Estante 01", racks: 3, occupancy: 50, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s10", name: "Estante 02", racks: 3, occupancy: 40, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
    },
  },
  d2: {
    name: "Depósito Norte",
    areas: {
      a5: {
        name: "Área 01",
        shelves: [
          { id: "s11", name: "Estante 01", racks: 5, occupancy: 75, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s12", name: "Estante 02", racks: 5, occupancy: 65, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a6: {
        name: "Área 02",
        shelves: [
          { id: "s13", name: "Estante 01", racks: 4, occupancy: 55, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a7: {
        name: "Área 03",
        shelves: [
          { id: "s14", name: "Estante 01", racks: 4, occupancy: 40, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s15", name: "Estante 02", racks: 3, occupancy: 40, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
    },
  },
  d3: {
    name: "Depósito Sul",
    areas: {
      a8: {
        name: "Área 01",
        shelves: [
          { id: "s16", name: "Estante 01", racks: 10, occupancy: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s17", name: "Estante 02", racks: 10, occupancy: 95, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
      a9: {
        name: "Área 02",
        shelves: [
          { id: "s18", name: "Estante 01", racks: 7, occupancy: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
          { id: "s19", name: "Estante 02", racks: 7, occupancy: 85, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=150&fit=crop" },
        ],
      },
    },
  },
};

export const handleAreaShelves: RequestHandler = (req, res) => {
  const { depositId, areaId } = req.params;
  const deposit = depositData[depositId];

  if (!deposit) {
    res.status(404).json({ error: "Depósito não encontrado" });
    return;
  }

  const area = deposit.areas[areaId];
  if (!area) {
    res.status(404).json({ error: "Área não encontrada" });
    return;
  }

  const totalCapacity = area.shelves.reduce((sum, shelf) => sum + shelf.racks * 100, 0);
  const occupied = area.shelves.reduce((sum, shelf) => sum + (shelf.racks * 100 * shelf.occupancy) / 100, 0);
  const totalRacks = area.shelves.reduce((sum, shelf) => sum + shelf.racks, 0);
  const totalPackages = area.shelves.length * 10;

  const response: AreaShelvesResponse = {
    depositId,
    depositName: deposit.name,
    areaId,
    areaName: area.name,
    totalShelves: area.shelves.length,
    shelves: area.shelves,
    metrics: { totalCapacity, occupied },
    kpis: { racks: totalRacks, packages: totalPackages },
  };

  res.json(response);
};
