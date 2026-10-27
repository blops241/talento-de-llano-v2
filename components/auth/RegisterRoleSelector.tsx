"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

type PublicRole = "PLAYER" | "GUARDIAN" | "SCOUT";

const roles = [
  {
    id: "PLAYER" as const,
    icon: UserRound,
    title: "Jugador",
    description:
      "Crea tu perfil deportivo, comparte tu trayectoria y muestra cómo juegas.",
  },
  {
    id: "GUARDIAN" as const,
    icon: UsersRound,
    title: "Tutor",
    description:
      "Acompaña y supervisa la participación de un jugador menor de edad.",
  },
  {
    id: "SCOUT" as const,
    icon: Eye,
    title: "Visor",
    description:
      "Busca talento dentro de una institución deportiva verificada.",
  },
];

export function RegisterRoleSelector() {
  const router = useRouter();

  const [selectedRole, setSelectedRole] =
    useState<PublicRole | null>(null);

  function continueRegistration() {
    if (!selectedRole) {
      return;
    }

    const role = selectedRole.toLowerCase();

    router.push(`/register?role=${role}&step=account`);
  }

  return (
    <main className="min-h-screen bg-[#090b08] text-white lg:grid lg:grid-cols-[0.92fr_1.08fr]">
      {/* PANEL IZQUIERDO */}
      <section className="relative hidden min-h-screen overflow-hidden lg:block">
        <Image
          src="/images/hero-llano-collage.png"
          alt=""
          fill
          priority
          sizes="45vw"
          className="object-cover object-center opacity-45"
        />

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,9,6,0.96)_0%,rgba(7,9,6,0.82)_55%,rgba(7,9,6,0.5)_100%)]" />

        <div className="tdl-grain pointer-events-none absolute inset-0 opacity-25" />

        <div className="pointer-events-none absolute top-0 right-[18%] h-full w-px bg-white/4.5" />

        <div className="relative flex min-h-screen flex-col justify-between p-10 xl:p-14">
          <Link
            href="/"
            aria-label="Volver a Talento de Llano"
            className="w-fit"
          >
            <Image
              src="/brand/logo.png"
              alt="Talento de Llano"
              width={190}
              height={65}
              priority
              className="h-auto w-42.5"
            />
          </Link>

          <div className="max-w-145 py-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-(--lime)">
              Crear cuenta
            </span>

            <h1 className="tdl-display mt-6 text-6xl leading-[0.86] tracking-tighter xl:text-[5.8rem]">
              TU TALENTO
              <br />
              TAMBIÉN
              <br />

              <span className="text-white/35">
                CUENTA.
              </span>
            </h1>

            <div className="mt-8 h-1 w-10 bg-(--lime)" />

            <p className="mt-8 max-w-md text-base leading-7 text-white/55">
              Talento de Llano conecta jugadores, tutores y
              visores dentro de un entorno especializado
              para el descubrimiento deportivo.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <UserRound size={15} />
                </div>

                <span className="text-sm text-white/60">
                  Perfil deportivo estructurado
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <ShieldCheck size={15} />
                </div>

                <span className="text-sm text-white/60">
                  Protección y supervisión para menores
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <Building2 size={15} />
                </div>

                <span className="text-sm text-white/60">
                  Visores vinculados a instituciones
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25">
              Talento de Llano · México
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/20">
              TDL / 2026
            </span>
          </div>
        </div>
      </section>

      {/* PANEL DERECHO */}
      <section className="relative min-h-screen bg-[#efeee8] text-(--foreground)">
        <div className="tdl-noise-soft pointer-events-none absolute inset-0" />

        <div className="relative flex min-h-screen flex-col">
          <header className="flex h-24 items-center justify-between border-b border-[#dad8d0] px-6 md:px-10 xl:px-14">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-(--text-secondary) transition-colors hover:text-black"
            >
              <ArrowLeft size={16} />

              Volver al inicio
            </Link>

            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
              <span className="text-black">
                01
              </span>

              <span>/</span>

              <span>04</span>
            </div>
          </header>

          <div className="flex flex-1 items-center justify-center px-6 py-12 md:px-10">
            <div className="w-full max-w-162.5">
              <div className="mb-10 lg:hidden">
                <Image
                  src="/brand/logo.png"
                  alt="Talento de Llano"
                  width={165}
                  height={55}
                  className="h-auto w-36.25 brightness-0"
                />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6b6e64]">
                Paso 01 · Tu cuenta
              </span>

              <h2 className="tdl-display mt-4 text-4xl tracking-tighter md:text-5xl">
                ¿QUIÉN ERES DENTRO
                <br />
                DE TALENTO DE LLANO?
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-(--text-secondary)">
                Selecciona el tipo de cuenta que mejor
                representa cómo utilizarás la plataforma.
              </p>

              <div className="mt-9 grid gap-3">
                {roles.map(
                  ({
                    id,
                    icon: Icon,
                    title,
                    description,
                  }) => {
                    const active =
                      selectedRole === id;

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          setSelectedRole(id)
                        }
                        className={`
                          group w-full rounded-[22px]
                          border p-5 text-left
                          transition-all duration-200
                          ${
                            active
                              ? "border-[#91b936] bg-[#f7f9ee] shadow-[0_0_0_1px_rgba(145,185,54,0.12)]"
                              : "border-[#d5d3cb] bg-[#f7f6f1] hover:border-[#b8b6ae] hover:bg-white"
                          }
                        `}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`
                              flex h-12 w-12 shrink-0
                              items-center justify-center
                              rounded-full transition-colors
                              ${
                                active
                                  ? "bg-(--dark) text-(--lime)"
                                  : "bg-[#e9e8e2] text-[#60635b] group-hover:bg-[#deddd6]"
                              }
                            `}
                          >
                            <Icon size={19} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-5">
                              <h3 className="text-base font-bold">
                                {title}
                              </h3>

                              <div
                                className={`
                                  flex h-5 w-5 items-center
                                  justify-center rounded-full
                                  border
                                  ${
                                    active
                                      ? "border-[#91b936] bg-(--lime)"
                                      : "border-[#b9b8b1]"
                                  }
                                `}
                              >
                                {active && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-black" />
                                )}
                              </div>
                            </div>

                            <p className="mt-2 max-w-lg text-sm leading-6 text-(--text-secondary)">
                              {description}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  },
                )}
              </div>

              <div className="mt-5 rounded-[20px] border border-[#d3d1c9] bg-[#e7e6df] p-5">
                <div className="flex items-start gap-3">
                  <Building2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#64675f]"
                  />

                  <div>
                    <p className="text-sm font-bold">
                      ¿Representas a un club o institución?
                    </p>

                    <p className="mt-2 text-sm leading-6 text-(--text-secondary)">
                      Las cuentas institucionales no tienen
                      registro público. Son habilitadas por
                      Talento de Llano después de un proceso
                      de verificación.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={!selectedRole}
                onClick={continueRegistration}
                className={`
                  mt-8 flex h-14 w-full items-center
                  justify-center gap-3 rounded-full
                  text-sm font-bold transition-all duration-200
                  ${
                    selectedRole
                      ? "cursor-pointer bg-(--lime) text-black hover:-translate-y-0.5 hover:bg-(--lime-hover)"
                      : "cursor-not-allowed bg-[#d9d8d1] text-[#92948d]"
                  }
                `}
              >
                Continuar

                <ArrowRight size={17} />
              </button>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-sm text-(--text-secondary)">
                <span>
                  ¿Ya tienes una cuenta?
                </span>

                <Link
                  href="/login"
                  className="font-bold text-black underline decoration-[#a4a69f] underline-offset-4 transition-colors hover:text-[#5f7929]"
                >
                  Iniciar sesión
                </Link>
              </div>

              <p className="mx-auto mt-9 max-w-lg text-center text-xs leading-6 text-[#85877f]">
                Al continuar podrás revisar los términos
                aplicables y el aviso de privacidad antes
                de completar tu registro.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}