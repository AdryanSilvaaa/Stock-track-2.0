import { useEffect, useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchOverview } from "@/lib/api";
import type { OverviewResponse } from "@shared/api";

interface RackCell { id: string; occupancy: number }

export default function Visualizacao() {
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  useEffect(() => { fetchOverview().then(setOverview).catch(() => setOverview(null)); }, []);

  const deposits = overview?.deposits ?? [];
  const [selectedDepositId, setSelectedDepositId] = useState<string | null>(null);
  useEffect(() => { if (!selectedDepositId && deposits[0]) setSelectedDepositId(deposits[0].id); }, [deposits, selectedDepositId]);

  const areas = useMemo(() => {
    if (!selectedDepositId) return [] as { id: string; name: string; racks: RackCell[][] }[];
    const dep = deposits.find(d => d.id === selectedDepositId);
    if (!dep) return [];
    const base = dep.occupancy / 100; // 0..1
    // build 3 areas, 3x4 grid racks each
    return Array.from({ length: 3 }).map((_, ai) => ({
      id: `${dep.id}-a${ai+1}`,
      name: `Área 0${ai+1}`,
      racks: Array.from({ length: 3 }).map((__, row) => (
        Array.from({ length: 4 }).map((___, col) => {
          const o = Math.min(100, Math.round((base + (row*4+col)/(3*4)*0.5) * 100));
          return { id: `${dep.id}-a${ai+1}-r${row}-${col}` , occupancy: o };
        })
      )),
    }));
  }, [deposits, selectedDepositId]);

  function colorFor(pct: number) {
    if (pct >= 100) return "bg-destructive";
    if (pct >= 70) return "bg-yellow-500";
    return "bg-emerald-500";
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <h2 className="mb-2 text-2xl font-bold">Mapa de Depósitos</h2>
                <p className="mb-4 text-sm text-muted-foreground">Visualize ocupação por depósito, área, estante e prateleira</p>
                <div className="flex flex-wrap gap-3">
                  {deposits.map((d) => (
                    <button key={d.id} onClick={() => setSelectedDepositId(d.id)} className={`rounded-full border px-4 py-1 text-sm ${selectedDepositId===d.id ? "bg-primary text-primary-foreground" : "bg-background hover:bg-accent"}`}>
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-auto">
                <h3 className="mb-3 text-base font-semibold">Legenda</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-emerald-500"/> Menos de 70%</div>
                  <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-yellow-500"/> Mais de 70%</div>
                  <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-destructive"/> 100% Lotado</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {areas.map((a) => (
            <Card key={a.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{a.name}</CardTitle>
                <CardDescription>Estantes e prateleiras</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-2">
                  {a.racks.flat().map((r) => (
                    <div key={r.id} className="rounded-md border p-2">
                      <div className="h-2 w-full overflow-hidden rounded bg-muted">
                        <div className={`h-full ${colorFor(r.occupancy)}`} style={{ width: `${Math.min(100, r.occupancy)}%` }} />
                      </div>
                      <div className="mt-2 text-[10px] text-muted-foreground">{r.occupancy}% ocupado</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
