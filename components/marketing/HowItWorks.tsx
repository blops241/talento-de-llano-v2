import {
  MessageSquare,
  SlidersHorizontal,
  UserRound,
  Video,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserRound,
    title: "Crea tu perfil deportivo",
    text: "Agrega tu posición, edad, ubicación, trayectoria, características físicas y disponibilidad.",
    label: "Identidad deportiva",
  },
  {
    number: "02",
    icon: Video,
    title: "Muestra cómo juegas",
    text: "Comparte videos y evidencia deportiva para complementar la información de tu perfil.",
    label: "Evidencia",
  },
  {
    number: "03",
    icon: SlidersHorizontal,
    title: "Los visores encuentran perfiles",
    text: "Los visores vinculados a instituciones pueden buscar jugadores mediante filtros deportivos.",
    label: "Descubrimiento",
  },
  {
    number: "04",
    icon: MessageSquare,
    title: "Se genera el contacto",
    text: "Cuando existe interés, la plataforma facilita una comunicación más organizada entre las partes.",
    label: "Oportunidad",
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-(--dark) py-24 text-white md:py-28"
    >
      {/* textura */}
      <div className="tdl-grain pointer-events-none absolute inset-0 opacity-20" />

      {/* detalles de fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-[11%] h-full w-px bg-white/[0.035]" />

        <div className="absolute top-[18%] right-[7%] h-56 w-56 rounded-full border border-white/[0.035]" />

        <div className="absolute right-[14%] bottom-[9%] h-36 w-36 rounded-full border border-white/[0.025]" />

        <div className="absolute top-[16%] left-[-18px] h-36 w-7 rotate-[6deg] bg-(--lime) opacity-60" />
      </div>

      <div className="tdl-container relative">
        {/* CABECERA */}
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--lime)">
              Cómo funciona
            </span>

            <h2 className="tdl-display mt-6 max-w-4xl text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.8rem]">
              DEL LLANO
              <br />
              <span className="text-white/45">
                A LA OPORTUNIDAD.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
              Un proceso más claro
            </span>

            <p className="mt-4 text-lg leading-8 text-white/55">
              Talento de Llano organiza la información deportiva para que el
              jugador pueda mostrar su trayectoria y los visores puedan
              encontrar perfiles con criterios más específicos.
            </p>
          </div>
        </div>

        {/* PASOS */}
        <div className="mt-12 grid border-t border-l border-white/10 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(
            ({
              number,
              icon: Icon,
              title,
              text,
              label,
            }) => (
              <article
                key={number}
                className="group relative min-h-[360px] border-r border-b border-white/10 bg-[#11130f]/80 p-7 transition-colors duration-200 hover:bg-[#171a15]"
              >
                {/* número */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="tdl-display text-4xl leading-none text-white/12">
                      {number}
                    </span>

                    <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-white/30">
                      {label}
                    </span>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.025] text-(--lime)">
                    <Icon size={18} />
                  </div>
                </div>

                {/* contenido */}
                <div className="mt-24">
                  <h3 className="tdl-display max-w-[260px] text-2xl leading-[1.02] tracking-tight">
                    {title}
                  </h3>

                  <p className="mt-4 max-w-[290px] text-sm leading-7 text-white/45">
                    {text}
                  </p>
                </div>

                {/* detalle inferior */}
                <div className="absolute right-7 bottom-7 left-7 flex items-center gap-3">
                  <span className="h-px flex-1 bg-white/8" />

                  <span className="h-2 w-2 rounded-full bg-(--lime) opacity-55" />
                </div>
              </article>
            ),
          )}
        </div>

        {/* NOTA INFERIOR */}
        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
              TDL / Flujo del MVP
            </span>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
              Cada etapa está pensada para organizar mejor la visibilidad,
              búsqueda y contacto dentro de la plataforma.
            </p>
          </div>

          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            <span>Perfil</span>
            <span className="text-(--lime)">→</span>
            <span>Video</span>
            <span className="text-(--lime)">→</span>
            <span>Descubrimiento</span>
            <span className="text-(--lime)">→</span>
            <span>Contacto</span>
          </div>
        </div>
      </div>
    </section>
  );
}