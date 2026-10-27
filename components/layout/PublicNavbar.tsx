"use client";

import Image from "next/image";
import Link from "next/link";

const links = [
  {
    label: "Inicio",
    id: "inicio",
  },
  {
    label: "Cómo funciona",
    id: "como-funciona",
  },
  {
    label: "Oportunidades",
    id: "oportunidades",
  },
  {
    label: "Seguridad",
    id: "seguridad",
  },
];

export function PublicNavbar() {
  function scrollToSection(id: string) {
    const section = document.getElementById(id);

    if (!section) {
      console.warn(`No se encontró la sección: ${id}`);
      return;
    }

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(7,8,6,0.96)_0%,rgba(7,8,6,0.72)_55%,transparent_100%)]" />

      <div className="tdl-container relative flex h-24 items-center justify-between gap-8">
        {/* LOGO */}
        <button
          type="button"
          onClick={() => scrollToSection("inicio")}
          aria-label="Talento de Llano"
          className="shrink-0 cursor-pointer"
        >
          <Image
            src="/brand/logo.png"
            alt="Talento de Llano"
            width={180}
            height={60}
            priority
            className="h-auto w-38.75 md:w-41.25"
          />
        </button>

        {/* NAVEGACIÓN */}
        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollToSection(link.id)}
              style={{
                color: "#f0f0eb",
              }}
              className="group relative cursor-pointer py-3 text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 hover:text-[#b9ff38]!"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* ACCIONES */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/login"
            style={{
              color: "#f4f4ef",
            }}
            className="hidden h-11 items-center justify-center rounded-full border border-white/25 bg-white/6 px-5 text-sm font-semibold backdrop-blur-sm transition-all duration-200 hover:border-white/45 hover:bg-white/12 sm:inline-flex"
          >
            Iniciar sesión
          </Link>

          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center rounded-full bg-(--lime) px-6 text-sm font-bold text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-(--lime-hover)"
          >
            Crear cuenta
          </Link>
        </div>
      </div>
    </header>
  );
}