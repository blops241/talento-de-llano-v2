import {
  EyeOff,
  Search,
  ShieldCheck,
} from "lucide-react";

const painPoints = [
  {
    number: "01",
    title: "Mucho talento pasa desapercibido",
    description:
      "Hay jugadores con capacidad deportiva que compiten fuera de los espacios donde normalmente se realizan procesos de visoría.",
    icon: EyeOff,
  },
  {
    number: "02",
    title: "Buscar talento es difícil",
    description:
      "Los visores necesitan información organizada para encontrar jugadores por edad, posición, ubicación y disponibilidad.",
    icon: Search,
  },
  {
    number: "03",
    title: "La confianza importa",
    description:
      "Talento de Llano busca conectar jugadores con visores vinculados a instituciones verificadas.",
    icon: ShieldCheck,
  },
];

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-(--background) py-24 md:py-28">
      <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

      <div className="tdl-container relative">
        {/* =========================
            BLOQUE EDITORIAL SUPERIOR
        ========================== */}
        <div className="grid gap-10 border-b border-(--border) pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="max-w-[740px]">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
              Talento de Llano
            </span>

            <h2 className="tdl-display mt-6 text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.8rem]">
              NO NECESITAS
              <br />
              HACERTE VIRAL.
              <span className="mt-2 block text-(--text-secondary)">
                NECESITAS QUE TE VEA
                <br />
                LA PERSONA CORRECTA.
              </span>
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-(--border) bg-(--surface) p-8 md:p-10">
            <div className="absolute top-0 right-0 h-24 w-24 rounded-bl-[26px] border-l border-b border-(--border) bg-(--surface-soft)" />

            <div className="max-w-[660px]">
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
                Lo que cambia
              </span>

              <p className="mt-5 text-lg leading-8 text-(--foreground)">
                En muchas redes sociales la visibilidad depende de seguidores,
                alcance o viralidad. Talento de Llano propone algo distinto:
                organizar la información deportiva para que el descubrimiento
                no dependa únicamente del algoritmo.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[20px] border border-(--border) bg-(--background) p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                    En redes
                  </span>

                  <p className="mt-3 text-sm leading-6 text-(--foreground)">
                    Ser visto suele depender de alcance, contactos o exposición.
                  </p>
                </div>

                <div className="rounded-[20px] border border-(--border) bg-(--background) p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                    En Talento de Llano
                  </span>

                  <p className="mt-3 text-sm leading-6 text-(--foreground)">
                    La visibilidad se apoya en perfil, video, filtros y contexto
                    deportivo.
                  </p>
                </div>

                <div className="rounded-[20px] border border-(--border) bg-(--background) p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                    Objetivo
                  </span>

                  <p className="mt-3 text-sm leading-6 text-(--foreground)">
                    Acercar al jugador correcto con la institución o visor adecuado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            PROBLEMA
        ========================== */}
        <div className="grid gap-12 pt-20 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="max-w-[700px]">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-(--text-secondary)">
              El problema
            </span>

            <h3 className="tdl-display mt-6 text-5xl leading-[0.9] tracking-tighter md:text-7xl xl:text-[5.4rem]">
              EL TALENTO
              <br />
              ESTÁ.
              <span className="block text-(--text-secondary)">
                LO DIFÍCIL ES
                <br />
                ENCONTRARLO.
              </span>
            </h3>

            <p className="mt-8 max-w-[560px] text-lg leading-8 text-(--text-secondary)">
              No todos los futbolistas tienen acceso a academias grandes,
              torneos importantes o contactos dentro de clubes. Talento de
              Llano busca reducir esa distancia mediante perfiles deportivos,
              videos y herramientas de búsqueda especializadas.
            </p>

            <div className="mt-10 rounded-[28px] border border-(--border) bg-(--surface) p-6 md:p-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--text-secondary)">
                Lo que buscamos resolver
              </span>

              <p className="mt-4 text-base leading-7 text-(--foreground)">
                Que un jugador no necesite depender solamente de una publicación
                o de ser conocido por alguien para tener oportunidad de ser
                encontrado.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {painPoints.map(({ number, title, description, icon: Icon }) => (
              <article
                key={number}
                className="rounded-[30px] border border-(--border) bg-(--surface) p-7 shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-(--lime)">
                    <Icon
                      size={22}
                      className="text-black"
                    />
                  </div>

                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
                      {number}
                    </span>

                    <h4 className="mt-3 text-2xl font-black tracking-tight text-(--foreground)">
                      {title}
                    </h4>

                    <p className="mt-4 max-w-[680px] text-base leading-8 text-(--text-secondary)">
                      {description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}