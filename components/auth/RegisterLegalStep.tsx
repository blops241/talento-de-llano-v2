"use client";

import {
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import {
  useRegister,
  type RegisterRole,
} from "@/components/auth/RegisterContext";

type Props = {
  role: RegisterRole;
};

export function RegisterLegalStep({
  role,
}: Props) {
  const router = useRouter();

  const {
    account,
    playerProfile,
    guardianProfile,
    scoutProfile,
    resetRegistration,
  } = useRegister();

  const [termsAccepted, setTermsAccepted] =
    useState(false);

  const [
    privacyAcknowledged,
    setPrivacyAcknowledged,
  ] = useState(false);

  const [
    informationConfirmed,
    setInformationConfirmed,
  ] = useState(false);

  const [
    communicationsAccepted,
    setCommunicationsAccepted,
  ] = useState(false);

  const [
    minorRestrictionsAcknowledged,
    setMinorRestrictionsAcknowledged,
  ] = useState(false);

  const [submitting, setSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [finished, setFinished] =
    useState(false);

  const [completedName, setCompletedName] =
    useState("");

  const isMinor =
    role === "player" &&
    account?.isMinor === true;

  const roleLabel = {
    player: "Jugador",
    guardian: "Tutor",
    scout: "Visor",
  }[role];

  const profile =
    role === "player"
      ? playerProfile
      : role === "guardian"
        ? guardianProfile
        : scoutProfile;

  useEffect(() => {
    // Si la cuenta ya terminó de crearse,
    // no redireccionamos aunque el contexto
    // se limpie después.
    if (finished) {
      return;
    }

    if (!account) {
      router.replace(
        `/register?role=${role}&step=account`,
      );

      return;
    }

    if (!profile) {
      router.replace(
        `/register?role=${role}&step=profile`,
      );
    }
  }, [
    account,
    profile,
    role,
    router,
    finished,
  ]);

  const requiredAccepted =
    termsAccepted &&
    privacyAcknowledged &&
    informationConfirmed &&
    (!isMinor ||
      minorRestrictionsAcknowledged);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      !account ||
      !profile ||
      !requiredAccepted ||
      submitting
    ) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "/api/register/complete",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            role,

            account: {
              firstName:
                account.firstName,

              lastName:
                account.lastName,

              birthDate:
                account.birthDate,

              email:
                account.email,

              password:
                account.password,
            },

            profile,

            legal: {
              termsAccepted,

              privacyAcknowledged,

              informationConfirmed,

              communicationsAccepted,

              minorRestrictionsAcknowledged,
            },
          }),
        },
      );

      let result: {
        success?: boolean;
        message?: string;
      };

      try {
        result =
          (await response.json()) as {
            success?: boolean;
            message?: string;
          };
      } catch {
        throw new Error(
          "El servidor devolvió una respuesta inválida.",
        );
      }

      if (!response.ok) {
        setError(
          result.message ??
            "No pudimos crear tu cuenta.",
        );

        return;
      }

      /*
       * Guardamos el nombre antes de limpiar
       * cualquier información del registro.
       */
      setCompletedName(
        account.firstName,
      );

      /*
       * Primero mostramos la pantalla
       * de registro completado.
       *
       * NO hacemos resetRegistration()
       * aquí porque account/profile quedarían
       * en null y el useEffect podría intentar
       * regresar al flujo de registro.
       */
      setFinished(true);
    } catch (requestError) {
      console.error(
        "Error creando cuenta:",
        requestError,
      );

      setError(
        requestError instanceof Error
          ? requestError.message
          : "No pudimos comunicarnos con el servidor. Inténtalo nuevamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  /*
   * Después de crear la cuenta,
   * mostramos la confirmación.
   */
  if (finished) {
    return (
      <RegistrationReady
        name={completedName}
        role={role}
        onContinue={() => {
          /*
           * Aquí sí limpiamos los datos
           * temporales del formulario.
           */
          resetRegistration();

          /*
           * Más adelante cambiaremos "/"
           * por el dashboard correspondiente
           * según el rol.
           */
          router.push("/");
          router.refresh();
        }}
      />
    );
  }

  /*
   * Mientras useEffect redirecciona
   * si alguien llegó directamente a esta URL.
   */
  if (!account || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-(--background)">
        <Loader2 className="size-7 animate-spin" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-(--background)">
      <div className="grid min-h-screen lg:grid-cols-[0.82fr_1.18fr]">
        {/* PANEL IZQUIERDO */}
        <aside className="relative hidden overflow-hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="tdl-noise-soft absolute inset-0 opacity-30" />

          <button
            type="button"
            disabled={submitting}
            onClick={() =>
              router.push(
                `/register?role=${role}&step=profile`,
              )
            }
            className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={17} />
            Volver
          </button>

          <div className="relative z-10 max-w-145">
            <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Paso 04 / 04 · {roleLabel}
            </span>

            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] xl:text-6xl">
              Seguridad antes
              <span className="block text-(--lime)">
                que exposición.
              </span>
            </h1>

            <p className="mt-6 max-w-xl leading-7 text-white/60">
              Antes de crear tu cuenta,
              necesitamos confirmar las
              condiciones básicas de uso,
              privacidad y seguridad de Talento
              de Llano.
            </p>

            <div className="mt-9 space-y-4">
              <Feature>
                Cuenta personal protegida
              </Feature>

              <Feature>
                Tratamiento responsable de datos
              </Feature>

              <Feature>
                Reglas especiales para menores
              </Feature>
            </div>
          </div>

          <div className="relative z-10 flex gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            Talento de Llano prioriza la
            seguridad de sus usuarios.
          </div>
        </aside>

        {/* CONTENIDO */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-180">
            <div className="mb-8 lg:hidden">
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  router.push(
                    `/register?role=${role}&step=profile`,
                  )
                }
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--text-secondary) disabled:opacity-40"
              >
                <ArrowLeft size={17} />
                Volver
              </button>
            </div>

            <div className="mb-9">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
                Privacidad y condiciones
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Último paso,{" "}
                {account.firstName}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-(--text-secondary)">
                Revisa y confirma los puntos
                necesarios para crear tu cuenta
                de {roleLabel}.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <LegalDocumentCard
                title="Términos de uso"
                description="Acepto las condiciones generales para utilizar Talento de Llano."
                checked={termsAccepted}
                onChange={
                  setTermsAccepted
                }
                disabled={submitting}
                required
              />

              <LegalDocumentCard
                title="Aviso de privacidad"
                description="Confirmo que he sido informado sobre el tratamiento de mis datos personales."
                checked={
                  privacyAcknowledged
                }
                onChange={
                  setPrivacyAcknowledged
                }
                disabled={submitting}
                required
              />

              <LegalDocumentCard
                title="Información proporcionada"
                description="Confirmo que los datos ingresados durante el registro son verdaderos y corresponden a mi cuenta."
                checked={
                  informationConfirmed
                }
                onChange={
                  setInformationConfirmed
                }
                disabled={submitting}
                required
              />

              {isMinor && (
                <LegalDocumentCard
                  title="Cuenta de jugador menor de edad"
                  description="Entiendo que esta cuenta tendrá funciones restringidas hasta completar la vinculación y autorización correspondiente con un Tutor."
                  checked={
                    minorRestrictionsAcknowledged
                  }
                  onChange={
                    setMinorRestrictionsAcknowledged
                  }
                  disabled={submitting}
                  required
                />
              )}

              <LegalDocumentCard
                title="Comunicaciones opcionales"
                description="Acepto recibir novedades, actualizaciones y comunicaciones informativas de Talento de Llano."
                checked={
                  communicationsAccepted
                }
                onChange={
                  setCommunicationsAccepted
                }
                disabled={submitting}
              />

              <div className="rounded-2xl border border-(--border) bg-(--surface-soft) p-4">
                <div className="flex gap-3">
                  <FileText
                    size={20}
                    className="mt-0.5 shrink-0"
                  />

                  <div>
                    <p className="text-sm font-black">
                      Documentos legales en
                      preparación
                    </p>

                    <p className="mt-1 text-xs leading-5 text-(--text-secondary)">
                      Esta versión del proyecto
                      todavía utiliza textos de
                      registro provisionales.
                      Antes de un lanzamiento
                      público se incorporarán las
                      versiones legales
                      definitivas y su registro
                      versionado.
                    </p>
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border border-(--danger) bg-red-50 px-4 py-3 text-sm font-semibold text-(--danger)">
                  {error}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-(--border) pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    router.push(
                      `/register?role=${role}&step=profile`,
                    )
                  }
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-(--border) px-5 text-sm font-black transition hover:bg-(--surface-soft) disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ArrowLeft size={17} />
                  Atrás
                </button>

                <button
                  type="submit"
                  disabled={
                    !requiredAccepted ||
                    submitting
                  }
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-(--dark) px-6 text-sm font-black text-white transition hover:bg-(--dark-soft) disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />
                      Creando cuenta...
                    </>
                  ) : (
                    <>
                      Crear cuenta
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function LegalDocumentCard({
  title,
  description,
  checked,
  onChange,
  required = false,
  disabled = false,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <label
      className={`block rounded-2xl border p-5 transition ${
        disabled
          ? "cursor-not-allowed opacity-60"
          : "cursor-pointer"
      } ${
        checked
          ? "border-(--foreground) bg-(--lime-soft)"
          : "border-(--border) bg-(--surface)"
      }`}
    >
      <div className="flex gap-4">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) =>
            onChange(
              event.target.checked,
            )
          }
          className="mt-1 size-4 accent-black"
        />

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-black">
              {title}
            </p>

            {required && (
              <span className="rounded-full bg-(--dark) px-2 py-1 text-[10px] font-black uppercase tracking-wide text-white">
                Obligatorio
              </span>
            )}
          </div>

          <p className="mt-2 text-xs leading-5 text-(--text-secondary)">
            {description}
          </p>
        </div>
      </div>
    </label>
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
        <Check
          size={15}
          strokeWidth={3}
        />
      </span>

      {children}
    </div>
  );
}

function RegistrationReady({
  name,
  role,
  onContinue,
}: {
  name: string;
  role: RegisterRole;
  onContinue: () => void;
}) {
  const messages = {
    player:
      "Tu cuenta de jugador y tu perfil deportivo ya fueron creados.",

    guardian:
      "Tu cuenta de Tutor ya fue creada. Después podrás realizar la vinculación con jugadores menores.",

    scout:
      "Tu cuenta de Visor ya fue creada. Las herramientas de scouting permanecerán restringidas hasta tener una vinculación institucional verificada.",
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--background) px-5">
      <div className="w-full max-w-145 rounded-3xl border border-(--border) bg-(--surface) p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-(--lime)">
          <CheckCircle2
            size={32}
            strokeWidth={2.5}
          />
        </div>

        <span className="mt-7 inline-block text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
          Registro completado
        </span>

        <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
          Bienvenido, {name}
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-(--text-secondary)">
          {messages[role]}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-(--dark) px-7 text-sm font-black text-white transition hover:bg-(--dark-soft)"
        >
          Continuar
          <ArrowRight size={17} />
        </button>
      </div>
    </main>
  );
}