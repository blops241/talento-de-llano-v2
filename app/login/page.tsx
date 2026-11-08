"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const formComplete =
    email.trim().length > 0 &&
    password.length >= 8;

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (!formComplete || submitting) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const { error: signInError } =
        await authClient.signIn.email({
          email: email.trim().toLowerCase(),
          password,
          rememberMe,
        });

      if (signInError) {
        if (
          signInError.status === 401 ||
          signInError.code === "INVALID_EMAIL_OR_PASSWORD"
        ) {
          setError(
            "El correo o la contraseña no son correctos.",
          );
        } else {
          setError(
            signInError.message ??
              "No pudimos iniciar sesión.",
          );
        }

        return;
      }

      router.push("/");
      router.refresh();
    } catch (requestError) {
      console.error(
        "Error al iniciar sesión:",
        requestError,
      );

      setError(
        "No pudimos comunicarnos con el servidor. Inténtalo nuevamente.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-(--background) text-(--foreground)">
      <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
        {/* PANEL IZQUIERDO */}
        <aside className="relative hidden overflow-hidden bg-(--dark) px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="tdl-noise-soft absolute inset-0 opacity-30" />

          <div className="relative z-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Volver al inicio
            </Link>
          </div>

          <div className="relative z-10 max-w-145">
            <span className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-(--lime)">
              Talento de Llano
            </span>

            <h1 className="mt-6 text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] xl:text-6xl">
              Tu oportunidad
              <span className="block text-(--lime)">
                sigue aquí.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/60">
              Inicia sesión para continuar con tu perfil,
              oportunidades y herramientas dentro de Talento
              de Llano.
            </p>

            <div className="mt-10 space-y-4">
              <Feature>
                Tu perfil permanece vinculado a tu cuenta
              </Feature>

              <Feature>
                Acceso protegido mediante Better Auth
              </Feature>

              <Feature>
                Funciones adaptadas según tu tipo de usuario
              </Feature>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-xs text-white/40">
            <ShieldCheck size={16} />
            Acceso seguro a Talento de Llano
          </div>
        </aside>

        {/* LOGIN */}
        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-145">
            <div className="mb-8 lg:hidden">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-(--text-secondary)"
              >
                <ArrowLeft size={17} />
                Volver
              </Link>
            </div>

            <div className="mb-9">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-(--text-secondary)">
                Acceso
              </span>

              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Inicia sesión
              </h2>

              <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
                Ingresa con el correo y contraseña que
                utilizaste al crear tu cuenta.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* EMAIL */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-black uppercase tracking-[0.12em] text-(--text-secondary)"
                >
                  Correo electrónico
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                  />

                  <input
                    id="email"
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
              </div>

              {/* PASSWORD */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-black uppercase tracking-[0.12em] text-(--text-secondary)"
                >
                  Contraseña
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-(--text-secondary)"
                  />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Tu contraseña"
                    autoComplete="current-password"
                    className="h-13 w-full rounded-2xl border border-(--border) bg-(--surface) pl-12 pr-12 text-sm font-medium outline-none transition focus:border-(--foreground)"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current,
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Ocultar contraseña"
                        : "Mostrar contraseña"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-(--text-secondary) transition hover:text-(--foreground)"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* OPCIONES */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-(--text-secondary)">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(
                        event.target.checked,
                      )
                    }
                    className="size-4 accent-black"
                  />

                  Mantener sesión iniciada
                </label>

                <button
                  type="button"
                  className="text-sm font-black text-(--foreground) transition hover:opacity-60"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-2xl border border-(--danger) bg-red-50 px-4 py-3 text-sm font-semibold text-(--danger)">
                  {error}
                </div>
              )}

              {/* LOGIN */}
              <button
                type="submit"
                disabled={
                  !formComplete ||
                  submitting
                }
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-(--dark) px-6 text-sm font-black text-white transition hover:bg-(--dark-soft) disabled:cursor-not-allowed disabled:opacity-40"
              >
                {submitting ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Iniciando sesión...
                  </>
                ) : (
                  <>
                    Iniciar sesión
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              {/* REGISTRO */}
              <div className="border-t border-(--border) pt-6 text-center">
                <p className="text-sm text-(--text-secondary)">
                  ¿Todavía no tienes cuenta?
                </p>

                <Link
                  href="/register"
                  className="mt-3 inline-flex h-12 items-center justify-center rounded-2xl border border-(--border) px-6 text-sm font-black transition hover:bg-(--surface-soft)"
                >
                  Crear una cuenta
                </Link>
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function Feature({
  children,
}: {
  children: React.ReactNode;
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