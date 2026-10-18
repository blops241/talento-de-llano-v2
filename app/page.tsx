import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { Hero } from "@/components/marketing/Hero";

export default function Home() {
  return (
    <main>
      <PublicNavbar />
      <Hero />

      <section className="bg-(--background) py-28">
        <div className="tdl-container">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-(--text-secondary)]">
            Talento de Llano
          </span>

          <h2 className="tdl-display mt-5 max-w-4xl text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">
            NO NECESITAS HACERTE VIRAL.
            <br />
            <span className="text-[#7b7e74]">
              NECESITAS QUE TE VEA LA PERSONA CORRECTA.
            </span>
          </h2>
        </div>
      </section>
    </main>
  );
}