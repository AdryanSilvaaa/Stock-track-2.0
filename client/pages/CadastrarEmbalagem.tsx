import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createPackaging } from "@/lib/api";
import type { PackagingPayload } from "@shared/api";

export default function CadastrarEmbalagem() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const payload: PackagingPayload = {
      id: String(form.get("id") || ""),
      description: String(form.get("description") || ""),
      dimensions: {
        width: Number(form.get("width") || 0),
        height: Number(form.get("height") || 0),
        length: Number(form.get("length") || 0),
      },
      weightKg: Number(form.get("weightKg") || 0),
      depositRef: {
        depositId: String(form.get("depositId") || ""),
        areaId: String(form.get("areaId") || ""),
        shelfId: String(form.get("shelfId") || ""),
        rackId: String(form.get("rackId") || ""),
      },
      products: String(form.get("products") || "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [sku, name, qty] = line.split("|").map((s) => s.trim());
          return { sku, name, quantity: Number(qty || 1) };
        }),
    };

    setLoading(true);
    setResult(null);
    try {
      const res = await createPackaging(payload);
      setResult(`Embalagem ${res.id} cadastrada`);
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setResult(err.message ?? "Erro ao cadastrar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppLayout>
      <form onSubmit={onSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Cadastrar Embalagem</CardTitle>
            <CardDescription>Envie os dados cadastrais e produtos. O cálculo de volume acontece no banco.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <Label htmlFor="id">ID da Embalagem</Label>
                <Input id="id" name="id" required placeholder="EX: PKG-0001" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label htmlFor="width">Largura (cm)</Label>
                  <Input id="width" name="width" type="number" min={0} step="0.01" required />
                </div>
                <div>
                  <Label htmlFor="height">Altura (cm)</Label>
                  <Input id="height" name="height" type="number" min={0} step="0.01" required />
                </div>
                <div>
                  <Label htmlFor="length">Comprimento (cm)</Label>
                  <Input id="length" name="length" type="number" min={0} step="0.01" required />
                </div>
              </div>
              <div>
                <Label htmlFor="weightKg">Peso (kg)</Label>
                <Input id="weightKg" name="weightKg" type="number" min={0} step="0.01" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="depositId">Depósito</Label>
                  <Input id="depositId" name="depositId" placeholder="Ex: DEPO-01" />
                </div>
                <div>
                  <Label htmlFor="areaId">Área</Label>
                  <Input id="areaId" name="areaId" placeholder="Ex: A-01" />
                </div>
                <div>
                  <Label htmlFor="shelfId">Estante</Label>
                  <Input id="shelfId" name="shelfId" placeholder="Ex: E-01" />
                </div>
                <div>
                  <Label htmlFor="rackId">Prateleira</Label>
                  <Input id="rackId" name="rackId" placeholder="Ex: P-01" />
                </div>
              </div>
              <div>
                <Label htmlFor="products">Produtos (um por linha)</Label>
                <Textarea id="products" name="products" placeholder="SKU | Nome | Quantidade\nABC-01 | Produto Exemplo | 2" rows={8} />
              </div>
            </div>
          </CardContent>
          <CardFooter className="justify-between">
            <div className="text-sm text-muted-foreground">Os campos de medidas são enviados ao servidor; os cálculos são feitos no banco.</div>
            <Button type="submit" disabled={loading}>{loading ? "Enviando…" : "Cadastrar"}</Button>
          </CardFooter>
        </Card>
        {result && (
          <div className="text-sm text-emerald-600">{result}</div>
        )}
      </form>
    </AppLayout>
  );
}
