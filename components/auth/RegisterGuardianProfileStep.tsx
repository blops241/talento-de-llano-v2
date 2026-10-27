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

export function RegisterGuardianProfileStep({
  name,
}: Props) {
  const router = useRouter();

  const {
    account,
    guardianProfile,
    setGuardianProfile,
  } = useRegister();

  const [state, setState] = useState(
    guardianProfile?.state ?? "",
  );

  const [city, setCity] = useState(
    guardianProfile?.city ?? "",
  );

  const [onboardingIntent, setOnboardingIntent] =
    useState(
      guardianProfile?.onboardingIntent ?? "",
    );

  const [error, setError] = useState("");

  const displayName = account?.firstName || name || "Tutor";

  const formComplete =
    state.length > 0 &&
    city.trim().length >= 2 &&
    onboardingIntent.length > 0;

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    if (!account) {
      router.push(
        "/register?role=guardian&step=account",
      );
      return;
    }

    if (!formComplete) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

    setGuardianProfile({
      state,
      city: city.trim(),
      onboardingIntent,
    });

    router.push(
      "/register?role=guardian&step=legal",
    );
  }

  return (
    <main className="min-h-screen bg-(--background)">
      <div className="grid min-h-screen lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="relative hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <button
            type="button"
            onClick={() =>
              router.push(
                "/register?role=guardian&step=account",
              )
            }
            className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-white/60"
          >
            <ArrowLeft size={17} />
            Volver
          </button>

          <div className="relative z-10 max-w-145">
            <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Paso 03 / 04 · Tutor
            </span>

            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em]">
              Acompaña.
              <span className="block text-(--lime)">
                Supervisa. Protege.
              </span>
            </h1>

            <p className="mt-6 leading-7 text-white/60">
              Hola, {displayName}. El perfil de Tutor está
              diseñado para acompañar de forma segura a
              jugadores menores de edad.
            </p>

            <div className="mt-9 space-y-4">
              <Feature>
                Supervisión de cuentas de menores
              </Feature>
              <Feature>
                Control de autorizaciones
              </Feature>
              <Feature>
                Vinculación segura con jugadores
              </Feature>
            </div>
          </div>

          <div className="relative z-10 flex gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            La relación Tutor-Jugador será verificada.
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-180">
            <div className="mb-9">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
                Perfil de Tutor
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                ¿Cómo usarás Talento de Llano?
              </h2>

              <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
                Esta información nos ayudará a preparar
                correctamente tu cuenta.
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

              <Field label="¿Qué necesitas hacer?">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Choice
                    active={
                      onboardingIntent ===
                      "LINK_EXISTING"
                    }
                    onClick={() =>
                      setOnboardingIntent(
                        "LINK_EXISTING",
                      )
                    }
                    title="Vincularme con un jugador"
                    description="El jugador ya tiene o tendrá su propia cuenta."
                  />

                  <Choice
                    active={
                      onboardingIntent ===
                      "MANAGE_MINOR"
                    }
                    onClick={() =>
                      setOnboardingIntent(
                        "MANAGE_MINOR",
                      )
                    }
                    title="Gestionar a un menor"
                    description="Quiero acompañar el proceso de registro de un menor."
                  />
                </div>
              </Field>

              <div className="rounded-2xl border border-(--lime) bg-(--lime-soft) p-4 text-sm leading-6">
                La selección no vinculará automáticamente
                ninguna cuenta. Talento de Llano verificará
                posteriormente la relación y las
                autorizaciones necesarias.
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
                    "/register?role=guardian&step=account",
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
      className={`rounded-2xl border p-5 text-left ${
        active
          ? "border-(--foreground) bg-(--lime-soft)"
          : "border-(--border) bg-(--surface)"
      }`}
    >
      <p className="font-black">{title}</p>
      <p className="mt-2 text-xs leading-5 text-(--text-secondary)">
        {description}
      </p>
    </button>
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