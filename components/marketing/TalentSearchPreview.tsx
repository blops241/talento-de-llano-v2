import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Play,
  Search,
  SlidersHorizontal,
} from "lucide-react";

const filters = [
  "Delantero",
  "17 - 19 años",
  "Jalisco",
  "Disponible",
  "Con video",
];

const players = [
  {
    initials: "DL",
    name: "Diego López",
    position: "Delantero",
    age: "18 años",
    location: "Guadalajara, Jalisco",
    foot: "Derecha",
    height: "1.81 m",
    status: "Disponible",
  },
  {
    initials: "AM",
    name: "Ángel Martínez",
    position: "Extremo derecho",
    age: "17 años",
    location: "Tepatitlán, Jalisco",
    foot: "Izquierda",
    height: "1.76 m",
    status: "Disponible",
  },
  {
    initials: "JR",
    name: "José Ramírez",
    position: "Delantero",
    age: "19 años",
    location: "Puerto Vallarta, Jalisco",
    foot: "Derecha",
    height: "1.84 m",
    status: "Disponible",
  },
];

export function TalentSearchPreview() {
  return (
    <section className="relative overflow-hidden bg-(--dark) py-24 text-white md:py-28">
      <div className="tdl-grain pointer-events-none absolute inset-0 opacity-15" />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[14%] right-[4%] h-72 w-72 rounded-full bg-(--lime) opacity-[0.025] blur-3xl" />

        <div className="absolute top-0 bottom-0 left-[39%] hidden w-px bg-white/[0.035] xl:block" />
      </div>

      <div className="tdl-container relative">
        <div className="grid gap-14 xl:grid-cols-[0.72fr_1.28fr] xl:items-start">
          {/* IZQUIERDA */}
          <div className="xl:sticky xl:top-12">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--lime)">
              Descubrimiento especializado
            </span>

            <h2 className="tdl-display mt-6 text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.7rem]">
              BUSCA
              <br />
              TALENTO
              <br />

              <span className="text-white/40">
                POR LO QUE
                <br />
                IMPORTA.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/50">
              En lugar de depender únicamente de publicaciones o seguidores,
              los visores pueden explorar perfiles utilizando criterios
              deportivos específicos.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-(--lime)"
                />

                <div>
                  <strong className="block text-sm text-white/85">
                    Filtra por características deportivas
                  </strong>

                  <span className="mt-1 block text-sm leading-6 text-white/40">
                    Posición, edad, ubicación, pierna dominante,
                    disponibilidad y más.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-(--lime)"
                />

                <div>
                  <strong className="block text-sm text-white/85">
                    Encuentra perfiles con evidencia
                  </strong>

                  <span className="mt-1 block text-sm leading-6 text-white/40">
                    Identifica rápidamente jugadores que cuentan con videos
                    dentro de su perfil.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-(--lime)"
                />

                <div>
                  <strong className="block text-sm text-white/85">
                    Organiza el seguimiento
                  </strong>

                  <span className="mt-1 block text-sm leading-6 text-white/40">
                    Los perfiles de interés pueden formar parte de listas de
                    seguimiento del visor.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                Ejemplo de filtro
              </span>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/45">
                Delanteros de 17 a 19 años en Jalisco, disponibles y con video.
              </p>
            </div>
          </div>

          {/* INTERFAZ */}
          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#11130f] shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
            {/* CABECERA */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-7">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  Talento de Llano
                </span>

                <h3 className="tdl-display mt-2 text-2xl tracking-tighter">
                  Buscar jugadores
                </h3>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-(--lime) text-black">
                <SlidersHorizontal size={17} />
              </div>
            </div>

            {/* FILTROS */}
            <div className="border-b border-white/10 px-6 py-5 md:px-7">
              <div className="flex h-12 items-center gap-3 rounded-[16px] border border-white/10 bg-white/[0.025] px-4">
                <Search
                  size={17}
                  className="text-white/30"
                />

                <span className="text-sm text-white/30">
                  Buscar por nombre, posición o ubicación...
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <span
                    key={filter}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-xs font-semibold text-white/55"
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>

            {/* RESULTADOS */}
            <div className="p-5 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-white/60">
                  Resultados de ejemplo
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/25">
                  Datos ficticios
                </span>
              </div>

              <div className="space-y-3">
                {players.map((player) => (
                  <article
                    key={player.name}
                    className="rounded-[22px] border border-white/10 bg-[#171a15] p-5 transition-colors duration-200 hover:bg-[#1c201a]"
                  >
                    <div className="flex gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-(--lime) text-sm font-black text-black">
                        {player.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-white/90">
                                {player.name}
                              </h4>

                              <span className="rounded-full border border-(--lime)/20 bg-(--lime)/8 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-(--lime)">
                                {player.status}
                              </span>
                            </div>

                            <p className="mt-1 text-sm text-white/40">
                              {player.position} · {player.age}
                            </p>
                          </div>

                          <button
                            type="button"
                            aria-label={`Ver perfil de ${player.name}`}
                            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/40 transition-colors hover:border-(--lime) hover:text-(--lime) sm:flex"
                          >
                            <ArrowUpRight size={15} />
                          </button>
                        </div>

                        <div className="mt-5 grid gap-3 border-t border-white/8 pt-4 text-xs text-white/40 sm:grid-cols-3">
                          <div className="flex items-center gap-2">
                            <MapPin size={13} />

                            <span className="truncate">
                              {player.location}
                            </span>
                          </div>

                          <div>
                            Pie:{" "}
                            <span className="font-semibold text-white/65">
                              {player.foot}
                            </span>
                          </div>

                          <div>
                            Altura:{" "}
                            <span className="font-semibold text-white/65">
                              {player.height}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06]">
                            <Play
                              size={11}
                              fill="currentColor"
                              className="text-white/55"
                            />
                          </div>

                          <span className="text-xs font-semibold text-white/45">
                            Perfil con videos
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* PIE */}
            <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-6 py-4 text-xs text-white/30 sm:flex-row sm:items-center md:px-7">
              <span>
                Vista demostrativa del módulo de scouting
              </span>

              <span className="font-semibold">
                TDL / Visor
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}