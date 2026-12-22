import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";
import { industries } from "@/content/site";

const industryPhotos: Record<string, string> = {
  alimentos: "/fotos/industrias/alimentos-sector.jpg",
  mineria: "/fotos/industrias/mineria-sector.jpg",
  farmaceutica: "/fotos/industrias/farmaceutica-sector.jpg",
  aguas: "/fotos/laboratorio-frascos-procesos.jpg",
  ambiental: "/fotos/industrias/ambiente-sector.jpg",
  "academia-id": "/fotos/industrias/academia-id-sector.jpg",
};

export const metadata: Metadata = {
  title: "Soluciones por Industria | Del Carpio Análisis y Asesorías",
  description:
    "Instrumentación analítica y servicios técnicos organizados por industria: alimentos, minería, farmacéutica, aguas, ambiental y academia/I+D.",
  alternates: {
    canonical: "/soluciones",
  },
};

export default function SolucionesPage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navigation />
      <main id="main-content" className="pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-24">
        <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-8 md:mb-10">
            <Reveal>
              <h1 className="font-display text-3xl font-black text-[#101820] sm:text-4xl md:text-5xl tracking-tight uppercase">
                Soluciones por Industria
              </h1>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 0.05}>
                <Link
                  href={`/productos?filtro=${encodeURIComponent(industry.catalogCategory)}`}
                  className="group relative flex h-60 sm:h-64 md:h-72 flex-col justify-end overflow-hidden rounded-[22px] border border-[#D4DFDC]/60 bg-[#101820] p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Background Photo with smooth gradient overlay */}
                  <div className="absolute inset-0 z-0 select-none">
                    <Image
                      src={industryPhotos[industry.slug]}
                      alt={industry.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 640px"
                      quality={90}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-[#101820]/35 to-[#101820]/5 transition-opacity duration-300 group-hover:from-[#101820]/80" />
                  </div>

                  {/* Bottom Area: Title Only */}
                  <div className="relative z-10">
                    <h2 className="font-display text-2xl sm:text-[28px] font-extrabold tracking-tight text-white transition-colors duration-200">
                      {industry.name}
                    </h2>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
