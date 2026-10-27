import Image from "next/image";
import Link from "next/link";

const platformLinks = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Cómo funciona",
    href: "/#como-funciona",
  },
  {
    label: "Oportunidades",
    href: "/#oportunidades",
  },
  {
    label: "Seguridad",
    href: "/#seguridad",
  },
];

const accountLinks = [
  {
    label: "Iniciar sesión",
    href: "/login",
  },
  {
    label: "Crear cuenta",
    href: "/register",
  },
];

const informationLinks = [
  {
    label: "Privacidad",
    href: "/privacy",
  },
  {
    label: "Términos",
    href: "/terms",
  },
  {
    label: "Seguridad",
    href: "/security",
  },
];

export function PublicFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#090b08] text-white">
      <div className="tdl-grain pointer-events-none absolute inset-0 opacity-10" />

      <div className="tdl-container relative">
        {/* PARTE PRINCIPAL */}
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.5fr_0.6fr_0.6fr_0.6fr]">
          {/* MARCA */}
          <div>
            <Link
              href="/"
              className="inline-flex"
              aria-label="Talento de Llano"
            >
              <Image
                src="/brand/logo.png"
                alt="Talento de Llano"
                width={180}
                height={60}
                className="h-auto w-[160px]"
              />
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/38">
              Plataforma orientada a facilitar la visibilidad y el
              descubrimiento de talento futbolístico mediante perfiles
              deportivos, contenido audiovisual, búsqueda especializada y
              oportunidades institucionales.
            </p>

            <div className="mt-9">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-(--lime)">
                Nuestra idea
              </span>

              <p className="tdl-display mt-3 max-w-md text-3xl leading-[1.02] tracking-tighter text-white/85">
                EL TALENTO TAMBIÉN
                <br />
                VIENE DEL LLANO.
              </p>
            </div>
          </div>

          {/* PLATAFORMA */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
              Plataforma
            </span>

            <div className="mt-6 flex flex-col gap-4">
              {platformLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/45 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CUENTA */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
              Cuenta
            </span>

            <div className="mt-6 flex flex-col gap-4">
              {accountLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/45 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* INFORMACIÓN */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
              Información
            </span>

            <div className="mt-6 flex flex-col gap-4">
              {informationLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/45 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* PIE */}
        <div className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-(--lime)" />

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25">
              Talento de Llano
            </span>
          </div>

          <div className="flex flex-col gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/20 sm:flex-row sm:gap-6">
            <span>
              © 2026
            </span>

            <span>
              Proyecto académico
            </span>

            <span>
              México
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}