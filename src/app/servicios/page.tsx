import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
    span: "md:col-span-7",
    slug: "validacion-trazabilidad",
    title: "Diagnóstico",
    subtitle: "Evaluación integral de parque analítico",
    description:
      "Auditoría técnica detallada para evaluar el desempeño, trazabilidad y estado de conservación de sus equipos de laboratorio, así como la optimización de métodos analíticos existentes. Consulte con nuestro equipo técnico sobre cumplimiento normativo.",
    image: "/fotos/diagnostico-laboratorio-tecnica.jpg",
    features: [
      "Auditoría técnica de parque de instrumentos",
      "Evaluación de deriva, ruido y pérdida de sensibilidad",
      "Revisión de métodos e idoneidad de sistema",
      "Dictamen de viabilidad técnica y recomendación de upgrade",
    ],
  },
  {
    id: "mantencion",
    span: "md:col-span-5",
    slug: "mantencion-soporte",
    title: "Mantención",
    subtitle: "Programas preventivos de conservación",
    description:
      "Mantenimiento preventivo periódico diseñado para prolongar la vida útil de sus instrumentos, prevenir paradas no programadas y asegurar la reproducibilidad de sus mediciones analíticas.",
    image: "/fotos/mantencion-laboratorio-tecnica.jpg",
    features: [
      "Reemplazo preventivo de sellos, pistones y lámparas",
      "Limpieza técnica y desinfección de sistemas fluídicos",
      "Revisión y calibración de detectores e inyectores",
      "Informe técnico detallado de estado operacional",
    ],
  },
  {
    id: "correctivo",
    span: "md:col-span-5",
    slug: "mantencion-soporte",
    title: "Correctivo",
    subtitle: "Reparación de urgencia y repuestos originales",
    description:
      "Servicio reactivo de alta respuesta ante fallas críticas o averías. Diagnóstico especializado en terreno o laboratorio central, sustitución de componentes dañados con repuestos genuinos y puesta a punto.",
    image: "/fotos/correctivo-laboratorio-tecnico.jpg",
    features: [
      "Atención prioritaria previa evaluación técnica",
      "Diagnóstico electrónico, mecánico y óptico",
      "Repuestos originales garantizados",
      "Pruebas de verificación de desempeño posreparación",
    ],
  },
  {
    id: "capacitacion",
    span: "md:col-span-7",
    slug: "validacion-trazabilidad",
    title: "Capacitación",
    subtitle: "Formación técnica a analistas y profesionales",
    description:
      "Programas de formación teórica y práctica en sitio para analistas y jefes de laboratorio. Transferencia de conocimiento en manejo de software, mantenimiento de rutina y optimización de métodos.",
    image: "/fotos/capacitacion-laboratorio-tecnica.jpg",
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
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {servicesData.map((service) => (
                <article
                  key={service.id}
                  id={service.id}
                  className={`flex scroll-mt-32 flex-col lg:scroll-mt-40 ${service.span}`}
                >
                  <div className="relative h-[200px] w-full bg-[#F4F4F4] md:h-[220px] lg:h-[260px]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-start bg-[#4A5560] p-6 text-white md:p-8">
                    <h2 className="font-display text-2xl font-bold">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mb-6 mt-5 list-disc space-y-2 pl-5 text-[13px] font-medium">
                      {service.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>

                    <Link
                      href={`/contacto/${service.id}`}
                      className="mt-auto text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Solicitar servicio
                    </Link>
                  </div>
                </article>
              ))}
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

