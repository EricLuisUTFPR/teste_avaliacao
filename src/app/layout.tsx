import type { Metadata } from "next";
import { Toaster } from "sonner";
import { Navbar } from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garagem — API Client de carros",
  description: "Liste, cadastre, altere e exclua carros usando o mockapi.io.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-sans">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
