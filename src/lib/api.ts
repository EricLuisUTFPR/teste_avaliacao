export type Carro = {
  id: string;
  marca: string;
  modelo: string;
};

export type CarroInput = Omit<Carro, "id">;

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ??
  "https://6b0f55e5c997849d0c50a6e1.mockapi.io/carros"
).replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new Error(
      "Defina NEXT_PUBLIC_API_URL com o endereço do recurso carro no mockapi.io."
    );
  }
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? "Carro não encontrado."
        : `Erro ao acessar a API (código ${res.status}).`
    );
  }
  return res.json() as Promise<T>;
}

export const listarCarros = () => request<Carro[]>("");
export const buscarCarro = (id: string) => request<Carro>(`/${id}`);
export const criarCarro = (data: CarroInput) =>
  request<Carro>("", { method: "POST", body: JSON.stringify(data) });
export const alterarCarro = (id: string, data: CarroInput) =>
  request<Carro>(`/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const excluirCarro = (id: string) =>
  request<Carro>(`/${id}`, { method: "DELETE" });
