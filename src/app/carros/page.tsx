import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CarList } from "@/components/car-list";

export default function CarrosPage() {
  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-semibold">Carros</h1>
        <Button asChild>
          <Link href="/carros/novo"><Plus className="h-4 w-4" aria-hidden /> Cadastrar carro</Link>
        </Button>
      </div>
      <CarList />
    </section>
  );
}
