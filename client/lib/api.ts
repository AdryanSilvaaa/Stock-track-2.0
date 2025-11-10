import type { PackagingPayload, StructurePayload, OverviewResponse, DepositAreasResponse, AreaShelvesResponse, ShelfPackagesResponse } from "@shared/api";

export async function fetchOverview(): Promise<OverviewResponse> {
  const res = await fetch("/api/overview");
  if (!res.ok) throw new Error("Falha ao carregar visão geral");
  return res.json();
}

export async function fetchDepositAreas(depositId: string): Promise<DepositAreasResponse> {
  const res = await fetch(`/api/deposit-areas/${depositId}`);
  if (!res.ok) throw new Error("Falha ao carregar áreas do depósito");
  return res.json();
}

export async function fetchAreaShelves(depositId: string, areaId: string): Promise<AreaShelvesResponse> {
  const res = await fetch(`/api/area-shelves/${depositId}/${areaId}`);
  if (!res.ok) throw new Error("Falha ao carregar estantes da área");
  return res.json();
}

export async function fetchShelfPackages(depositId: string, areaId: string, shelfId: string): Promise<ShelfPackagesResponse> {
  const res = await fetch(`/api/shelf-packages/${depositId}/${areaId}/${shelfId}`);
  if (!res.ok) throw new Error("Falha ao carregar embalagens da estante");
  return res.json();
}

export async function createPackaging(data: PackagingPayload) {
  const res = await fetch("/api/packaging", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Falha ao cadastrar embalagem");
  return res.json();
}

export async function createStructure(data: StructurePayload) {
  const res = await fetch("/api/structure", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Falha ao cadastrar estrutura");
  return res.json();
}
