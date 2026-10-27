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
  Building2,
  Check,
  ShieldCheck,
} from "lucide-react";

import { useRegister } from "@/components/auth/RegisterContext";

type Props = {
  name: string;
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

export function RegisterScoutProfileStep({
  name,
}: Props) {
  const router = useRouter();

  const {
    account,
    scoutProfile,
    setScoutProfile,
  } = useRegister();

  const [state, setState] = useState(
    scoutProfile?.state ?? "",
  );

  const [city, setCity] = useState(
    scoutProfile?.city ?? "",
  );

  const [
    professionalFunction,
    setProfessionalFunction,
  ] = useState(
    scoutProfile?.professionalFunction ?? "",
  );

  const [experience, setExperience] = useState(
    scoutProfile?.experience ?? "",
  );

  const [
    claimedInstitutionName,
    setClaimedInstitutionName,
  ] = useState(
    scoutProfile?.claimedInstitutionName ?? "",
  );

  const [error, setError] = useState("");

  const displayName = account?.firstName || name || "Visor";

  const formComplete =
    state.length > 0 &&
    city.trim().length >= 2 &&
    professionalFunction.length > 0 &&
    experience.length > 0;

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    if (!account) {
      router.push("/register?role=scout&step=account");
      return;
    }

    if (!formComplete) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

    setScoutProfile({
      state,
      city: city.trim(),
      professionalFunction,
      experience,
      claimedInstitutionName:
        claimedInstitutionName.trim(),
    });

    router.push("/register?role=scout&step=legal");
  }

  return (
    <main className="min-h-screen bg-(--background)">
      <div className="grid min-h-screen lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="relative hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <button
            type="button"
            onClick={() =>
              router.push(
                "/register?role=scout&step=account",
              )
            }
            className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-white/60"
          >
            <ArrowLeft size={17} />
            Volver
          </button>

          <div className="relative z-10 max-w-145">
            <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Paso 03 / 04 · Visor
            </span>

            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em]">
              Encuentra talento
              <span className="block text-(--lime)">
                con contexto.
              </span>
            </h1>

            <p className="mt-6 leading-7 text-white/60">
              Hola, {displayName}. Queremos conocer tu
              experiencia profesional antes de habilitar
              herramientas de scouting.
            </p>

            <div className="mt-9 space-y-4">
              <Feature>Identidad personal del visor</Feature>
              <Feature>
                Vinculación con institución verificada
              </Feature>
              <Feature>
                Herramientas profesionales de búsqueda
              </Feature>
            </div>
          </div>

          <div className="relative z-10 flex gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            No permitimos visores independientes en el MVP.
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-180">
            <div className="mb-9">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
                Perfil profesional
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Cuéntanos sobre tu experiencia
              </h2>

              <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
                Tu cuenta podrá crearse, pero las funciones
                de scouting quedarán restringidas hasta que
                exista una vinculación institucional
                verificada.
              </p>
            </div>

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
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Ciudad">
                  <input
                    value={city}
                    onChange={(event) =>
                      setCity(event.target.value)
                    }
                    placeholder="Tu ciudad"
                    className="input"
                  />
                </Field>
              </div>

              <Field label="Función profesional">
                <select
                  value={professionalFunction}
                  onChange={(event) =>
                    setProfessionalFunction(
                      event.target.value,
                    )
                  }
                  className="input"
                >
                  <option value="">
                    Selecciona una función
                  </option>
                  <option value="SCOUT">
                    Visor / Scout
                  </option>
                  <option value="COACH">
                    Entrenador
                  </option>
                  <option value="SPORTING_DIRECTOR">
                    Director deportivo
                  </option>
                  <option value="SPORTS_COORDINATOR">
                    Coordinador deportivo
                  </option>
                  <option value="ANALYST">
                    Analista
                  </option>
                  <option value="TALENT_RECRUITMENT">
                    Captación de talento
                  </option>
                  <option value="OTHER">Otro</option>
                </select>
              </Field>

              <Field label="Experiencia">
                <select
                  value={experience}
                  onChange={(event) =>
                    setExperience(event.target.value)
                  }
                  className="input"
                >
                  <option value="">
                    Selecciona tu experiencia
                  </option>
                  <option value="LESS_THAN_ONE_YEAR">
                    Menos de 1 año
                  </option>
                  <option value="ONE_TO_TWO_YEARS">
                    1 a 2 años
                  </option>
                  <option value="THREE_TO_FIVE_YEARS">
                    3 a 5 años
                  </option>
                  <option value="SIX_TO_TEN_YEARS">
                    6 a 10 años
                  </option>
                  <option value="MORE_THAN_TEN_YEARS">
                    Más de 10 años
                  </option>
                </select>
              </Field>

              <Field label="Institución donde colaboras · Opcional">
                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                  />

                  <input
                    value={claimedInstitutionName}
                    onChange={(event) =>
                      setClaimedInstitutionName(
                        event.target.value,
                      )
                    }
                    placeholder="Ej. Club Deportivo..."
                    className="input pl-11"
                  />
                </div>
              </Field>

              <div className="rounded-2xl border border-(--lime) bg-(--lime-soft) p-4 text-sm leading-6">
                Escribir el nombre de una institución{" "}
                <strong>no crea una vinculación</strong>.
                Talento de Llano deberá verificar y aprobar
                posteriormente la relación con una
                institución registrada.
              </div>

              {error && (
                <div className="rounded-2xl border border-(--danger) bg-red-50 p-4 text-sm font-semibold text-(--danger)">
                  {error}
                </div>
              )}

              <Footer
                disabled={!formComplete}
                back={() =>
                  router.push(
                    "/register?role=scout&step=account",
                  )
                }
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
          padding: 0 16px;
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
        <Check size={15} />
      </span>
      {children}
    </div>
  );
}

function Footer({
  disabled,
  back,
}: {
  disabled: boolean;
  back: () => void;
}) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-(--border) pt-6 sm:flex-row sm:justify-between">
      <button
        type="button"
        onClick={back}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-(--border) px-5 font-black"
      >
        <ArrowLeft size={17} />
        Atrás
      </button>

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-(--dark) px-6 font-black text-white disabled:opacity-40"
      >
        Continuar
        <ArrowRight size={17} />
      </button>
    </div>
  );
}