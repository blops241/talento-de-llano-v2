import {
  BadgeCheck,
  Building2,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";

const opportunities = [
  {
    club: "Academia Costa Norte",
    initials: "AC",
    title: "Pruebas categoría Sub-18",
    type: "Visoría presencial",
    location: "Puerto Vallarta, Jalisco",
    date: "24 OCT",
    positions: ["Delantero", "Extremo", "Lateral"],
  },
  {
    club: "Club Deportivo Occidente",
    initials: "CD",
    title: "Convocatoria fuerzas básicas",
    type: "Captación de talento",
    location: "Guadalajara, Jalisco",
    date: "02 NOV",
    positions: ["Defensa", "Medio", "Portero"],
  },
  {
    club: "Instituto Deportivo del Pacífico",
    initials: "ID",
    title: "Visoría categoría 2008–2009",
    type: "Pruebas deportivas",
    location: "Tepic, Nayarit",
    date: "09 NOV",
    positions: ["Todas las posiciones"],
  },
];

export function OpportunitiesSection() {
  return (
    <section
      id="oportunidades"
      className="relative overflow-hidden bg-(--background) py-24 md:py-28"
    >
      <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

      <div className="tdl-container relative">
        {/* CABECERA */}
        <div className="grid gap-10 border-b border-(--border) pb-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
              Oportunidades oficiales
            </span>

            <h2 className="tdl-display mt-6 max-w-4xl text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.7rem]">
              LAS OPORTUNIDADES
              <br />

              <span className="text-(--text-secondary)">
                TAMBIÉN DEBEN
                <br />
                DAR CONFIANZA.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
              Publicación institucional
            </span>

            <p className="mt-4 text-lg leading-8 text-(--text-secondary)">
              Las convocatorias dentro de Talento de Llano se publican desde
              cuentas institucionales, ayudando a identificar quién está detrás
              de cada proceso de visoría.
            </p>
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="mt-12 grid gap-8 xl:grid-cols-[0.72fr_1.28fr]">
          {/* VERIFICACIÓN */}
          <div className="relative overflow-hidden rounded-[30px] bg-(--dark) p-7 text-white md:p-8">
            <div className="tdl-grain pointer-events-none absolute inset-0 opacity-15" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-(--lime)">
                <ShieldCheck size={20} />
              </div>

              <span className="mt-7 block text-[11px] font-bold uppercase tracking-[0.22em] text-(--lime)">
                Verificación institucional
              </span>

              <h3 className="tdl-display mt-4 text-3xl leading-tight tracking-tighter md:text-4xl">
                UNA OPORTUNIDAD
                <br />
                DEBE TENER
                <br />
                UN RESPONSABLE.
              </h3>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/50">
                Los clubes e instituciones cuentan con un estado de
                verificación dentro de la plataforma antes de operar como
                entidades identificables.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <BadgeCheck
                    size={18}
                    className="shrink-0 text-(--lime)"
                  />

                  <span className="text-sm font-semibold text-white/75">
                    Cuenta institucional verificada
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Users
                    size={18}
                    className="shrink-0 text-(--lime)"
                  />

                  <span className="text-sm font-semibold text-white/75">
                    Visores vinculados a la institución
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Building2
                    size={18}
                    className="shrink-0 text-(--lime)"
                  />

                  <span className="text-sm font-semibold text-white/75">
                    Oportunidades publicadas por el club
                  </span>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-(--lime)" />

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30">
                  TDL / Institución
                </span>
              </div>
            </div>
          </div>

          {/* OPORTUNIDADES */}
          <div>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
                  Vista de ejemplo
                </span>

                <h3 className="tdl-display mt-2 text-3xl tracking-tighter md:text-4xl">
                  OPORTUNIDADES RECIENTES
                </h3>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-(--text-secondary)">
                Datos ficticios
              </span>
            </div>

            <div className="space-y-4">
              {opportunities.map((opportunity, index) => (
                <article
                  key={opportunity.title}
                  className="group overflow-hidden rounded-[28px] border border-(--border) bg-(--surface) transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="p-6 md:p-7">
                    <div className="flex flex-col gap-6 md:flex-row">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-(--dark) text-base font-black text-(--lime)">
                        {opportunity.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-(--text-secondary)">
                                {opportunity.club}
                              </span>

                              <BadgeCheck
                                size={16}
                                className="text-[#6f9634]"
                              />
                            </div>

                            <h4 className="tdl-display mt-2 text-2xl tracking-tighter text-(--foreground) md:text-3xl">
                              {opportunity.title}
                            </h4>

                            <p className="mt-2 text-sm text-(--text-secondary)">
                              {opportunity.type}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-3 rounded-[18px] border border-(--border) bg-(--background) px-4 py-3">
                            <CalendarDays
                              size={17}
                              className="text-(--text-secondary)"
                            />

                            <span className="text-sm font-bold text-(--foreground)">
                              {opportunity.date}
                            </span>
                          </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2 text-sm text-(--text-secondary)">
                          <MapPin size={16} />

                          <span>
                            {opportunity.location}
                          </span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {opportunity.positions.map((position) => (
                            <span
                              key={position}
                              className="rounded-full border border-(--border) bg-(--background) px-3 py-2 text-[11px] font-semibold text-[#5f625a]"
                            >
                              {position}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-(--border) bg-[#f3f2ec] px-6 py-4 sm:flex-row sm:items-center md:px-7">
                    <div className="flex items-center gap-2">
                      <BadgeCheck
                        size={16}
                        className="text-[#6f9634]"
                      />

                      <span className="text-xs font-semibold text-(--text-secondary)">
                        Publicada por institución verificada
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-(--text-secondary) md:block">
                        0{index + 1}
                      </span>

                      <button
                        type="button"
                        className="text-left text-sm font-bold text-(--foreground) transition-opacity hover:opacity-55"
                      >
                        Ver oportunidad →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* NOTA */}
            <div className="mt-6 rounded-[24px] border border-dashed border-(--border) bg-transparent p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                Importante
              </span>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                Talento de Llano facilita el acceso a información y el contacto
                dentro de la plataforma. La publicación de una oportunidad no
                representa una garantía de selección, contratación o ingreso a
                una institución deportiva.
              </p>
            </div>
          </div>
        </div>

        {/* PIE */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-(--border) pt-7 sm:flex-row sm:items-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
            Talento de Llano / Oportunidades
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-(--text-secondary)">
            Institución → Visoría → Jugador
          </span>
        </div>
      </div>
    </section>
  );
}