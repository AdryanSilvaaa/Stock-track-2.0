import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Building2, Map, PlusCircle, Building2 as BuildingIcon, MapPin, Boxes, ChevronLeft } from "lucide-react";
import { fetchOverview, createStructure, fetchDepositAreas, fetchAreaShelves, fetchShelfPackages } from "@/lib/api";
import type { OverviewResponse, DepositAreasResponse, AreaShelvesResponse, ShelfPackagesResponse } from "@shared/api";
import { Link } from "react-router-dom";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AreaIcon } from "@/components/icons/AreaIcon";
import { ShelfIcon } from "@/components/icons/ShelfIcon";
import { PackagingDialog } from "@/components/dialogs/PackagingDialog";

export default function Index() {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDepositId, setSelectedDepositId] = useState<string | null>(null);
  const [depositAreas, setDepositAreas] = useState<DepositAreasResponse | null>(null);
  const [loadingAreas, setLoadingAreas] = useState(false);
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(null);
  const [areaShelves, setAreaShelves] = useState<AreaShelvesResponse | null>(null);
  const [loadingShelves, setLoadingShelves] = useState(false);
  const [selectedShelfId, setSelectedShelfId] = useState<string | null>(null);
  const [shelfPackages, setShelfPackages] = useState<ShelfPackagesResponse | null>(null);
  const [loadingPackages, setLoadingPackages] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchOverview();
        setData(res);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!selectedDepositId) {
      setDepositAreas(null);
      setSelectedAreaId(null);
      return;
    }
    (async () => {
      try {
        setLoadingAreas(true);
        const res = await fetchDepositAreas(selectedDepositId);
        setDepositAreas(res);
      } finally {
        setLoadingAreas(false);
      }
    })();
  }, [selectedDepositId]);

  useEffect(() => {
    if (!selectedDepositId || !selectedAreaId) {
      setAreaShelves(null);
      setSelectedShelfId(null);
      return;
    }
    (async () => {
      try {
        setLoadingShelves(true);
        const res = await fetchAreaShelves(selectedDepositId, selectedAreaId);
        setAreaShelves(res);
      } finally {
        setLoadingShelves(false);
      }
    })();
  }, [selectedDepositId, selectedAreaId]);

  useEffect(() => {
    if (!selectedDepositId || !selectedAreaId || !selectedShelfId) {
      setShelfPackages(null);
      return;
    }
    (async () => {
      try {
        setLoadingPackages(true);
        const res = await fetchShelfPackages(selectedDepositId, selectedAreaId, selectedShelfId);
        setShelfPackages(res);
      } finally {
        setLoadingPackages(false);
      }
    })();
  }, [selectedDepositId, selectedAreaId, selectedShelfId]);

  if (selectedDepositId && depositAreas && selectedAreaId && areaShelves && selectedShelfId && shelfPackages) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => setSelectedDepositId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>Depósitos</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <button onClick={() => setSelectedAreaId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>{depositAreas.name}</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <button onClick={() => setSelectedShelfId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>{areaShelves.areaName}</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <span className="font-medium">{shelfPackages.shelfName}</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Embalagens da {shelfPackages.shelfName}</h1>
              <p className="text-sm text-muted-foreground">{shelfPackages.totalPackages} embalagens cadastradas</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelectedShelfId(null)} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Voltar
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tabela de Embalagens</CardTitle>
              <CardDescription>Detalhes completos dos produtos armazenados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium">Nome do Produto</th>
                      <th className="px-4 py-2 text-left font-medium">Descrição</th>
                      <th className="px-4 py-2 text-left font-medium">Categoria</th>
                      <th className="px-4 py-2 text-right font-medium">Preço</th>
                      <th className="px-4 py-2 text-right font-medium">Qtd. Total</th>
                      <th className="px-4 py-2 text-right font-medium">Qtd. Caixas</th>
                      <th className="px-4 py-2 text-left font-medium">Depósito</th>
                      <th className="px-4 py-2 text-left font-medium">Área</th>
                      <th className="px-4 py-2 text-left font-medium">Estante</th>
                      <th className="px-4 py-2 text-left font-medium">Prateleira</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shelfPackages.packages.map((pkg) => (
                      <tr key={pkg.id} className="border-b hover:bg-muted/50">
                        <td className="px-4 py-3">{pkg.productName}</td>
                        <td className="px-4 py-3 text-muted-foreground">{pkg.description}</td>
                        <td className="px-4 py-3">{pkg.category}</td>
                        <td className="px-4 py-3 text-right">R$ {pkg.price.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right">{pkg.quantityTotal}</td>
                        <td className="px-4 py-3 text-right">{pkg.quantityCases}</td>
                        <td className="px-4 py-3">{shelfPackages.depositName}</td>
                        <td className="px-4 py-3">{shelfPackages.areaName}</td>
                        <td className="px-4 py-3">{shelfPackages.shelfName}</td>
                        <td className="px-4 py-3">{pkg.rackName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  if (selectedDepositId && depositAreas && selectedAreaId && areaShelves) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => setSelectedDepositId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>Depósitos</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <button onClick={() => setSelectedAreaId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>{depositAreas.name}</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <span className="font-medium">{areaShelves.areaName}</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Estantes da {areaShelves.areaName}</h1>
              <p className="text-sm text-muted-foreground">{areaShelves.totalShelves} estantes cadastradas</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelectedAreaId(null)} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Voltar
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {areaShelves.shelves.map((shelf) => (
              <Card key={shelf.id} className="overflow-hidden cursor-pointer transition-shadow hover:shadow-lg" onClick={() => setSelectedShelfId(shelf.id)}>
                <CardContent className="p-0">
                  <div className="flex gap-4">
                    <img src={shelf.image} alt={shelf.name} className="h-32 w-32 object-cover" />
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="font-semibold">{shelf.name}</h3>
                        <button className="rounded hover:bg-muted p-1">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                          </svg>
                        </button>
                      </div>
                      <div className="mb-3 text-sm text-muted-foreground">{shelf.racks} prateleiras</div>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Ocupação</div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${shelf.occupancy >= 100 ? "bg-destructive" : shelf.occupancy >= 70 ? "bg-yellow-500" : "bg-emerald-500"}`}
                            style={{ width: `${Math.min(shelf.occupancy, 100)}%` }}
                          />
                        </div>
                        <div className="text-xs font-medium text-right">{shelf.occupancy}%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Estatísticas de Armazenamento</CardTitle>
                <CardDescription>Ocupação por estante</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        dataKey="value"
                        data={[
                          ...areaShelves.shelves.map((shelf) => ({ name: shelf.name, value: shelf.occupancy })),
                          { name: "Vazio", value: Math.max(0, 100 - areaShelves.shelves.reduce((sum, s) => sum + s.occupancy, 0) / areaShelves.shelves.length) },
                        ]}
                        innerRadius={40}
                        outerRadius={70}
                        startAngle={90}
                        endAngle={-270}
                        paddingAngle={3}
                      >
                        {areaShelves.shelves.map((_, index) => {
                          const colors = ["#22c55e", "#eab308", "#ef4444", "#3b82f6"];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                        <Cell fill="#e5e7eb" />
                      </Pie>
                      <Tooltip formatter={(v: any) => `${v.toFixed(1)}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Métricas de Performance</CardTitle>
                <CardDescription>Dados consolidados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Capacidade Total</div>
                    <div className="text-xl font-semibold">{Math.round(areaShelves.metrics.totalCapacity)} m³</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Volume Ocupado</div>
                    <div className="text-xl font-semibold">{Math.round(areaShelves.metrics.occupied)} m³</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Taxa Média</div>
                    <div className="text-xl font-semibold">{Math.round((areaShelves.metrics.occupied / Math.max(1, areaShelves.metrics.totalCapacity)) * 100)}%</div>
                  </div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">Capacidade Total</div>
                <div className="mt-2 h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                        data={[
                          { name: "Ocupado", value: areaShelves.metrics.occupied },
                          { name: "Livre", value: Math.max(0, areaShelves.metrics.totalCapacity - areaShelves.metrics.occupied) },
                        ]}
                        outerRadius={70}
                        innerRadius={45}
                        paddingAngle={2}
                      >
                        <Cell fill="#22c55e" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                      <Tooltip formatter={(v: any) => `${v} m³`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visão Geral</CardTitle>
                <CardDescription>Dados da {areaShelves.areaName}</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-6 text-center sm:grid-cols-2">
                <div className="rounded-2xl pb-4" style={{ backgroundColor: "rgba(111, 238, 154, 0.44)" }}>
                  <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{areaShelves.kpis.racks}</div>
                  <div className="text-xs text-muted-foreground">Prateleiras</div>
                </div>
                <div className="rounded-2xl pb-4 overflow-hidden" style={{ backgroundColor: "rgba(168, 85, 247, 0.23)" }}>
                  <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(21, 2, 23, 0.8)" }}>{areaShelves.kpis.packages}</div>
                  <div className="text-xs text-muted-foreground">Embalagens</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (selectedDepositId && depositAreas) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => setSelectedDepositId(null)} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
              <span>Depósitos</span>
            </button>
            <span className="text-muted-foreground">›</span>
            <span className="font-medium">{depositAreas.name}</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Áreas do {depositAreas.name}</h1>
              <p className="text-sm text-muted-foreground">{depositAreas.totalAreas} áreas cadastradas</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setSelectedDepositId(null)} className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Voltar
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {depositAreas.areas.map((area) => (
              <Card key={area.id} className="overflow-hidden cursor-pointer transition-shadow hover:shadow-lg" onClick={() => setSelectedAreaId(area.id)}>
                <CardContent className="p-0">
                  <div className="flex gap-4">
                    <img src={area.image} alt={area.name} className="h-32 w-32 object-cover" />
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <h3 className="font-semibold">{area.name}</h3>
                        <button className="rounded hover:bg-muted p-1">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                          </svg>
                        </button>
                      </div>
                      <div className="mb-3 text-sm text-muted-foreground">{area.shelves} estantes</div>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Ocupação</div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${area.occupancy >= 100 ? "bg-destructive" : area.occupancy >= 70 ? "bg-yellow-500" : "bg-emerald-500"}`}
                            style={{ width: `${Math.min(area.occupancy, 100)}%` }}
                          />
                        </div>
                        <div className="text-xs font-medium text-right">{area.occupancy}%</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Estatísticas de Armazenamento</CardTitle>
                <CardDescription>Ocupação por área</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        dataKey="value"
                        data={[
                          ...depositAreas.areas.map((area) => ({ name: area.name, value: area.occupancy })),
                          { name: "Vazio", value: Math.max(0, 100 - depositAreas.areas.reduce((sum, a) => sum + a.occupancy, 0) / depositAreas.areas.length) },
                        ]}
                        innerRadius={40}
                        outerRadius={70}
                        startAngle={90}
                        endAngle={-270}
                        paddingAngle={3}
                      >
                        {depositAreas.areas.map((_, index) => {
                          const colors = ["#22c55e", "#eab308", "#ef4444", "#3b82f6"];
                          return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                        })}
                        <Cell fill="#e5e7eb" />
                      </Pie>
                      <Tooltip formatter={(v: any) => `${v.toFixed(1)}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Métricas de Performance</CardTitle>
                <CardDescription>Dados consolidados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Capacidade Total</div>
                    <div className="text-xl font-semibold">{Math.round(depositAreas.metrics.totalCapacity)} m³</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Volume Ocupado</div>
                    <div className="text-xl font-semibold">{Math.round(depositAreas.metrics.occupied)} m³</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Taxa Média</div>
                    <div className="text-xl font-semibold">{Math.round((depositAreas.metrics.occupied / Math.max(1, depositAreas.metrics.totalCapacity)) * 100)}%</div>
                  </div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">Capacidade Total</div>
                <div className="mt-2 h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                        data={[
                          { name: "Ocupado", value: depositAreas.metrics.occupied },
                          { name: "Livre", value: Math.max(0, depositAreas.metrics.totalCapacity - depositAreas.metrics.occupied) },
                        ]}
                        outerRadius={70}
                        innerRadius={45}
                        paddingAngle={2}
                      >
                        <Cell fill="#22c55e" />
                        <Cell fill="#e5e7eb" />
                      </Pie>
                      <Tooltip formatter={(v: any) => `${v} m³`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visão Geral</CardTitle>
                <CardDescription>Dados do {depositAreas.name}</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-6 text-center sm:grid-cols-2">
                <div className="rounded-2xl pb-4" style={{ backgroundColor: "rgba(110, 176, 231, 0.3)" }}>
                  <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{depositAreas.kpis.shelves}</div>
                  <div className="text-xs text-muted-foreground">Estantes</div>
                </div>
                <div className="rounded-2xl pb-4 overflow-hidden" style={{ backgroundColor: "rgba(111, 238, 154, 0.44)" }}>
                  <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{depositAreas.kpis.packages}</div>
                  <div className="text-xs text-muted-foreground">Embalagens</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-sm text-muted-foreground">Depósitos</div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle>Depósitos Cadastrados</CardTitle>
              <CardDescription>
                Indicadores: menos de 70%, mais de 70% e 100% lotado
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(data?.deposits ?? []).map((d) => (
                <button key={d.id} onClick={() => setSelectedDepositId(d.id)} className="rounded-lg border p-4 text-left transition-colors hover:bg-slate-100">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="font-medium">{d.name}</div>
                    <span className="text-xs text-muted-foreground">{d.areas} áreas</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${d.occupancy >= 100 ? "bg-destructive" : d.occupancy >= 70 ? "bg-yellow-500" : "bg-emerald-500"}`}
                      style={{ width: `${Math.min(d.occupancy, 100)}%` }}
                    />
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">Ocupação {d.occupancy}%</div>
                </button>
              ))}
              {loading && (
                <div className="text-sm text-muted-foreground">Carregando…</div>
              )}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle>Ações Rápidas</CardTitle>
                <CardDescription>Cadastre itens do seu estoque</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="h-28 flex-col items-center justify-center gap-2 bg-red-500 text-white hover:bg-red-600"><BuildingIcon className="h-6 w-6"/> Cadastrar<br/>Depósito</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Novo Depósito</DialogTitle>
                      <DialogDescription>Informe os dados do depósito</DialogDescription>
                    </DialogHeader>
                    <form
                      className="grid grid-cols-1 gap-4"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        await createStructure({ deposit: { id: String(fd.get("id")), name: String(fd.get("name")) } });
                        (e.target as HTMLFormElement).reset();
                        (document.activeElement as HTMLElement)?.blur();
                      }}
                    >
                      <div>
                        <Label htmlFor="dep-id">ID</Label>
                        <Input id="dep-id" name="id" required placeholder="DEP-01" />
                      </div>
                      <div>
                        <Label htmlFor="dep-name">Nome</Label>
                        <Input id="dep-name" name="name" required placeholder="Depósito Central" />
                      </div>
                      <Button type="submit">Salvar</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="h-28 flex-col items-center justify-center gap-2 bg-blue-500 text-white hover:bg-blue-600"><AreaIcon className="h-6 w-6"/> Cadastrar<br/>Área</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Nova ����rea</DialogTitle>
                      <DialogDescription>Associe a um depósito</DialogDescription>
                    </DialogHeader>
                    <form
                      className="grid grid-cols-1 gap-4"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        await createStructure({ area: { id: String(fd.get("id")), name: String(fd.get("name")), depositId: String(fd.get("depositId")) } });
                        (e.target as HTMLFormElement).reset();
                        (document.activeElement as HTMLElement)?.blur();
                      }}
                    >
                      <div>
                        <Label htmlFor="area-id">ID</Label>
                        <Input id="area-id" name="id" required placeholder="AR-01" />
                      </div>
                      <div>
                        <Label htmlFor="area-name">Nome</Label>
                        <Input id="area-name" name="name" required placeholder="Área 01" />
                      </div>
                      <div>
                        <Label htmlFor="area-dep">ID do Depósito</Label>
                        <Input id="area-dep" name="depositId" required placeholder="DEP-01" />
                      </div>
                      <Button type="submit">Salvar</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="h-28 flex-col items-center justify-center gap-2 bg-emerald-500 text-white hover:bg-emerald-600"><ShelfIcon className="h-6 w-6"/> Cadastrar<br/>Estante</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Nova Estante</DialogTitle>
                      <DialogDescription>Associe a uma área</DialogDescription>
                    </DialogHeader>
                    <form
                      className="grid grid-cols-1 gap-4"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        await createStructure({ shelf: { id: String(fd.get("id")), name: String(fd.get("name")), areaId: String(fd.get("areaId")) } });
                        (e.target as HTMLFormElement).reset();
                        (document.activeElement as HTMLElement)?.blur();
                      }}
                    >
                      <div>
                        <Label htmlFor="shelf-id">ID</Label>
                        <Input id="shelf-id" name="id" required placeholder="EST-01" />
                      </div>
                      <div>
                        <Label htmlFor="shelf-name">Nome</Label>
                        <Input id="shelf-name" name="name" required placeholder="Estante A" />
                      </div>
                      <div>
                        <Label htmlFor="shelf-area">ID da Área</Label>
                        <Input id="shelf-area" name="areaId" required placeholder="AR-01" />
                      </div>
                      <Button type="submit">Salvar</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="h-28 flex-col items-center justify-center gap-2 bg-teal-500 text-white hover:bg-teal-600"><Boxes className="h-6 w-6"/> Cadastrar<br/>Prateleira</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Nova Prateleira</DialogTitle>
                      <DialogDescription>Associe a uma estante e informe as medidas</DialogDescription>
                    </DialogHeader>
                    <form
                      className="grid grid-cols-1 gap-4"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        await createStructure({ rack: { id: String(fd.get("id")), name: String(fd.get("name")), shelfId: String(fd.get("shelfId")), dimensions: { width: Number(fd.get("width")||0), height: Number(fd.get("height")||0), length: Number(fd.get("length")||0) } } });
                        (e.target as HTMLFormElement).reset();
                        (document.activeElement as HTMLElement)?.blur();
                      }}
                    >
                      <div>
                        <Label htmlFor="rack-id">ID</Label>
                        <Input id="rack-id" name="id" required placeholder="PR-01" />
                      </div>
                      <div>
                        <Label htmlFor="rack-name">Nome</Label>
                        <Input id="rack-name" name="name" required placeholder="Prateleira 1" />
                      </div>
                      <div>
                        <Label htmlFor="rack-shelf">ID da Estante</Label>
                        <Input id="rack-shelf" name="shelfId" required placeholder="EST-01" />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <Label htmlFor="rack-width">Largura (cm)</Label>
                          <Input id="rack-width" name="width" type="number" min={0} step="0.01" required />
                        </div>
                        <div>
                          <Label htmlFor="rack-height">Altura (cm)</Label>
                          <Input id="rack-height" name="height" type="number" min={0} step="0.01" required />
                        </div>
                        <div>
                          <Label htmlFor="rack-length">Comprimento (cm)</Label>
                          <Input id="rack-length" name="length" type="number" min={0} step="0.01" required />
                        </div>
                      </div>
                      <Button type="submit">Salvar</Button>
                    </form>
                  </DialogContent>
                </Dialog>

                <PackagingDialog>
                  <Button className="h-28 flex-col items-center justify-center gap-2 bg-purple-500 text-white hover:bg-purple-600">
                    <Package className="h-6 w-6"/> Cadastrar<br/>Embalagem
                  </Button>
                </PackagingDialog>

                <Button asChild variant="secondary" className="h-28 flex-col items-center justify-center gap-2">
                  <Link to="/visualizacao" className="inline-flex flex-col items-center gap-2"><Map className="h-6 w-6"/> Visualizar<br/>Mapa</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Estatísticas de Armazenamento</CardTitle>
              <CardDescription>Situação dos estoques</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      dataKey="value"
                      data={[
                        { name: "Área 01", value: Math.round((data?.metrics.occupied ?? 0) * 0.6) },
                        { name: "Área 02", value: Math.round((data?.metrics.occupied ?? 0) * 0.4) },
                        { name: "Espaço Livre", value: Math.max(0, (data?.metrics.totalCapacity ?? 0) - (data?.metrics.occupied ?? 0)) },
                      ]}
                      innerRadius={40}
                      outerRadius={70}
                      startAngle={90}
                      endAngle={-270}
                      paddingAngle={3}
                    >
                      <Cell fill="#60a5fa" />
                      <Cell fill="#f59e0b" />
                      <Cell fill="#e5e7eb" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Métricas de Performance</CardTitle>
              <CardDescription>Dados consolidados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Capacidade Total</div>
                  <div className="text-xl font-semibold">{data?.metrics.totalCapacity ?? (loading ? "…" : 0)} m³</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Volume Ocupado</div>
                  <div className="text-xl font-semibold">{data?.metrics.occupied ?? (loading ? "…" : 0)} m³</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Taxa Média</div>
                  <div className="text-xl font-semibold">{data ? Math.round((data.metrics.occupied / Math.max(1, data.metrics.totalCapacity)) * 100) : (loading ? "…" : 0)}%</div>
                </div>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">Capacidade Total</div>
              <div className="mt-2 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      dataKey="value"
                      startAngle={90}
                      endAngle={-270}
                      data={[
                        { name: "Ocupado", value: data?.metrics.occupied ?? 0 },
                        { name: "Livre", value: Math.max(0, (data?.metrics.totalCapacity ?? 0) - (data?.metrics.occupied ?? 0)) },
                      ]}
                      outerRadius={70}
                      innerRadius={45}
                      paddingAngle={2}
                    >
                      <Cell fill="#22c55e" />
                      <Cell fill="#e5e7eb" />
                    </Pie>
                    <Tooltip formatter={(v: any) => `${v} m³`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Visão Geral</CardTitle>
              <CardDescription>Sistema de gestão integrada para controle total do seu estoque</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6 text-center sm:grid-cols-2">
              <div className="rounded-2xl pb-4" style={{ backgroundColor: "rgba(246, 59, 59, 0.34)" }}>
                <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{data?.kpis.deposits ?? (loading ? "…" : 0)}</div>
                <div className="text-xs text-muted-foreground">Depósitos</div>
              </div>
              <div className="rounded-2xl pb-4" style={{ backgroundColor: "rgba(110, 176, 231, 0.3)" }}>
                <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{data?.kpis.areas ?? (loading ? "…" : 0)}</div>
                <div className="text-xs text-muted-foreground">Áreas</div>
              </div>
              <div className="rounded-2xl pb-4 overflow-hidden" style={{ backgroundColor: "rgba(111, 238, 154, 0.44)", color: "rgba(23, 11, 2, 1)" }}>
                <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(0, 0, 0, 0.8)" }}>{data?.kpis.shelves ?? (loading ? "…" : 0)}</div>
                <div className="text-xs text-muted-foreground">Estantes</div>
              </div>
              <div className="rounded-2xl pb-4 overflow-hidden" style={{ backgroundColor: "rgba(168, 85, 247, 0.23)", color: "rgba(21, 2, 23, 1)" }}>
                <div className="mt-2 text-2xl font-semibold" style={{ color: "rgba(21, 2, 23, 0.8)" }}>{data?.kpis.packages ?? (loading ? "…" : 0)}</div>
                <div className="text-xs text-muted-foreground">Embalagens</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
