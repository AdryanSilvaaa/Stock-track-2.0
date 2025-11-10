import AppLayout from "@/components/layout/AppLayout";

export default function Placeholder({ title }: { title: string }) {
  return (
    <AppLayout>
      <div className="flex min-h-[40vh] items-center justify-center rounded-lg border bg-card p-10 text-center">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="mt-2 text-muted-foreground">Peça para preencher esta tela quando estiver pronto. Mantivemos o cabeçalho e a navegação.</p>
        </div>
      </div>
    </AppLayout>
  );
}
