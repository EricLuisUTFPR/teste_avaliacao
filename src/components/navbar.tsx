"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Início" },
  { href: "/carros", label: "Carros" },
  { href: "/carros/novo", label: "Cadastrar carro" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="border-b bg-primary text-primary-foreground">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <Car className="h-5 w-5 text-accent" aria-hidden />
          Garagem
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-2 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active && "bg-white/15 font-medium"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
