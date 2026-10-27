"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileCheck2,
  FileText,
  LockKeyhole,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

type RegisterRole =
  | "player"
  | "guardian"
  | "scout";

type Props = {
  role: RegisterRole;
  name: string;
  isMinor: boolean;
};

export function RegisterLegalStep({
  role,
  name,
  isMinor,
}: Props) {

    const roleLabel = {
  player: "Jugador",
  guardian: "Tutor",
  scout: "Visor",
    }[role];

  const [
    termsAccepted,
    setTermsAccepted,
  ] = useState(false);

  const [
    privacyAcknowledged,
    setPrivacyAcknowledged,
  ] = useState(false);

  const [
    informationConfirmed,
    setInformationConfirmed,
  ] = useState(false);

  const [
    minorRestrictionsAcknowledged,
    setMinorRestrictionsAcknowledged,
  ] = useState(false);

  const [
    communicationsAccepted,
    setCommunicationsAccepted,
  ] = useState(false);

  const [
    finished,
    setFinished,
  ] = useState(false);

  const requiredAccepted =
    termsAccepted &&
    privacyAcknowledged &&
    informationConfirmed &&
    (!isMinor ||
      minorRestrictionsAcknowledged);

  function handleFinish() {
    if (!requiredAccepted) {
      return;
    }

    setFinished(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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
            aria-label="Talento de Llano"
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
              Privacidad y confianza
            </span>

            <h1 className="tdl-display mt-6 text-6xl leading-[0.86] tracking-tighter xl:text-[5.5rem]">
              TU PERFIL.
              <br />
              TUS DATOS.
              <br />

              <span className="text-white/35">
                TUS DERECHOS.
              </span>
            </h1>

            <div className="mt-8 h-1 w-10 bg-(--lime)" />

            <p className="mt-8 max-w-md text-base leading-7 text-white/55">
              Queremos que sepas qué
              información utiliza
              Talento de Llano, por qué
              la necesitamos y qué
              controles tendrás sobre
              ella.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <FileText
                    size={15}
                  />
                </div>

                <span className="text-sm text-white/60">
                  Información clara
                  antes de aceptar
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <LockKeyhole
                    size={15}
                  />
                </div>

                <span className="text-sm text-white/60">
                  Protección de datos
                  personales
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-(--lime)">
                  <ShieldCheck
                    size={15}
                  />
                </div>

                <span className="text-sm text-white/60">
                  Protección adicional
                  para menores
                </span>
              </div>
            </div>

            {isMinor && (
              <div className="mt-10 max-w-md rounded-[22px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-(--lime)"
                  />

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-(--lime)">
                      Jugador menor
                    </span>

                    <p className="mt-2 text-sm leading-6 text-white/50">
                      Tu cuenta podrá
                      quedar creada de
                      forma limitada,
                      pero necesitarás
                      vincular a un tutor
                      antes de activar
                      funciones de
                      scouting y
                      contacto.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25">
              Talento de Llano ·
              México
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
            <button
              type="button"
              onClick={() =>
                window.history.back()
              }
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-(--text-secondary) transition-colors hover:text-black"
            >
              <ArrowLeft
                size={16}
              />

              Volver al perfil
            </button>

            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-(--text-secondary)">
              <span className="text-black">
                04
              </span>

              <span>/</span>

              <span>04</span>
            </div>
          </header>

          <div className="flex flex-1 justify-center px-6 py-12 md:px-10 xl:py-16">
            <div className="w-full max-w-180">
              {finished ? (
                <RegistrationReady
                  name={name}
                  isMinor={isMinor}
                />
              ) : (
                <>
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6b6e64]">
                    Paso 04 · Privacidad
                    y términos
                  </span>

                  <div className="mt-3 inline-flex rounded-full border border-[#d1cfc7] bg-[#e7e6df] px-4 py-2 text-xs font-bold">
                    {roleLabel}
                    </div>

                  <h2 className="tdl-display mt-4 text-4xl leading-[0.95] tracking-tighter md:text-5xl">
                    ANTES DE TERMINAR.
                  </h2>

                  <p className="mt-5 max-w-xl text-base leading-7 text-(--text-secondary)">
                    Revisa estas
                    condiciones antes de
                    finalizar tu
                    registro.
                  </p>

                  {/* RESUMEN */}
                  <div className="mt-9 rounded-[26px] border border-[#d2d0c8] bg-[#f7f6f1] p-6 md:p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--dark) text-(--lime)">
                        <LockKeyhole
                          size={18}
                        />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#73766d]">
                          Resumen de
                          privacidad
                        </span>

                        <h3 className="mt-2 text-lg font-bold">
                          ¿Para qué
                          utilizaremos tus
                          datos?
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                          Para crear y
                          administrar tu
                          cuenta,
                          configurar tu
                          perfil deportivo,
                          aplicar los
                          permisos
                          correspondientes
                          a tu edad y rol,
                          proteger la
                          seguridad de la
                          plataforma y
                          permitir las
                          funciones que
                          posteriormente
                          autorices.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      <InfoBox
                        title="Utilizamos"
                        text="Datos de cuenta, edad, ubicación general e información deportiva."
                      />

                      <InfoBox
                        title="No solicitamos"
                        text="Domicilio exacto, información médica o datos bancarios para este registro."
                      />
                    </div>

                    <div className="mt-5 rounded-[18px] border border-[#dedcd4] bg-[#efeee8] p-4">
                      <p className="text-xs leading-6 text-[#73766d]">
                        La versión final
                        de producción
                        deberá incluir la
                        identidad y
                        domicilio del
                        responsable del
                        tratamiento, las
                        finalidades
                        completas,
                        mecanismos para
                        limitar el uso de
                        datos y
                        procedimientos
                        para ejercer
                        derechos de
                        privacidad.
                      </p>
                    </div>
                  </div>

                  {/* DOCUMENTOS */}
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <LegalDocumentCard
                      icon={
                        FileCheck2
                      }
                      title="Términos de Uso"
                      description="Reglas para utilizar Talento de Llano."
                    />

                    <LegalDocumentCard
                      icon={
                        LockKeyhole
                      }
                      title="Aviso de Privacidad"
                      description="Cómo trataremos tus datos personales."
                    />
                  </div>

                  {/* REQUERIDO */}
                  <div className="mt-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#73766d]">
                      Requerido
                    </span>

                    <div className="mt-3 overflow-hidden rounded-3xl border border-[#d2d0c8] bg-[#f7f6f1]">
                      <ConsentRow
                        checked={
                          termsAccepted
                        }
                        onChange={
                          setTermsAccepted
                        }
                        title="Acepto los Términos de Uso"
                        description="Confirmo que he revisado las reglas aplicables a mi cuenta."
                      />

                      <div className="border-t border-[#dedcd4]" />

                      <ConsentRow
                        checked={
                          privacyAcknowledged
                        }
                        onChange={
                          setPrivacyAcknowledged
                        }
                        title="He leído el Aviso de Privacidad"
                        description="Conozco las finalidades y el tratamiento previsto para mis datos."
                      />

                      <div className="border-t border-[#dedcd4]" />

                      <ConsentRow
                        checked={
                          informationConfirmed
                        }
                        onChange={
                          setInformationConfirmed
                        }
                        title="La información que proporcioné es correcta"
                        description="Me comprometo a mantener actualizados los datos de mi cuenta."
                      />

                      {isMinor && (
                        <>
                          <div className="border-t border-[#dedcd4]" />

                          <ConsentRow
                            checked={
                              minorRestrictionsAcknowledged
                            }
                            onChange={
                              setMinorRestrictionsAcknowledged
                            }
                            title="Entiendo que necesitaré vincular a un tutor"
                            description="Mi cuenta permanecerá limitada hasta completar el proceso correspondiente."
                          />
                        </>
                      )}
                    </div>
                  </div>

                  {/* OPCIONAL */}
                  <div className="mt-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#73766d]">
                      Opcional
                    </span>

                    <div className="mt-3 rounded-3xl border border-[#d2d0c8] bg-[#f7f6f1]">
                      <ConsentRow
                        checked={
                          communicationsAccepted
                        }
                        onChange={
                          setCommunicationsAccepted
                        }
                        title="Quiero recibir novedades de Talento de Llano"
                        description="Actualizaciones de producto y comunicaciones que no sean indispensables para mi cuenta."
                      />
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#85877f]">
                      Esta opción no es
                      necesaria para
                      crear tu cuenta y
                      podrá modificarse
                      después.
                    </p>
                  </div>

                  {/* MENOR */}
                  {isMinor && (
                    <div className="mt-7 rounded-[22px] border border-[#cbd89f] bg-[#eef4dc] p-5">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          size={20}
                          className="mt-0.5 shrink-0 text-[#617d27]"
                        />

                        <div>
                          <p className="text-sm font-bold">
                            Este paso no
                            sustituye la
                            autorización
                            de tu tutor.
                          </p>

                          <p className="mt-2 text-sm leading-6 text-[#65695e]">
                            Cuando
                            vincules a tu
                            tutor, tendrá
                            que revisar y
                            otorgar las
                            autorizaciones
                            que
                            correspondan
                            para
                            visibilidad,
                            contacto y
                            publicación de
                            contenido.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* FOTO / VIDEO */}
                  <div className="mt-6 rounded-[22px] border border-dashed border-[#c8c6be] p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#73766d]">
                      Fotografías y
                      videos
                    </span>

                    <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
                      No te estamos
                      pidiendo
                      autorización para
                      publicar
                      fotografías o
                      videos en este
                      momento. Esa
                      autorización se
                      solicitará cuando
                      utilices una
                      función que
                      realmente requiera
                      ese contenido.
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={
                      !requiredAccepted
                    }
                    onClick={
                      handleFinish
                    }
                    className={`
                      mt-9 flex h-14 w-full
                      items-center justify-center
                      gap-3 rounded-full
                      text-sm font-bold
                      transition-all duration-200
                      ${
                        requiredAccepted
                          ? "cursor-pointer bg-(--lime) text-black hover:-translate-y-0.5 hover:bg-(--lime-hover)"
                          : "cursor-not-allowed bg-[#d9d8d1] text-[#92948d]"
                      }
                    `}
                  >
                    Finalizar registro

                    <ArrowRight
                      size={17}
                    />
                  </button>

                  <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-6 text-[#85877f]">
                    En esta etapa del
                    desarrollo el
                    registro todavía no
                    se almacena en la
                    base de datos.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

type ConsentRowProps = {
  checked: boolean;
  onChange: (
    value: boolean,
  ) => void;
  title: string;
  description: string;
};

function ConsentRow({
  checked,
  onChange,
  title,
  description,
}: ConsentRowProps) {
  return (
    <label className="flex cursor-pointer items-start gap-4 p-5 md:p-6">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) =>
          onChange(
            event.target.checked,
          )
        }
        className="sr-only"
      />

      <div
        className={`
          mt-0.5 flex h-6 w-6 shrink-0
          items-center justify-center
          rounded-[7px] border
          transition-all
          ${
            checked
              ? "border-[#91b936] bg-(--lime) text-black"
              : "border-[#b9b8b1] bg-[#efeee8]"
          }
        `}
      >
        {checked && (
          <Check
            size={14}
            strokeWidth={3}
          />
        )}
      </div>

      <div>
        <p className="text-sm font-bold">
          {title}
        </p>

        <p className="mt-1 text-sm leading-6 text-(--text-secondary)">
          {description}
        </p>
      </div>
    </label>
  );
}

type LegalDocumentCardProps = {
  icon: typeof FileText;
  title: string;
  description: string;
};

function LegalDocumentCard({
  icon: Icon,
  title,
  description,
}: LegalDocumentCardProps) {
  return (
    <div className="rounded-[22px] border border-[#d2d0c8] bg-[#f7f6f1] p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7e6df] text-[#575a53]">
          <Icon size={17} />
        </div>

        <div>
          <p className="text-sm font-bold">
            {title}
          </p>

          <p className="mt-1 text-xs leading-5 text-(--text-secondary)">
            {description}
          </p>

          <span className="mt-3 inline-block text-xs font-bold text-[#6f852e]">
            Documento en
            preparación
          </span>
        </div>
      </div>
    </div>
  );
}

type InfoBoxProps = {
  title: string;
  text: string;
};

function InfoBox({
  title,
  text,
}: InfoBoxProps) {
  return (
    <div className="rounded-[18px] border border-[#dedcd4] bg-[#efeee8] p-4">
      <p className="text-xs font-bold">
        {title}
      </p>

      <p className="mt-2 text-xs leading-5 text-(--text-secondary)">
        {text}
      </p>
    </div>
  );
}

type RegistrationReadyProps = {
  name: string;
  isMinor: boolean;
};

function RegistrationReady({
  name,
  isMinor,
}: RegistrationReadyProps) {
  return (
    <div className="flex min-h-162.5 items-center">
      <div className="w-full">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-(--dark) text-(--lime)">
          <UserRoundCheck
            size={26}
          />
        </div>

        <span className="mt-8 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#6b6e64]">
          Registro preparado
        </span>

        <h2 className="tdl-display mt-4 text-5xl leading-[0.92] tracking-tighter md:text-6xl">
          TODO LISTO
          {name &&
            `, ${name.toUpperCase()}.`}
        </h2>

        {isMinor ? (
          <>
            <p className="mt-6 max-w-xl text-base leading-7 text-(--text-secondary)">
              Tu registro está
              preparado. Cuando
              conectemos el sistema de
              cuentas, tu perfil
              quedará inicialmente
              protegido hasta completar
              la vinculación con un
              tutor.
            </p>

            <div className="mt-8 rounded-[26px] border border-[#cbd89f] bg-[#eef4dc] p-6">
              <div className="flex items-start gap-4">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-[#617d27]"
                />

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#617d27]">
                    Estado inicial
                  </span>

                  <h3 className="mt-2 text-lg font-bold">
                    Tutor requerido
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#65695e]">
                    Podrás acceder a tu
                    cuenta, pero el
                    perfil no aparecerá
                    ante visores y las
                    funciones de
                    contacto
                    permanecerán
                    restringidas hasta
                    completar la
                    vinculación.
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="mt-6 max-w-xl text-base leading-7 text-(--text-secondary)">
            Ya completaste la
            información inicial para
            tu cuenta de jugador.
          </p>
        )}

        <div className="mt-8 rounded-3xl border border-[#d2d0c8] bg-[#f7f6f1] p-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#73766d]">
            Desarrollo
          </span>

          <p className="mt-3 text-sm leading-6 text-(--text-secondary)">
            Todavía no se creó ningún
            usuario real. El siguiente
            paso del desarrollo será
            preparar correctamente el
            registro de datos y después
            conectar esta experiencia
            con autenticación y
            PostgreSQL.
          </p>
        </div>

        <Link
          href="/"
          className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-(--dark) text-sm font-bold text-white transition-all hover:bg-[#1a1d18]"
        >
          Volver al inicio

          <ArrowRight
            size={17}
          />
        </Link>
      </div>
    </div>
  );
}