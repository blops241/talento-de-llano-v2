"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import {
  useRegister,
  type RegisterRole,
} from "@/components/auth/RegisterContext";

type RegisterAccountStepProps = {
  role: string;
};

type Today = {
  year: number;
  month: number;
  day: number;
};

const MONTHS = [
  { value: "01", label: "Enero" },
  { value: "02", label: "Febrero" },
  { value: "03", label: "Marzo" },
  { value: "04", label: "Abril" },
  { value: "05", label: "Mayo" },
  { value: "06", label: "Junio" },
  { value: "07", label: "Julio" },
  { value: "08", label: "Agosto" },
  { value: "09", label: "Septiembre" },
  { value: "10", label: "Octubre" },
  { value: "11", label: "Noviembre" },
  { value: "12", label: "Diciembre" },
];

function isRegisterRole(role: string): role is RegisterRole {
  return role === "player" || role === "guardian" || role === "scout";
}

function getDaysInMonth(month: number, year: number) {
  if (month === 2) {
    const leapYear =
      year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

    return leapYear ? 29 : 28;
  }

  if ([4, 6, 9, 11].includes(month)) {
    return 30;
  }

  return 31;
}

function calculateAge(
  year: number,
  month: number,
  day: number,
  today: Today,
) {
  let age = today.year - year;

  const birthdayHasPassed =
    today.month > month ||
    (today.month === month && today.day >= day);

  if (!birthdayHasPassed) {
    age -= 1;
  }

  return age;
}

export function RegisterAccountStep({
  role,
}: RegisterAccountStepProps) {
  const router = useRouter();

  const {
    account,
    setAccount,
    setRole,
  } = useRegister();

  const currentRole: RegisterRole = isRegisterRole(role)
    ? role
    : "player";

  const existingBirthDate = account?.birthDate?.split("-") ?? [];

  const [firstName, setFirstName] = useState(
    account?.firstName ?? "",
  );

  const [lastName, setLastName] = useState(
    account?.lastName ?? "",
  );

  const [birthYear, setBirthYear] = useState(
    existingBirthDate[0] ?? "",
  );

  const [birthMonth, setBirthMonth] = useState(
    existingBirthDate[1] ?? "",
  );

  const [birthDay, setBirthDay] = useState(
    existingBirthDate[2] ?? "",
  );

  const [email, setEmail] = useState(account?.email ?? "");
  const [password, setPassword] = useState(
    account?.password ?? "",
  );

  const [confirmPassword, setConfirmPassword] = useState(
    account?.password ?? "",
  );

  const [today, setToday] = useState<Today | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const now = new Date();

      setToday({
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        day: now.getDate(),
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const roleLabel = {
    player: "Jugador",
    guardian: "Tutor",
    scout: "Visor",
  }[currentRole];

  const years = useMemo(() => {
    if (!today) {
      return [];
    }

    const result: number[] = [];

    for (let year = today.year; year >= 1920; year -= 1) {
      result.push(year);
    }

    return result;
  }, [today]);

  const numberOfDays = useMemo(() => {
    if (!birthMonth || !birthYear) {
      return 31;
    }

    return getDaysInMonth(
      Number(birthMonth),
      Number(birthYear),
    );
  }, [birthMonth, birthYear]);

  const days = useMemo(
    () =>
      Array.from(
        { length: numberOfDays },
        (_, index) => index + 1,
      ),
    [numberOfDays],
  );

  const birthDate =
    birthYear && birthMonth && birthDay
      ? `${birthYear}-${birthMonth}-${birthDay.padStart(2, "0")}`
      : "";

  const age =
    today && birthYear && birthMonth && birthDay
      ? calculateAge(
          Number(birthYear),
          Number(birthMonth),
          Number(birthDay),
          today,
        )
      : null;

  const isMinor =
    currentRole === "player" &&
    age !== null &&
    age < 18;

  const adultRequired =
    currentRole === "guardian" ||
    currentRole === "scout";

  const emailIsValid =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const passwordIsValid = password.length >= 8;

  const passwordsMatch =
    password.length > 0 &&
    password === confirmPassword;

  const validAge =
    age !== null &&
    age >= 0 &&
    (!adultRequired || age >= 18);

  const formComplete =
    firstName.trim().length >= 2 &&
    lastName.trim().length >= 2 &&
    Boolean(birthDate) &&
    validAge &&
    emailIsValid &&
    passwordIsValid &&
    passwordsMatch;

  function handleMonthChange(value: string) {
    setBirthMonth(value);

    if (!value || !birthYear || !birthDay) {
      return;
    }

    const maxDays = getDaysInMonth(
      Number(value),
      Number(birthYear),
    );

    if (Number(birthDay) > maxDays) {
      setBirthDay("");
    }
  }

  function handleYearChange(value: string) {
    setBirthYear(value);

    if (!value || !birthMonth || !birthDay) {
      return;
    }

    const maxDays = getDaysInMonth(
      Number(birthMonth),
      Number(value),
    );

    if (Number(birthDay) > maxDays) {
      setBirthDay("");
    }
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");

    if (!formComplete) {
      if (
        adultRequired &&
        age !== null &&
        age < 18
      ) {
        setError(
          "Las cuentas de Tutor y Visor requieren ser mayor de edad.",
        );

        return;
      }

      if (!emailIsValid) {
        setError(
          "Ingresa un correo electrónico válido.",
        );

        return;
      }

      if (!passwordIsValid) {
        setError(
          "La contraseña debe tener al menos 8 caracteres.",
        );

        return;
      }

      if (!passwordsMatch) {
        setError(
          "Las contraseñas no coinciden.",
        );

        return;
      }

      setError(
        "Completa correctamente todos los campos obligatorios.",
      );

      return;
    }

    setRole(currentRole);

    setAccount({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      birthDate,
      email: email.trim().toLowerCase(),
      password,
      isMinor,
    });

    router.push(
      `/register?role=${currentRole}&step=profile`,
    );
  }

  return (
    <main className="min-h-screen bg-(--background) text-(--foreground)">
      <div className="grid min-h-screen lg:grid-cols-[0.82fr_1.18fr]">
        {/* PANEL IZQUIERDO */}
        <aside className="relative hidden overflow-hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="tdl-noise-soft absolute inset-0 opacity-30" />

          <div className="relative z-10">
            <button
              type="button"
              onClick={() => router.push("/register")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Cambiar tipo de cuenta
            </button>
          </div>

          <div className="relative z-10 max-w-145">
            <span className="mb-5 inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Paso 02 / 04 · {roleLabel}
            </span>

            <h1 className="max-w-180 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] xl:text-6xl">
              Tu cuenta empieza
              <span className="block text-(--lime)">
                contigo.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/60">
              Estos datos formarán la base de tu cuenta en
              Talento de Llano. Más adelante completarás la
              información específica según tu perfil.
            </p>

            <div className="mt-10 space-y-4">
              <FeatureItem>
                Datos personales básicos
              </FeatureItem>

              <FeatureItem>
                Acceso protegido con contraseña
              </FeatureItem>

              <FeatureItem>
                Configuración según tu tipo de cuenta
              </FeatureItem>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            Tus datos no se mostrarán públicamente por defecto.
          </div>
        </aside>

        {/* FORMULARIO */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-180">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <button
                type="button"
                onClick={() => router.push("/register")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--text-secondary)"
              >
                <ArrowLeft size={17} />
                Volver
              </button>

              <span className="text-xs font-black uppercase tracking-[0.18em] text-(--text-secondary)">
                02 / 04
              </span>
            </div>

            <div className="mb-9">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
                Datos de cuenta
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Cuéntanos quién eres
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-(--text-secondary)">
                Estás creando una cuenta de{" "}
                <strong className="text-(--foreground)">
                  {roleLabel}
                </strong>
                .
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* NOMBRE */}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel>Nombre</FieldLabel>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                    />

                    <input
                      type="text"
                      value={firstName}
                      onChange={(event) =>
                        setFirstName(event.target.value)
                      }
                      placeholder="Tu nombre"
                      autoComplete="given-name"
                      className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) pl-12 pr-4 text-sm font-medium outline-none transition focus:border-(--foreground)"
                    />
                  </div>
                </Field>

                <Field>
                  <FieldLabel>Apellidos</FieldLabel>

                  <input
                    type="text"
                    value={lastName}
                    onChange={(event) =>
                      setLastName(event.target.value)
                    }
                    placeholder="Tus apellidos"
                    autoComplete="family-name"
                    className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) px-4 text-sm font-medium outline-none transition focus:border-(--foreground)"
                  />
                </Field>
              </div>

              {/* FECHA */}
              <Field>
                <FieldLabel>
                  Fecha de nacimiento
                </FieldLabel>

                <div className="rounded-2xl border border-(--border) bg-(--surface) p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-(--text-secondary)">
                    <CalendarDays size={16} />
                    Selecciona tu fecha
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <select
                      aria-label="Día de nacimiento"
                      value={birthDay}
                      onChange={(event) =>
                        setBirthDay(event.target.value)
                      }
                      className="h-12 rounded-xl border border-(--border) bg-white px-3 text-sm outline-none focus:border-(--foreground)"
                    >
                      <option value="">Día</option>

                      {days.map((day) => (
                        <option
                          key={day}
                          value={String(day).padStart(
                            2,
                            "0",
                          )}
                        >
                          {day}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Mes de nacimiento"
                      value={birthMonth}
                      onChange={(event) =>
                        handleMonthChange(
                          event.target.value,
                        )
                      }
                      className="h-12 rounded-xl border border-(--border) bg-white px-3 text-sm outline-none focus:border-(--foreground)"
                    >
                      <option value="">Mes</option>

                      {MONTHS.map((month) => (
                        <option
                          key={month.value}
                          value={month.value}
                        >
                          {month.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Año de nacimiento"
                      value={birthYear}
                      onChange={(event) =>
                        handleYearChange(
                          event.target.value,
                        )
                      }
                      className="h-12 rounded-xl border border-(--border) bg-white px-3 text-sm outline-none focus:border-(--foreground)"
                    >
                      <option value="">Año</option>

                      {years.map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>

                  {age !== null && (
                    <p className="mt-3 text-xs font-semibold text-(--text-secondary)">
                      Edad calculada: {age} años
                    </p>
                  )}
                </div>
              </Field>

              {/* MENOR */}
              {isMinor && (
                <div className="rounded-2xl border border-(--lime) bg-(--lime-soft) p-4">
                  <div className="flex gap-3">
                    <ShieldCheck
                      size={20}
                      className="mt-0.5 shrink-0"
                    />

                    <div>
                      <p className="text-sm font-black">
                        Jugador menor de edad
                      </p>

                      <p className="mt-1 text-xs leading-5 text-(--text-secondary)">
                        Podrás continuar con el registro,
                        pero la cuenta requerirá vinculación
                        y autorización de un Tutor antes de
                        habilitar funciones sensibles.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {adultRequired &&
                age !== null &&
                age < 18 && (
                  <div className="rounded-2xl border border-(--danger) bg-red-50 p-4 text-sm font-semibold text-(--danger)">
                    Las cuentas de {roleLabel} requieren
                    que la persona sea mayor de edad.
                  </div>
                )}

              {/* EMAIL */}
              <Field>
                <FieldLabel>
                  Correo electrónico
                </FieldLabel>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="nombre@correo.com"
                    autoComplete="email"
                    className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) pl-12 pr-4 text-sm font-medium outline-none transition focus:border-(--foreground)"
                  />
                </div>
              </Field>

              {/* CONTRASEÑA */}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel>Contraseña</FieldLabel>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                    />

                    <input
                      type="password"
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Mínimo 8 caracteres"
                      autoComplete="new-password"
                      className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) pl-12 pr-4 text-sm font-medium outline-none transition focus:border-(--foreground)"
                    />
                  </div>
                </Field>

                <Field>
                  <FieldLabel>
                    Confirmar contraseña
                  </FieldLabel>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(
                        event.target.value,
                      )
                    }
                    placeholder="Repite tu contraseña"
                    autoComplete="new-password"
                    className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) px-4 text-sm font-medium outline-none transition focus:border-(--foreground)"
                  />
                </Field>
              </div>

              <div className="flex flex-wrap gap-2">
                <ValidationBadge
                  valid={passwordIsValid}
                  text="8+ caracteres"
                />

                <ValidationBadge
                  valid={passwordsMatch}
                  text="Las contraseñas coinciden"
                />

                <ValidationBadge
                  valid={emailIsValid}
                  text="Correo válido"
                />
              </div>

              {error && (
                <div className="rounded-2xl border border-(--danger) bg-red-50 px-4 py-3 text-sm font-semibold text-(--danger)">
                  {error}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-(--border) pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() =>
                    router.push("/register")
                  }
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-(--border) px-5 text-sm font-black transition hover:bg-(--surface-soft)"
                >
                  <ArrowLeft size={17} />
                  Atrás
                </button>

                <button
                  type="submit"
                  disabled={!formComplete}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-(--dark) px-6 text-sm font-black text-white transition hover:bg-(--dark-soft) disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continuar
                  <ArrowRight size={17} />
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="space-y-2">{children}</div>;
}

function FieldLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <label className="block text-xs font-black uppercase tracking-[0.12em] text-(--text-secondary)">
      {children}
    </label>
  );
}

function FeatureItem({
  children,
}: {
  children: React.ReactNode;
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

function ValidationBadge({
  valid,
  text,
}: {
  valid: boolean;
  text: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
        valid
          ? "bg-(--lime-soft) text-(--foreground)"
          : "bg-(--surface-soft) text-(--text-secondary)"
      }`}
    >
      <Check size={13} />
      {text}
    </span>
  );
}