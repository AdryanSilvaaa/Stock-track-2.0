import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { createPackaging } from "@/lib/api";
import type { PackagingPayload } from "@shared/api";

interface PackagingDialogProps {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function PackagingDialog({ children, open, onOpenChange }: PackagingDialogProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(open ?? false);

  const handleOpenChange = (newOpen: boolean) => {
    setIsOpen(newOpen);
    onOpenChange?.(newOpen);
    if (!newOpen) {
      setResult(null);
    }
  };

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
      setTimeout(() => {
        handleOpenChange(false);
      }, 1500);
    } catch (err: any) {
      setResult(err.message ?? "Erro ao cadastrar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Cadastrar Embalagem</DialogTitle>
          <DialogDescription>
            Envie os dados cadastrais e produtos. O cálculo de volume acontece no banco.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <Label htmlFor="id">ID da Embalagem</Label>
              <Input id="id" name="id" required placeholder="EX: PKG-0001" />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Input id="description" name="description" placeholder="Descrição da embalagem" />
            </div>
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
            <div>
              <Label htmlFor="weightKg">Peso (kg)</Label>
              <Input id="weightKg" name="weightKg" type="number" min={0} step="0.01" />
            </div>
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
            <Textarea
              id="products"
              name="products"
              placeholder="SKU | Nome | Quantidade&#10;ABC-01 | Produto Exemplo | 2"
              rows={5}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Formato: SKU | Nome | Quantidade (separados por |)
            </p>
          </div>

          {result && (
            <div className={`p-3 rounded-lg text-sm ${
              result.includes("cadastrada") 
                ? "bg-emerald-50 text-emerald-700" 
                : "bg-red-50 text-red-700"
            }`}>
              {result}
            </div>
          )}

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Enviando…" : "Cadastrar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
