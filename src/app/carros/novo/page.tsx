import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CarForm } from "@/components/car-form";

export default function NovoCarroPage() {
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Cadastrar carro</CardTitle>
        <CardDescription>Informe a marca e o modelo.</CardDescription>
      </CardHeader>
      <CardContent>
        <CarForm />
      </CardContent>
    </Card>
  );
}
