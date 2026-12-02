"use client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { CarForm } from "@/components/car-form";
import { buscarCarro, type Carro } from "@/lib/api";

export function EditCar({ id }: { id: string }) {
  const [carro, setCarro] = useState<Carro | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    buscarCarro(id).then(setCarro).catch((e) => setErro(e instanceof Error ? e.message : "Erro ao carregar."));
  }, [id]);

  if (erro) return <p className="text-sm font-medium text-destructive">{erro}</p>;
  if (!carro)
    return (
      <p className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Carregando…
      </p>
    );
  return <CarForm carro={carro} />;
}
