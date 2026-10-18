import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Jugadores", href: "/players" },
  { label: "Visores", href: "/scouts" },
  { label: "Clubes", href: "/clubs" },
  { label: "Cómo funciona", href: "/#como-funciona" },
];

export function PublicNavbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="tdl-container flex h-24 items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/brand/logo.png"
            alt="Talento de Llano"
            width={168}
            height={56}
            priority
            className="h-auto w-37.5"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Buscar"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 md:flex"
          >
            <Search size={19} />
          </button>

          <Button
            href="/login"
            variant="ghost"
            className="hidden sm:inline-flex"
          >
            Iniciar sesión
          </Button>

          <Button href="/register">
            Crear cuenta
          </Button>
        </div>
      </div>
    </header>
  );
}