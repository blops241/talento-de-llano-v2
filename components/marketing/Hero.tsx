import { MapPin, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-205 overflow-hidden bg-(--dark) text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(185,255,56,.11),transparent_32%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#10110f_0%,#10110f_48%,rgba(16,17,15,.78)_70%,#10110f_100%)]" />
      </div>

      <div className="tdl-container relative flex min-h-205 items-center pt-24">
        <div className="max-w-190 py-24">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-(--lime)" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-(--lime)">
              El fútbol real también cuenta
            </span>
          </div>

          <h1 className="tdl-display text-[clamp(4rem,8vw,8rem)] leading-[0.84] tracking-[-0.06em]">
            TALENTO
            <br />
            DE{" "}
            <span className="text-(--lime)">
              LLANO
            </span>
          </h1>

          <p className="mt-9 max-w-xl text-lg leading-8 text-white/65">
            Una plataforma creada para que jugadores con talento
            puedan mostrar quiénes son y ser encontrados por visores
            vinculados a instituciones deportivas.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/register" showArrow>
              Crear mi perfil
            </Button>

            <Button
              href="/#como-funciona"
              variant="ghost"
            >
              Conocer cómo funciona
            </Button>
          </div>

          <div className="mt-16 grid max-w-2xl gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div className="flex gap-3">
              <Users
                className="mt-1 text-(--lime)"
                size={21}
              />

              <div>
                <strong className="block text-sm">
                  Talento real
                </strong>

                <span className="text-xs text-white/45">
                  Perfiles deportivos
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <ShieldCheck
                className="mt-1 text-(--lime)"
                size={21}
              />

              <div>
                <strong className="block text-sm">
                  Instituciones
                </strong>

                <span className="text-xs text-white/45">
                  Verificación y confianza
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <MapPin
                className="mt-1 text-(--lime)"
                size={21}
              />

              <div>
                <strong className="block text-sm">
                  Desde cualquier cancha
                </strong>

                <span className="text-xs text-white/45">
                  México
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-7.5 -right-7.5 hidden text-[220px] font-black leading-none text-white/2.5 xl:block">
        TDL
      </div>
    </section>
  );
}