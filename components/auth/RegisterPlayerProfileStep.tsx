"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  ShieldCheck,
  Trophy,
} from "lucide-react";

import { useRegister } from "@/components/auth/RegisterContext";

type Props = {
  name: string;
  isMinor: boolean;
};

const STATES = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
];

const POSITIONS = [
  { value: "PORTERO", label: "Portero" },
  { value: "DEFENSA_CENTRAL", label: "Defensa central" },
  { value: "LATERAL_DERECHO", label: "Lateral derecho" },
  { value: "LATERAL_IZQUIERDO", label: "Lateral izquierdo" },
  { value: "MEDIO_CENTRO", label: "Mediocentro" },
  { value: "MEDIO_DEFENSIVO", label: "Mediocentro defensivo" },
  { value: "MEDIO_OFENSIVO", label: "Mediocentro ofensivo" },
  { value: "EXTREMO_DERECHO", label: "Extremo derecho" },
  { value: "EXTREMO_IZQUIERDO", label: "Extremo izquierdo" },
  { value: "DELANTERO", label: "Delantero" },
];

export function RegisterPlayerProfileStep({
  name,
  isMinor,
}: Props) {
  const router = useRouter();

  const {
    account,
    playerProfile,
    setPlayerProfile,
  } = useRegister();

  const [state, setState] = useState(
    playerProfile?.state ?? "",
  );

  const [city, setCity] = useState(
    playerProfile?.city ?? "",
  );

  const [primaryPosition, setPrimaryPosition] = useState(
    playerProfile?.primaryPosition ?? "",
  );

  const [secondaryPosition, setSecondaryPosition] = useState(
    playerProfile?.secondaryPosition ?? "",
  );

  const [dominantFoot, setDominantFoot] = useState(
    playerProfile?.dominantFoot ?? "",
  );

  const [heightCm, setHeightCm] = useState(
    playerProfile?.heightCm ?? "",
  );

  const [competitiveLevel, setCompetitiveLevel] = useState(
    playerProfile?.competitiveLevel ?? "",
  );

  const [currentClub, setCurrentClub] = useState(
    playerProfile?.currentClub ?? "",
  );

  const [availability, setAvailability] = useState(
    playerProfile?.availability ?? "AVAILABLE",
  );

  const [error, setError] = useState("");

  const playerName = account?.firstName || name || "Jugador";
  const playerIsMinor = account?.isMinor ?? isMinor;

  const heightNumber = Number(heightCm);

  const heightIsValid =
    heightCm !== "" &&
    Number.isFinite(heightNumber) &&
    heightNumber >= 120 &&
    heightNumber <= 230;

  const formComplete =
    state.length > 0 &&
    city.trim().length >= 2 &&
    primaryPosition.length > 0 &&
    dominantFoot.length > 0 &&
    heightIsValid &&
    competitiveLevel.length > 0 &&
    availability.length > 0;

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    if (!account) {
      router.push("/register?role=player&step=account");
      return;
    }

    if (!formComplete) {
      setError(
        "Completa correctamente los campos obligatorios.",
      );
      return;
    }

    setPlayerProfile({
      state,
      city: city.trim(),
      primaryPosition,
      secondaryPosition,
      dominantFoot,
      heightCm,
      competitiveLevel,
      currentClub: currentClub.trim(),
      availability,
    });

    router.push("/register?role=player&step=legal");
  }

  return (
    <main className="min-h-screen bg-(--background)">
      <div className="grid min-h-screen lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="relative hidden overflow-hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="tdl-noise-soft absolute inset-0 opacity-30" />

          <button
            type="button"
            onClick={() =>
              router.push(
                "/register?role=player&step=account",
              )
            }
            className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white"
          >
            <ArrowLeft size={17} />
            Volver
          </button>

          <div className="relative z-10 max-w-145">
            <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Paso 03 / 04 · Jugador
            </span>

            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] xl:text-6xl">
              Tu fútbol también
              <span className="block text-(--lime)">
                cuenta tu historia.
              </span>
            </h1>

            <p className="mt-6 max-w-xl leading-7 text-white/60">
              Hola, {playerName}. Estos datos ayudarán a
              describir tu perfil deportivo y permitirán que
              posteriormente los visores encuentren talento
              usando filtros especializados.
            </p>

            <div className="mt-9 space-y-4">
              <Feature>Posición y perfil deportivo</Feature>
              <Feature>Nivel competitivo</Feature>
              <Feature>Ubicación y disponibilidad</Feature>
            </div>
          </div>

          <div className="relative z-10 flex gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            {playerIsMinor
              ? "Tu perfil tendrá restricciones adicionales por ser menor de edad."
              : "Tú decides qué información deportiva compartir."}
          </div>
        </aside>

        <section className="flex justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-180">
            <Header
              title="Completa tu perfil deportivo"
              description="Queremos conocer el contexto en el que juegas actualmente."
            />

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Estado">
                  <select
                    value={state}
                    onChange={(event) =>
                      setState(event.target.value)
                    }
                    className="input"
                  >
                    <option value="">
                      Selecciona un estado
                    </option>

                    {STATES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Ciudad">
                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                    />

                    <input
                      value={city}
                      onChange={(event) =>
                        setCity(event.target.value)
                      }
                      placeholder="Puerto Vallarta"
                      className="input pl-11"
                    />
                  </div>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Posición principal">
                  <select
                    value={primaryPosition}
                    onChange={(event) =>
                      setPrimaryPosition(
                        event.target.value,
                      )
                    }
                    className="input"
                  >
                    <option value="">
                      Selecciona tu posición
                    </option>

                    {POSITIONS.map((position) => (
                      <option
                        key={position.value}
                        value={position.value}
                      >
                        {position.label}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Posición secundaria">
                  <select
                    value={secondaryPosition}
                    onChange={(event) =>
                      setSecondaryPosition(
                        event.target.value,
                      )
                    }
                    className="input"
                  >
                    <option value="">
                      Ninguna / opcional
                    </option>

                    {POSITIONS.map((position) => (
                      <option
                        key={position.value}
                        value={position.value}
                      >
                        {position.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Pierna dominante">
                  <select
                    value={dominantFoot}
                    onChange={(event) =>
                      setDominantFoot(
                        event.target.value,
                      )
                    }
                    className="input"
                  >
                    <option value="">
                      Selecciona una opción
                    </option>
                    <option value="RIGHT">Derecha</option>
                    <option value="LEFT">Izquierda</option>
                    <option value="BOTH">Ambas</option>
                  </select>
                </Field>

                <Field label="Estatura (cm)">
                  <input
                    type="number"
                    min="120"
                    max="230"
                    value={heightCm}
                    onChange={(event) =>
                      setHeightCm(event.target.value)
                    }
                    placeholder="185"
                    className="input"
                  />
                </Field>
              </div>

              <Field label="Nivel competitivo">
                <select
                  value={competitiveLevel}
                  onChange={(event) =>
                    setCompetitiveLevel(
                      event.target.value,
                    )
                  }
                  className="input"
                >
                  <option value="">
                    Selecciona tu nivel actual
                  </option>
                  <option value="RECREATIONAL">
                    Recreativo
                  </option>
                  <option value="SCHOOL">Escolar</option>
                  <option value="LOCAL_LEAGUE">
                    Liga local
                  </option>
                  <option value="ACADEMY">Academia</option>
                  <option value="YOUTH_ACADEMY">
                    Fuerzas básicas
                  </option>
                  <option value="SEMI_PROFESSIONAL">
                    Semiprofesional
                  </option>
                  <option value="PROFESSIONAL">
                    Profesional
                  </option>
                </select>
              </Field>

              <Field label="Club o equipo actual · Opcional">
                <div className="relative">
                  <Trophy
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                  />

                  <input
                    value={currentClub}
                    onChange={(event) =>
                      setCurrentClub(event.target.value)
                    }
                    placeholder="Nombre de tu equipo"
                    className="input pl-11"
                  />
                </div>
              </Field>

              <Field label="Disponibilidad">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Choice
                    active={availability === "AVAILABLE"}
                    onClick={() =>
                      setAvailability("AVAILABLE")
                    }
                    title="Disponible"
                    description="Busco oportunidades"
                  />

                  <Choice
                    active={availability === "LISTENING"}
                    onClick={() =>
                      setAvailability("LISTENING")
                    }
                    title="Escucho ofertas"
                    description="Abierto a conocer opciones"
                  />

                  <Choice
                    active={
                      availability === "NOT_AVAILABLE"
                    }
                    onClick={() =>
                      setAvailability("NOT_AVAILABLE")
                    }
                    title="No disponible"
                    description="No busco cambio ahora"
                  />
                </div>
              </Field>

              {error && (
                <div className="rounded-2xl border border-(--danger) bg-red-50 px-4 py-3 text-sm font-semibold text-(--danger)">
                  {error}
                </div>
              )}

              <Footer
                back={() =>
                  router.push(
                    "/register?role=player&step=account",
                  )
                }
                disabled={!formComplete}
              />
            </form>
          </div>
        </section>
      </div>

      <style jsx>{`
        .input {
          height: 52px;
          width: 100%;
          border-radius: 16px;
          border: 1px solid var(--border);
          background: var(--surface);
          padding-left: 16px;
          padding-right: 16px;
          font-size: 14px;
          outline: none;
        }

        .input:focus {
          border-color: var(--foreground);
        }
      `}</style>
    </main>
  );
}

function Header({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-9">
      <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
        Perfil deportivo
      </span>

      <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
        {title}
      </h2>

      <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
        {description}
      </p>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-black uppercase tracking-[0.12em] text-(--text-secondary)">
        {label}
      </label>
      {children}
    </div>
  );
}

function Feature({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 text-sm font-semibold text-white/70">
      <span className="flex size-7 items-center justify-center rounded-full bg-(--lime) text-(--dark)">
        <Check size={15} strokeWidth={3} />
      </span>
      {children}
    </div>
  );
}

function Choice({
  active,
  onClick,
  title,
  description,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition ${
        active
          ? "border-(--foreground) bg-(--lime-soft)"
          : "border-(--border) bg-(--surface)"
      }`}
    >
      <p className="text-sm font-black">{title}</p>
      <p className="mt-1 text-xs text-(--text-secondary)">
        {description}
      </p>
    </button>
  );
}

function Footer({
  back,
  disabled,
}: {
  back: () => void;
  disabled: boolean;
}) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-(--border) pt-6 sm:flex-row sm:justify-between">
      <button
        type="button"
        onClick={back}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-(--border) px-5 text-sm font-black"
      >
        <ArrowLeft size={17} />
        Atrás
      </button>

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-(--dark) px-6 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        Continuar
        <ArrowRight size={17} />
      </button>
    </div>
  );
}