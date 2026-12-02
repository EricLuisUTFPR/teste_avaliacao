import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <section className="max-w-2xl">
      <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
        Controle os carros da sua garagem
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Veja todos os carros, cadastre novos, corrija marca e modelo ou remova o que não está mais lá.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="default">
          <Link href="/carros">Ver carros</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/carros/novo">Cadastrar carro</Link>
        </Button>
      </div>
    </section>
  );
}
