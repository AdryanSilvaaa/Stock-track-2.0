import { RequestHandler } from "express";
import type { ShelfPackagesResponse } from "@shared/api";

const depositData: Record<string, { name: string; areas: Record<string, { name: string; shelves: Record<string, { name: string; packages: { id: string; productName: string; description: string; category: string; price: number; quantityTotal: number; quantityCases: number; rackName: string }[] }> }> }> = {
  d1: {
    name: "Depósito Central",
    areas: {
      a1: {
        name: "Área 01",
        shelves: {
          s1: {
            name: "Estante 01",
            packages: [
              { id: "p1", productName: "Produto A", description: "Descrição do Produto A", category: "Eletrônicos", price: 150.00, quantityTotal: 500, quantityCases: 25, rackName: "Prateleira 1" },
              { id: "p2", productName: "Produto B", description: "Descrição do Produto B", category: "Eletrônicos", price: 200.00, quantityTotal: 300, quantityCases: 15, rackName: "Prateleira 2" },
              { id: "p3", productName: "Produto C", description: "Descrição do Produto C", category: "Acessórios", price: 50.00, quantityTotal: 1000, quantityCases: 50, rackName: "Prateleira 3" },
            ],
          },
          s2: {
            name: "Estante 02",
            packages: [
              { id: "p4", productName: "Produto D", description: "Descrição do Produto D", category: "Periféricos", price: 100.00, quantityTotal: 400, quantityCases: 20, rackName: "Prateleira 1" },
              { id: "p5", productName: "Produto E", description: "Descrição do Produto E", category: "Periféricos", price: 120.00, quantityTotal: 250, quantityCases: 13, rackName: "Prateleira 2" },
            ],
          },
          s3: {
            name: "Estante 03",
            packages: [
              { id: "p6", productName: "Produto F", description: "Descrição do Produto F", category: "Componentes", price: 75.00, quantityTotal: 600, quantityCases: 30, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a2: {
        name: "Área 02",
        shelves: {
          s4: {
            name: "Estante 01",
            packages: [
              { id: "p7", productName: "Produto G", description: "Descrição do Produto G", category: "Software", price: 200.00, quantityTotal: 100, quantityCases: 5, rackName: "Prateleira 1" },
            ],
          },
          s5: {
            name: "Estante 02",
            packages: [
              { id: "p8", productName: "Produto H", description: "Descrição do Produto H", category: "Acessórios", price: 45.00, quantityTotal: 800, quantityCases: 40, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a3: {
        name: "Área 03",
        shelves: {
          s6: {
            name: "Estante 01",
            packages: [
              { id: "p9", productName: "Produto I", description: "Descrição do Produto I", category: "Eletrônicos", price: 300.00, quantityTotal: 150, quantityCases: 8, rackName: "Prateleira 1" },
              { id: "p10", productName: "Produto J", description: "Descrição do Produto J", category: "Eletrônicos", price: 250.00, quantityTotal: 200, quantityCases: 10, rackName: "Prateleira 2" },
            ],
          },
          s7: {
            name: "Estante 02",
            packages: [
              { id: "p11", productName: "Produto K", description: "Descrição do Produto K", category: "Periféricos", price: 180.00, quantityTotal: 350, quantityCases: 18, rackName: "Prateleira 1" },
            ],
          },
          s8: {
            name: "Estante 03",
            packages: [
              { id: "p12", productName: "Produto L", description: "Descrição do Produto L", category: "Acessórios", price: 60.00, quantityTotal: 900, quantityCases: 45, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a4: {
        name: "Área 04",
        shelves: {
          s9: {
            name: "Estante 01",
            packages: [
              { id: "p13", productName: "Produto M", description: "Descrição do Produto M", category: "Componentes", price: 85.00, quantityTotal: 550, quantityCases: 28, rackName: "Prateleira 1" },
            ],
          },
          s10: {
            name: "Estante 02",
            packages: [
              { id: "p14", productName: "Produto N", description: "Descrição do Produto N", category: "Eletrônicos", price: 220.00, quantityTotal: 280, quantityCases: 14, rackName: "Prateleira 1" },
            ],
          },
        },
      },
    },
  },
  d2: {
    name: "Depósito Norte",
    areas: {
      a5: {
        name: "Área 01",
        shelves: {
          s11: {
            name: "Estante 01",
            packages: [
              { id: "p15", productName: "Produto O", description: "Descrição do Produto O", category: "Periféricos", price: 110.00, quantityTotal: 420, quantityCases: 21, rackName: "Prateleira 1" },
            ],
          },
          s12: {
            name: "Estante 02",
            packages: [
              { id: "p16", productName: "Produto P", description: "Descrição do Produto P", category: "Acessórios", price: 55.00, quantityTotal: 700, quantityCases: 35, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a6: {
        name: "Área 02",
        shelves: {
          s13: {
            name: "Estante 01",
            packages: [
              { id: "p17", productName: "Produto Q", description: "Descrição do Produto Q", category: "Eletrônicos", price: 180.00, quantityTotal: 320, quantityCases: 16, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a7: {
        name: "Área 03",
        shelves: {
          s14: {
            name: "Estante 01",
            packages: [
              { id: "p18", productName: "Produto R", description: "Descrição do Produto R", category: "Componentes", price: 95.00, quantityTotal: 480, quantityCases: 24, rackName: "Prateleira 1" },
            ],
          },
          s15: {
            name: "Estante 02",
            packages: [
              { id: "p19", productName: "Produto S", description: "Descrição do Produto S", category: "Software", price: 150.00, quantityTotal: 180, quantityCases: 9, rackName: "Prateleira 1" },
            ],
          },
        },
      },
    },
  },
  d3: {
    name: "Depósito Sul",
    areas: {
      a8: {
        name: "Área 01",
        shelves: {
          s16: {
            name: "Estante 01",
            packages: [
              { id: "p20", productName: "Produto T", description: "Descrição do Produto T", category: "Eletrônicos", price: 320.00, quantityTotal: 200, quantityCases: 10, rackName: "Prateleira 1" },
              { id: "p21", productName: "Produto U", description: "Descrição do Produto U", category: "Eletrônicos", price: 280.00, quantityTotal: 240, quantityCases: 12, rackName: "Prateleira 2" },
            ],
          },
          s17: {
            name: "Estante 02",
            packages: [
              { id: "p22", productName: "Produto V", description: "Descrição do Produto V", category: "Periféricos", price: 160.00, quantityTotal: 360, quantityCases: 18, rackName: "Prateleira 1" },
            ],
          },
        },
      },
      a9: {
        name: "Área 02",
        shelves: {
          s18: {
            name: "Estante 01",
            packages: [
              { id: "p23", productName: "Produto W", description: "Descrição do Produto W", category: "Acessórios", price: 70.00, quantityTotal: 650, quantityCases: 33, rackName: "Prateleira 1" },
            ],
          },
          s19: {
            name: "Estante 02",
            packages: [
              { id: "p24", productName: "Produto X", description: "Descrição do Produto X", category: "Componentes", price: 110.00, quantityTotal: 380, quantityCases: 19, rackName: "Prateleira 1" },
            ],
          },
        },
      },
    },
  },
};

export const handleShelfPackages: RequestHandler = (req, res) => {
  const { depositId, areaId, shelfId } = req.params;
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

  const shelf = area.shelves[shelfId];
  if (!shelf) {
    res.status(404).json({ error: "Estante não encontrada" });
    return;
  }

  const response: ShelfPackagesResponse = {
    depositId,
    depositName: deposit.name,
    areaId,
    areaName: area.name,
    shelfId,
    shelfName: shelf.name,
    totalPackages: shelf.packages.length,
    packages: shelf.packages,
  };

  res.json(response);
};
