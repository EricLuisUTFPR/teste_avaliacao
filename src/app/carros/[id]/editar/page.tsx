import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EditCar } from "@/components/edit-car";

export default function EditarCarroPage({ params }: { params: { id: string } }) {
  return (
    <Card className="max-w-lg">
      <CardHeader>
        <CardTitle>Alterar carro</CardTitle>
        <CardDescription>Corrija os dados e salve.</CardDescription>
      </CardHeader>
      <CardContent>
        <EditCar id={params.id} />
      </CardContent>
    </Card>
  );
}
