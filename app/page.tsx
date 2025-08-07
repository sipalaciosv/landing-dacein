import Link from "next/link";
import Button from "@/components/shared/Button";
import Section from "@/components/shared/Section";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-200/60 to-transparent dark:from-ink-800/40" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
              Servicios integrales con foco en calidad y confianza
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base">
              En DACEIN LTDA entregamos soluciones profesionales y a medida para tu organización.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
              <Link href="/contacto" prefetch={false} className="no-underline">
                <Button>Solicitar cotización</Button>
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center rounded-xl px-5 py-2.5 text-sm border border-[var(--border)] text-[var(--text)] no-underline hover:bg-ink-100 dark:hover:bg-ink-800"
              >
                Ver servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <Section id="servicios">
        <h2 className="mb-6 sm:mb-8 text-2xl sm:text-3xl md:text-4xl font-semibold">Servicios</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {[1,2,3].map((i) => (
            <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-soft">
              <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)]">Servicio {i}</h3>
              <p className="mt-2 text-sm sm:text-base text-[var(--muted)]">
                Descripción breve del servicio {i}. Beneficios y resultados.
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* NOSOTROS */}
      <Section id="nosotros" className="bg-ink-50 dark:bg-ink-800/30">
        <h2 className="mb-6 sm:mb-8 text-2xl sm:text-3xl md:text-4xl font-semibold">Quiénes somos</h2>
        <p className="max-w-2xl">
          Texto corto de presentación, valores y experiencia. Orientados a resultados, cumplimiento y transparencia.
        </p>
      </Section>
    </>
  );
}
