"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { alterarCarro, criarCarro, type Carro } from "@/lib/api";

export function CarForm({ carro }: { carro?: Carro }) {
  const router = useRouter();
  const [marca, setMarca] = useState(carro?.marca ?? "");
  const [modelo, setModelo] = useState(carro?.modelo ?? "");
  const [erros, setErros] = useState<{ marca?: string; modelo?: string }>({});
  const [salvando, setSalvando] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const novosErros: typeof erros = {};
    if (!marca.trim()) novosErros.marca = "Informe a marca.";
    if (!modelo.trim()) novosErros.modelo = "Informe o modelo.";
    setErros(novosErros);
    if (Object.keys(novosErros).length) return;

    setSalvando(true);
    try {
      const dados = { marca: marca.trim(), modelo: modelo.trim() };
      if (carro) {
        await alterarCarro(carro.id, dados);
        toast.success("Carro alterado.");
      } else {
        await criarCarro(dados);
        toast.success("Carro cadastrado.");
      }
      router.push("/carros");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Não foi possível salvar.");
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="marca">Marca</Label>
        <Input id="marca" value={marca} onChange={(e) => setMarca(e.target.value)} placeholder="Ex.: Volkswagen" aria-invalid={!!erros.marca} />
        {erros.marca && <p className="text-sm text-destructive">{erros.marca}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="modelo">Modelo</Label>
        <Input id="modelo" value={modelo} onChange={(e) => setModelo(e.target.value)} placeholder="Ex.: Gol" aria-invalid={!!erros.modelo} />
        {erros.modelo && <p className="text-sm text-destructive">{erros.modelo}</p>}
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={salvando}>
          {salvando && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {carro ? "Salvar alterações" : "Cadastrar carro"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push("/carros")} disabled={salvando}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
