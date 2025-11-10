import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { createStructure } from "@/lib/api";

export default function CadastrarEstrutura() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [depositForm, setDepositForm] = useState({ id: "", name: "" });
  const [areaForm, setAreaForm] = useState({ id: "", name: "", depositId: "" });
  const [shelfForm, setShelfForm] = useState({ id: "", name: "", areaId: "" });
  const [rackForm, setRackForm] = useState({ id: "", name: "", shelfId: "", width: "", height: "", length: "" });

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      let saved = 0;

      if (depositForm.id && depositForm.name) {
        await createStructure({ deposit: { id: depositForm.id, name: depositForm.name } });
        saved++;
        setDepositForm({ id: "", name: "" });
      }

      if (areaForm.id && areaForm.name && areaForm.depositId) {
        await createStructure({ area: { id: areaForm.id, name: areaForm.name, depositId: areaForm.depositId } });
        saved++;
        setAreaForm({ id: "", name: "", depositId: "" });
      }

      if (shelfForm.id && shelfForm.name && shelfForm.areaId) {
        await createStructure({ shelf: { id: shelfForm.id, name: shelfForm.name, areaId: shelfForm.areaId } });
        saved++;
        setShelfForm({ id: "", name: "", areaId: "" });
      }

      if (rackForm.id && rackForm.name && rackForm.shelfId) {
        await createStructure({
          rack: {
            id: rackForm.id,
            name: rackForm.name,
            shelfId: rackForm.shelfId,
            dimensions: {
              width: Number(rackForm.width) || 0,
              height: Number(rackForm.height) || 0,
              length: Number(rackForm.length) || 0,
            },
          },
        });
        saved++;
        setRackForm({ id: "", name: "", shelfId: "", width: "", height: "", length: "" });
      }

      if (saved === 0) {
        setMessage("Preencha pelo menos um formulário");
      } else {
        setMessage(`${saved} item(ns) cadastrado(s) com sucesso!`);
      }
    } catch (err: any) {
      setMessage(err?.message || "Erro ao salvar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Cadastrar Depósito</CardTitle>
              <CardDescription>Crie um novo depósito</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="dep-id">ID do Depósito</Label>
                <Input
                  id="dep-id"
                  placeholder="DEP-01"
                  value={depositForm.id}
                  onChange={(e) => setDepositForm({ ...depositForm, id: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="dep-name">Nome</Label>
                <Input
                  id="dep-name"
                  placeholder="Depósito Central"
                  value={depositForm.name}
                  onChange={(e) => setDepositForm({ ...depositForm, name: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cadastrar Área</CardTitle>
              <CardDescription>Associe à um depósito</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="area-id">ID da Área</Label>
                <Input
                  id="area-id"
                  placeholder="AR-01"
                  value={areaForm.id}
                  onChange={(e) => setAreaForm({ ...areaForm, id: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="area-name">Nome</Label>
                <Input
                  id="area-name"
                  placeholder="Área 01"
                  value={areaForm.name}
                  onChange={(e) => setAreaForm({ ...areaForm, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="area-dep">ID do Depósito</Label>
                <Input
                  id="area-dep"
                  placeholder="DEP-01"
                  value={areaForm.depositId}
                  onChange={(e) => setAreaForm({ ...areaForm, depositId: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cadastrar Estante</CardTitle>
              <CardDescription>Associe à uma área</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="shelf-id">ID da Estante</Label>
                <Input
                  id="shelf-id"
                  placeholder="EST-01"
                  value={shelfForm.id}
                  onChange={(e) => setShelfForm({ ...shelfForm, id: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="shelf-name">Nome</Label>
                <Input
                  id="shelf-name"
                  placeholder="Estante A"
                  value={shelfForm.name}
                  onChange={(e) => setShelfForm({ ...shelfForm, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="shelf-area">ID da Área</Label>
                <Input
                  id="shelf-area"
                  placeholder="AR-01"
                  value={shelfForm.areaId}
                  onChange={(e) => setShelfForm({ ...shelfForm, areaId: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cadastrar Prateleira</CardTitle>
              <CardDescription>Associe à uma estante</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="rack-id">ID da Prateleira</Label>
                <Input
                  id="rack-id"
                  placeholder="PR-01"
                  value={rackForm.id}
                  onChange={(e) => setRackForm({ ...rackForm, id: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="rack-name">Nome</Label>
                <Input
                  id="rack-name"
                  placeholder="Prateleira 1"
                  value={rackForm.name}
                  onChange={(e) => setRackForm({ ...rackForm, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="rack-shelf">ID da Estante</Label>
                <Input
                  id="rack-shelf"
                  placeholder="EST-01"
                  value={rackForm.shelfId}
                  onChange={(e) => setRackForm({ ...rackForm, shelfId: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <Label htmlFor="rack-width">Largura (cm)</Label>
                  <Input
                    id="rack-width"
                    type="number"
                    min={0}
                    step="0.01"
                    value={rackForm.width}
                    onChange={(e) => setRackForm({ ...rackForm, width: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="rack-height">Altura (cm)</Label>
                  <Input
                    id="rack-height"
                    type="number"
                    min={0}
                    step="0.01"
                    value={rackForm.height}
                    onChange={(e) => setRackForm({ ...rackForm, height: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="rack-length">Comprimento (cm)</Label>
                  <Input
                    id="rack-length"
                    type="number"
                    min={0}
                    step="0.01"
                    value={rackForm.length}
                    onChange={(e) => setRackForm({ ...rackForm, length: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8">
          <CardContent className="pt-6">
            {message && (
              <div className={`p-3 rounded-lg text-sm mb-4 ${
                message.includes("cadastrado") || message.includes("sucesso")
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}>
                {message}
              </div>
            )}
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={loading}
                className="bg-red-600 hover:bg-red-700 text-white px-12 py-6 text-lg"
              >
                {loading ? "Salvando…" : "Salvar"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
