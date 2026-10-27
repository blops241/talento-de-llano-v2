import {
  BadgeCheck,
  Building2,
  Check,
  LockKeyhole,
  MessagesSquare,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

const safetyPoints = [
  {
    icon: BadgeCheck,
    title: "Instituciones verificadas",
    description:
      "Los clubes e instituciones cuentan con un estado de verificación dentro de la plataforma.",
  },
  {
    icon: Building2,
    title: "Visores vinculados",
    description:
      "En el MVP, los visores deben estar relacionados con una institución deportiva verificada.",
  },
  {
    icon: UserRoundCheck,
    title: "Supervisión de menores",
    description:
      "Los jugadores menores pueden estar vinculados a una cuenta de tutor responsable.",
  },
  {
    icon: LockKeyhole,
    title: "Permisos según el rol",
    description:
      "La plataforma está planteada para limitar funciones y accesos dependiendo del tipo de usuario.",
  },
];

const tutorActions = [
  "Supervisar el perfil del jugador",
  "Consultar videos y actividad",
  "Revisar oportunidades",
  "Dar seguimiento a mensajes",
  "Gestionar autorizaciones",
];

export function SafetySection() {
  return (
    <section
      id="seguridad"
      className="relative overflow-hidden bg-[#e8e7e0] py-24 md:py-28"
    >
      <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

      <div className="tdl-container relative">
        {/* CABECERA */}
        <div className="grid gap-10 border-b border-[#d0cec6] pb-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
              Confianza y protección
            </span>

            <h2 className="tdl-display mt-6 max-w-4xl text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.7rem]">
              EL TALENTO
              <br />
              IMPORTA.
              <br />

              <span className="text-(--text-secondary)">
                LA SEGURIDAD
                <br />
                TAMBIÉN.
              </span>
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
              Diseño responsable
            </span>

            <p className="mt-4 text-lg leading-8 text-(--text-secondary)">
              La visibilidad deportiva no debería significar perder el control
              sobre quién puede interactuar con un jugador, especialmente
              cuando se trata de menores de edad.
            </p>
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="mt-12 grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          {/* PRINCIPIOS */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {safetyPoints.map(({ icon: Icon, title, description }, index) => (
                <article
                  key={title}
                  className="rounded-[26px] border border-[#d3d1c9] bg-[#f4f3ed] p-6 transition-colors duration-200 hover:bg-[#f8f7f2]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--dark) text-(--lime)">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                        0{index + 1}
                      </span>

                      <h3 className="mt-2 text-lg font-bold text-(--foreground)">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                        {description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-[26px] border border-dashed border-[#cbc9c0] p-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                Importante
              </span>

              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                Estas funciones forman parte del diseño previsto del MVP. Las
                políticas de privacidad, consentimiento y protección de menores
                deberán revisarse antes de operar con usuarios reales.
              </p>
            </div>
          </div>

          {/* PANEL TUTOR */}
          <div className="relative overflow-hidden rounded-[32px] bg-(--dark) text-white">
            <div className="tdl-grain pointer-events-none absolute inset-0 opacity-15" />

            <div className="pointer-events-none absolute top-[-80px] right-[-80px] h-72 w-72 rounded-full bg-(--lime) opacity-[0.035] blur-3xl" />

            <div className="relative border-b border-white/10 p-7 md:p-9">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-(--lime)">
                    Cuenta tutor
                  </span>

                  <h3 className="tdl-display mt-4 text-3xl leading-tight tracking-tighter md:text-5xl">
                    ACOMPAÑAMIENTO
                    <br />
                    PARA JUGADORES
                    <br />
                    MENORES.
                  </h3>
                </div>

                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-(--lime) sm:flex">
                  <ShieldCheck size={22} />
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/50">
                El tutor cuenta con un espacio propio desde el cual puede dar
                seguimiento al jugador menor vinculado a su cuenta.
              </p>
            </div>

            <div className="relative grid gap-px bg-white/10 md:grid-cols-[1fr_0.9fr]">
              {/* ACCIONES */}
              <div className="bg-[#12140f] p-7 md:p-9">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  El tutor puede
                </span>

                <div className="mt-6 space-y-4">
                  {tutorActions.map((action) => (
                    <div
                      key={action}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-(--lime)/25 bg-(--lime)/8 text-(--lime)">
                        <Check
                          size={12}
                          strokeWidth={3}
                        />
                      </div>

                      <span className="text-sm font-semibold text-white/70">
                        {action}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* COMUNICACIÓN */}
              <div className="bg-[#171a15] p-7 md:p-9">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <MessagesSquare size={18} />
                </div>

                <span className="mt-8 block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  Comunicación
                </span>

                <h4 className="tdl-display mt-3 text-2xl leading-tight tracking-tighter">
                  MAYOR CONTEXTO
                  <br />
                  EN CADA INTERACCIÓN.
                </h4>

                <p className="mt-4 text-sm leading-7 text-white/45">
                  Las interacciones se organizan de acuerdo con el rol del
                  usuario y la relación entre jugador, tutor, visor e
                  institución.
                </p>

                <div className="mt-7 rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25">
                    Ejemplo
                  </span>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    Un visor interesado en un menor está vinculado a una
                    institución identificable dentro de la plataforma.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col justify-between gap-4 border-t border-white/10 px-7 py-5 sm:flex-row sm:items-center md:px-9">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-(--lime)" />

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/30">
                  TDL / Tutor
                </span>
              </div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
                Supervisión · Contexto · Autorización
              </span>
            </div>
          </div>
        </div>

        {/* PIE */}
        <div className="mt-12 border-t border-[#d0cec6] pt-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
              Talento de Llano / Seguridad
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-(--text-secondary)">
              Jugador · Tutor · Visor · Institución
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}