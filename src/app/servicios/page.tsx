import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Student,
  ShieldCheck,
  FirstAid,
  Microscope,
} from "@phosphor-icons/react/dist/ssr";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { Footer } from "@/components/sections/footer";
import { Navigation } from "@/components/sections/navigation";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceInquiryCta } from "@/components/sections/service-inquiry-cta";
import { PipeCornerAccent } from "@/components/ui/pipe-corner-accent";

export const metadata: Metadata = {
  title: "Servicios Técnicos y Analíticos | Del Carpio Análisis y Asesorías",
  description:
    "Servicios especializados de laboratorio: Instalación, Puesta en marcha, Capacitación, Mantención preventiva, Correctivo y Diagnóstico para HPLC, GC e instrumentación analítica en Chile.",
  alternates: {
    canonical: "/servicios",
  },
};

const servicesData = [
  {
    id: "diagnostico",
    slug: "validacion-trazabilidad",
    title: "Diagnóstico",
    subtitle: "Evaluación integral de parque analítico",
    description:
      "Auditoría técnica detallada para evaluar el desempeño, trazabilidad y estado de conservación de sus equipos de laboratorio, así como la optimización de métodos analíticos existentes. Consulte con nuestro equipo técnico sobre cumplimiento normativo.",
    image: "/fotos/diagnostico-laboratorio-tecnica.jpg",
    icon: Microscope,
    badgeColor: "#4A5560",
    features: [
      "Auditoría técnica de parque de instrumentos",
      "Evaluación de deriva, ruido y pérdida de sensibilidad",
      "Revisión de métodos e idoneidad de sistema",
      "Dictamen de viabilidad técnica y recomendación de upgrade",
    ],
  },
  {
    id: "mantencion",
    slug: "mantencion-soporte",
    title: "Mantención",
    subtitle: "Programas preventivos de conservación",
    description:
      "Mantenimiento preventivo periódico diseñado para prolongar la vida útil de sus instrumentos, prevenir paradas no programadas y asegurar la reproducibilidad de sus mediciones analíticas.",
    image: "/fotos/mantencion-laboratorio-tecnica.jpg",
    icon: ShieldCheck,
    badgeColor: "#D6532B",
    features: [
      "Reemplazo preventivo de sellos, pistones y lámparas",
      "Limpieza técnica y desinfección de sistemas fluídicos",
      "Revisión y calibración de detectores e inyectores",
      "Informe técnico detallado de estado operacional",
    ],
  },
  {
    id: "correctivo",
    slug: "mantencion-soporte",
    title: "Correctivo",
    subtitle: "Reparación de urgencia y repuestos originales",
    description:
      "Servicio reactivo de alta respuesta ante fallas críticas o averías. Diagnóstico especializado en terreno o laboratorio central, sustitución de componentes dañados con repuestos genuinos y puesta a punto.",
    image: "/fotos/correctivo-laboratorio-tecnico.jpg",
    icon: FirstAid,
    badgeColor: "#53843A",
    features: [
      "Atención prioritaria previa evaluación técnica",
      "Diagnóstico electrónico, mecánico y óptico",
      "Repuestos originales garantizados",
      "Pruebas de verificación de desempeño posreparación",
    ],
  },
  {
    id: "capacitacion",
    slug: "validacion-trazabilidad",
    title: "Capacitación",
    subtitle: "Formación técnica a analistas y profesionales",
    description:
      "Programas de formación teórica y práctica en sitio para analistas y jefes de laboratorio. Transferencia de conocimiento en manejo de software, mantenimiento de rutina y optimización de métodos.",
    image: "/fotos/capacitacion-laboratorio-tecnica.jpg",
    icon: Student,
    badgeColor: "#4A5560",
    features: [
      "Entrenamiento práctico en hardware y software",
      "Buenas prácticas cromatográficas y analíticas",
      "Resolución de problemas frecuentes (Troubleshooting)",
      "Certificado técnico por participante",
    ],
  },
];

export default function ServiciosPage() {
  return (
    <div data-sin-resplandor className="min-h-dvh bg-white/70">
      {/* 1. MAIN NAVIGATION */}
      <Navigation />

      <main id="main-content">
        <PageBanner
          src="/banners/banner-servicios-20261125.jpg"
          alt="Servicios"
        />

        <h1 className="sr-only">Nuestros servicios.</h1>

        {/* 4. SERVICIOS */}
        <section className="relative overflow-hidden py-12 md:py-16 bg-white">
          <PipeCornerAccent corner="top-right" size="sm" />

          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div>
              {servicesData.map((service, index) => {
                return (
                  <Reveal key={service.id} delay={index * 0.06}>
                    <article
                      id={service.id}
                      className="group grid scroll-mt-32 gap-6 border-t border-[#E5E5E5] py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:scroll-mt-40"
                    >
                      <div className="relative h-60 w-full overflow-hidden bg-[#F4F4F4] md:h-full md:min-h-[300px]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-col items-start">
                        <h2 className="font-display text-2xl font-extrabold text-[#101820] transition-colors group-hover:text-[#D6532B]">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#737373]">
                          {service.description}
                        </p>

                        <ul className="mb-6 mt-5 grid gap-x-8 gap-y-2 md:grid-cols-2">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="text-[13px] font-medium text-[#4A5560]"
                            >
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <Button
                          asChild
                          variant="secondary"
                          className="mt-auto border border-[#D6532B] text-[#D6532B] transition-colors hover:bg-[#D6532B] hover:text-white"
                        >
                          <Link
                            href={`/contacto/${service.id}`}
                            className="text-xs font-bold uppercase tracking-wider"
                          >
                            Solicitar servicio
                          </Link>
                        </Button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. CTA BANNER SECTION */}
        <ServiceInquiryCta />
      </main>

      {/* 6. FOOTER */}
      <Footer />
    </div>
  );
}

