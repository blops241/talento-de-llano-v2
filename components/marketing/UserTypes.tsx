import {
  Building2,
  Eye,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const userTypes = [
  {
    number: "01",
    icon: UserRound,
    title: "Jugador",
    subtitle: "Muestra quién eres dentro de la cancha.",
    description:
      "Crea tu perfil deportivo, registra tu posición, trayectoria, características y disponibilidad. Complementa tu perfil con videos para que los visores puedan conocerte mejor.",
    items: [
      "Perfil deportivo",
      "Videos",
      "Oportunidades",
      "Mensajes",
    ],
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Tutor",
    subtitle: "Acompaña y protege el proceso.",
    description:
      "Los jugadores menores de edad pueden estar vinculados a un tutor responsable que supervise su actividad, comunicación y autorizaciones dentro de la plataforma.",
    items: [
      "Supervisión",
      "Autorizaciones",
      "Mensajes",
      "Seguimiento",
    ],
  },
  {
    number: "03",
    icon: Eye,
    title: "Visor",
    subtitle: "Encuentra talento con criterios deportivos.",
    description:
      "Los visores vinculados a instituciones pueden buscar jugadores mediante filtros específicos y organizar perfiles para dar seguimiento al talento que les interesa.",
    items: [
      "Búsqueda avanzada",
      "Filtros deportivos",
      "Listas",
      "Contacto",
    ],
  },
  {
    number: "04",
    icon: Building2,
    title: "Club / Institución",
    subtitle: "Convierte la búsqueda en oportunidades.",
    description:
      "Las instituciones verificadas gestionan su presencia dentro de Talento de Llano, vinculan visores y publican oportunidades oficiales para jugadores.",
    items: [
      "Perfil institucional",
      "Visores vinculados",
      "Oportunidades",
      "Gestión",
    ],
  },
];

export function UserTypes() {
  return (
    <section className="relative overflow-hidden bg-(--background) py-24 md:py-28">
      <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

      <div className="tdl-container relative">
        {/* CABECERA */}
        <div className="grid gap-10 border-b border-(--border) pb-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
              Una plataforma especializada
            </span>

            <h2 className="tdl-display mt-6 max-w-4xl text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.7rem]">
              CADA PERSONA
              <br />
              <span className="text-(--text-secondary)">
                TIENE UN PAPEL.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
              Roles del MVP
            </span>

            <p className="mt-4 text-lg leading-8 text-(--text-secondary)">
              Jugadores, tutores, visores e instituciones participan de manera
              distinta dentro del proceso. Cada rol cuenta con funciones,
              permisos y responsabilidades específicas.
            </p>
          </div>
        </div>

        {/* PRINCIPIO MVP */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-(--dark) p-7 text-white">
            <div className="absolute -right-10 -bottom-10 text-[120px] font-black leading-none text-white/[0.025]">
              TDL
            </div>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-(--lime)">
              Principio del MVP
            </span>

            <p className="mt-5 max-w-md text-xl font-bold leading-8">
              Los visores no operan de forma independiente.
            </p>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
              Deben estar vinculados a una institución verificada para reforzar
              la confianza y la trazabilidad de la interacción.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
              <span className="h-2 w-2 rounded-full bg-(--lime)" />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
                Vínculo institucional requerido
              </span>
            </div>
          </div>

          {/* GRID ROLES */}
          <div className="grid border-t border-l border-(--border) md:grid-cols-2">
            {userTypes.map(
              ({
                number,
                icon: Icon,
                title,
                subtitle,
                description,
                items,
              }) => (
                <article
                  key={title}
                  className="group relative min-h-115 border-r border-b border-(--border) bg-(--surface) p-7 transition-colors duration-200 hover:bg-[#f3f2ec]"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="tdl-display text-4xl leading-none text-black/10">
                        {number}
                      </span>

                      <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                        Rol
                      </span>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-(--dark) text-(--lime)">
                      <Icon size={18} />
                    </div>
                  </div>

                  <div className="mt-12">
                    <h3 className="tdl-display text-3xl tracking-tighter text-(--foreground)">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-(--text-secondary)">
                      {subtitle}
                    </p>

                    <p className="mt-5 max-w-md text-sm leading-7 text-(--text-secondary)">
                      {description}
                    </p>
                  </div>

                  <div className="absolute right-7 bottom-7 left-7">
                    <div className="border-t border-(--border) pt-5">
                      <div className="flex flex-wrap gap-2">
                        {items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-(--border) bg-(--background) px-3 py-2 text-[11px] font-semibold text-[#5d6058]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>

        {/* NOTA */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-(--border) pt-7 sm:flex-row sm:items-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
            Talento de Llano / Estructura de usuarios
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-(--text-secondary)">
            Jugador · Tutor · Visor · Club
          </span>
        </div>
      </div>
    </section>
  );
}