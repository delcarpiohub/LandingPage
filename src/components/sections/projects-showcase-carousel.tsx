"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const projects = [
  {
    category: "Mobiliario técnico",
    title: "Laboratorio de Salud Pública Ambiental y Laboral",
    meta: "Provisión e instalación de mobiliario técnico para la SEREMI de Salud, Región de Tarapacá.",
    image: "/proyectos/gallery-seremi.jpg",
  },
  {
    category: "Montaje en faena",
    title: "Mobiliario y líneas de gases en faenas CMP",
    meta: "Instalación de mobiliario y líneas de gases con alarma en Planta Magnetita, Cerro Negro Norte y Los Colorados.",
    image: "/proyectos/hero-equipo-tecnico-faena.jpg",
  },
  {
    category: "Extracción y mantención",
    title: "Sistemas de extracción y puertas técnicas",
    meta: "Extracción EAA, puertas y ventanas técnicas, y mantención de líneas de gases en faena El Romeral.",
    image: "/proyectos/about-tecnico-sala-balanzas.jpg",
  },
];

export function ProjectsShowcaseCarousel() {
  return (
    <section 
      id="proyectos" 
      className="bg-[#F8FAFC] border-b border-black/5 py-16 md:py-24 relative overflow-hidden font-sans"
    >
      <div className="mx-auto max-w-[1240px] px-5 text-center">
        
        {/* Header content */}
        <div className="mx-auto max-w-4xl text-center mb-12 sm:mb-16">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-black leading-tight tracking-tight text-[#101820]">
              Proyectos que convierten criterio técnico en resultados
            </h2>
          </Reveal>
          
          <Reveal delay={0.06}>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#707E83] max-w-3xl mx-auto font-sans">
              Cada implementación refleja una forma de trabajar: entender el proceso, seleccionar la solución adecuada y acompañar su operación con soporte especializado.
            </p>
          </Reveal>
        </div>

        {/* Desde 768 px: una foto principal y dos secundarias. */}
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-y-10 text-left md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-12 md:gap-y-7">
          {projects.map((project, index) => {
            const isMain = index === 0;
            return (
              <Reveal
                key={project.title}
                delay={index * 0.08}
                className={cn(
                  isMain && "md:row-span-2",
                  index === 2 && "md:border-t md:border-[#4A5560]/15 md:pt-7",
                )}
              >
                <article
                  className={cn(
                    "group flex flex-col gap-5",
                    !isMain && "md:flex-row md:items-start",
                  )}
                >
                  <div
                    className={cn(
                      "relative h-[210px] w-full overflow-hidden bg-slate-100 sm:h-[230px]",
                      isMain
                        ? "md:h-[430px]"
                        : "md:h-[150px] md:w-[42%] md:shrink-0",
                    )}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes={
                        isMain
                          ? "(max-width: 768px) 100vw, 60vw"
                          : "(max-width: 768px) 100vw, 20vw"
                      }
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <h3 className="mb-3 font-display text-lg font-bold leading-snug text-[#101820] transition-colors group-hover:text-[#D6532B] sm:text-[20px]">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs leading-relaxed text-[#707E83] sm:text-sm">
                      {project.meta}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
