import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[900px] overflow-hidden bg-[#0b0d0a] text-white">
      {/* Textura general */}
      <div className="tdl-grain pointer-events-none absolute inset-0 z-30" />

      {/* Glow muy sutil */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[18%] right-[8%] h-[600px] w-[600px] rounded-full bg-(--lime) opacity-[0.025] blur-3xl" />

        <div className="absolute -bottom-28 -left-12 h-72 w-8 -rotate-[8deg] bg-(--lime) opacity-70" />
      </div>

      {/* =====================================================
          COLLAGE DERECHO
          Se coloca fuera del grid para conservar su proporción
      ====================================================== */}
      <div className="pointer-events-none absolute top-[50%] right-[-1%] z-0 hidden w-[58vw] max-w-[1050px] -translate-y-[47%] lg:block">
        <div
          className="
            relative
            [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_8%,black_20%,black_100%)]
            [-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.45)_8%,black_20%,black_100%)]
          "
        >
          <Image
            src="/images/hero-llano-collage.png"
            alt="Collage inspirado en una cancha de fútbol de barrio"
            width={1536}
            height={1024}
            priority
            sizes="58vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* Oscurecimiento inferior para integrar collage */}
      <div className="pointer-events-none absolute right-0 bottom-0 z-10 hidden h-44 w-[62%] bg-[linear-gradient(180deg,transparent,#0b0d0a)] opacity-60 lg:block" />

      {/* =====================================================
          CONTENIDO
      ====================================================== */}
      <div className="tdl-container relative z-20 flex min-h-[900px] items-center pt-24">
        <div className="w-full py-20 lg:w-[52%]">
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-(--lime)" />

            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#b8bab3]">
              El fútbol real también cuenta
            </span>
          </div>

          {/* Titular */}
          <h1 className="tdl-display max-w-[720px] text-[clamp(3.5rem,5.25vw,6rem)] leading-[0.8] tracking-[-0.06em]">
            EL TALENTO
            <br />
            NO SIEMPRE
            <br />
            NACE
            <br />
            BAJO LOS
            <br />

            <span className="text-(--lime)">
              REFLECTORES.
            </span>
          </h1>

          {/* Descripción */}
          <p className="mt-9 max-w-[555px] text-base leading-8 text-[#a9aba5] md:text-lg">
            Una plataforma para que jugadores con talento puedan mostrar
            quiénes son y ser encontrados por visores vinculados a
            instituciones deportivas.
          </p>

          {/* Botones */}
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="inline-flex h-14 items-center gap-6 rounded-full bg-(--lime) px-8 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5"
            >
              Crear mi perfil

              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/#como-funciona"
              className="inline-flex h-14 items-center rounded-full border border-white/35 px-8 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              Conocer cómo funciona
            </Link>
          </div>

          {/* Detalle editorial */}
          <div className="mt-14 flex items-center gap-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
              TDL
            </span>

            <span className="h-px w-16 bg-white/20" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              México · 2026
            </span>
          </div>
        </div>
      </div>

      {/* Línea inferior */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 h-px bg-white/[0.05]" />
    </section>
  );
}