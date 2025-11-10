/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export interface PackagingPayload {
  id: string;
  description: string;
  dimensions: { width: number; height: number; length: number };
  weightKg?: number;
  depositRef: { depositId?: string; areaId?: string; shelfId?: string; rackId?: string };
  products: { sku: string; name: string; quantity: number }[];
}

export interface StructurePayload {
  deposit?: { id: string; name: string };
  area?: { id: string; name: string; depositId: string };
  shelf?: { id: string; name: string; areaId: string };
  rack?: { id: string; name: string; shelfId: string; dimensions?: { width: number; height: number; length: number } };
}

export interface OverviewResponse {
  kpis: { deposits: number; areas: number; shelves: number; packages: number };
  metrics: { totalCapacity: number; occupied: number };
  deposits: { id: string; name: string; areas: number; occupancy: number }[];
}

export interface DepositAreasResponse {
  id: string;
  name: string;
  totalAreas: number;
  areas: { id: string; name: string; shelves: number; occupancy: number; image?: string }[];
  metrics: { totalCapacity: number; occupied: number };
  kpis: { shelves: number; packages: number };
}

export interface AreaShelvesResponse {
  depositId: string;
  depositName: string;
  areaId: string;
  areaName: string;
  totalShelves: number;
  shelves: { id: string; name: string; racks: number; occupancy: number; image?: string }[];
  metrics: { totalCapacity: number; occupied: number };
  kpis: { racks: number; packages: number };
}

export interface ShelfPackagesResponse {
  depositId: string;
  depositName: string;
  areaId: string;
  areaName: string;
  shelfId: string;
  shelfName: string;
  totalPackages: number;
  packages: {
    id: string;
    productName: string;
    description: string;
    category: string;
    price: number;
    quantityTotal: number;
    quantityCases: number;
    rackName: string;
  }[];
}
