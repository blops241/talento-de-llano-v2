import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Eye,
  UserRound,
} from "lucide-react";

const profiles = [
  {
    icon: UserRound,
    title: "Jugador",
    description: "Construye tu perfil y muestra tu trayectoria.",
  },
  {
    icon: Eye,
    title: "Visor",
    description: "Encuentra talento mediante criterios deportivos.",
  },
  {
    icon: Building2,
    title: "Institución",
    description: "Publica oportunidades y vincula visores.",
  },
];

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-(--background) py-24 md:py-28">
      <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

      <div className="tdl-container relative">
        <div className="relative overflow-hidden rounded-[36px] bg-(--dark) text-white">
          {/* textura */}
          <div className="tdl-grain pointer-events-none absolute inset-0 opacity-15" />

          {/* decoración */}
          <div className="pointer-events-none absolute -right-20 -bottom-24 text-[260px] font-black leading-none tracking-[-0.08em] text-white/[0.018]">
            TDL
          </div>

          <div className="pointer-events-none absolute top-0 right-[9%] h-full w-px bg-white/[0.035]" />

          <div className="pointer-events-none absolute -top-20 right-[8%] h-72 w-72 rounded-full bg-(--lime) opacity-[0.035] blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.18fr_0.82fr]">
            {/* TEXTO */}
            <div className="p-8 md:p-12 xl:p-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-(--lime)">
                Talento de Llano
              </span>

              <h2 className="tdl-display mt-6 max-w-4xl text-5xl leading-[0.88] tracking-tighter md:text-7xl xl:text-[6.3rem]">
                EL TALENTO
                <br />
                TAMBIÉN VIENE
                <br />

                <span className="text-white/42">
                  DEL LLANO.
                </span>
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/50 md:text-lg">
                Crea tu espacio dentro de una plataforma pensada para organizar
                la visibilidad, el descubrimiento y las oportunidades dentro
                del fútbol.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/register"
                  className="inline-flex h-14 items-center gap-5 rounded-full bg-(--lime) px-8 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-(--lime-hover)"
                >
                  Crear una cuenta

                  <ArrowUpRight size={17} />
                </Link>

                <Link
                  href="/login"
                  className="inline-flex h-14 items-center rounded-full border border-white/25 px-8 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/45 hover:bg-white/[0.06]"
                >
                  Ya tengo cuenta
                </Link>
              </div>

              <div className="mt-14 flex items-center gap-5 border-t border-white/10 pt-6">
                <span className="h-2 w-2 rounded-full bg-(--lime)" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  Una cancha puede estar lejos de los reflectores
                </span>
              </div>
            </div>

            {/* ROLES */}
            <div className="border-t border-white/10 bg-[#11130f] p-7 lg:border-t-0 lg:border-l md:p-9 xl:p-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Encuentra tu lugar
              </span>

              <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
                {profiles.map(({ icon: Icon, title, description }, index) => (
                  <div
                    key={title}
                    className="group flex items-start gap-4 py-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-sm font-bold text-white/85">
                          {title}
                        </h3>

                        <span className="text-[10px] font-bold text-white/20">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-white/40">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-7 text-xs leading-6 text-white/25">
                El registro y las funciones disponibles dependen del rol
                seleccionado dentro de la plataforma.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}