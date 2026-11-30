"use client";

// Adornos de Navidad 2026 propios de la portada (DESIGN.md sección 24).
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useNavidadVigente } from "./navidad";
import styles from "./navidad-portada.module.css";

const ADORNOS = {
  ramaLuces: { src: "/navidad/rama-pino-luces.webp", width: 743, height: 395 },
  ramaFrutos: { src: "/navidad/rama-pino-frutos.webp", width: 678, height: 310 },
  regalo: { src: "/navidad/regalo-kraft.webp", width: 552, height: 402 },
  pina: { src: "/navidad/pina-nevada.webp", width: 239, height: 243 },
  esferaRoja: { src: "/navidad/esfera-roja.webp", width: 176, height: 344 },
  esferaDorada: { src: "/navidad/esfera-dorada.webp", width: 185, height: 335 },
  estrella: { src: "/navidad/estrella-dorada.webp", width: 260, height: 426 },
  linea: { src: "/navidad/linea-dorada.webp", width: 1038, height: 74 },
};

function Adorno({
  nombre,
  className,
  sizes,
}: {
  nombre: keyof typeof ADORNOS;
  className: string;
  sizes: string;
}) {
  return (
    <Image {...ADORNOS[nombre]} alt="" sizes={sizes} className={className} />
  );
}

/** Va dentro de un `main` con `relative`, bajo la cabecera. */
export function RamaPortada() {
  if (!useNavidadVigente()) return null;

  return (
    <Adorno
      nombre="ramaLuces"
      className={styles.ramaPortada}
      sizes="(min-width: 1024px) 340px, 240px"
    />
  );
}

export function SaludoNavidad() {
  if (!useNavidadVigente()) return null;

  return (
    <section className={styles.saludo} aria-labelledby="saludo-navidad">
      <div className={styles.lienzo}>
        <div className={styles.texto}>
          <h2
            id="saludo-navidad"
            className={cn("font-display", styles.titulo)}
          >
            Felices Fiestas
          </h2>
          <p className={styles.mensaje}>
            Gracias por ser parte de nuestros proyectos durante este año. Les
            deseamos una Navidad llena de bienestar y un 2027 con nuevos
            desafíos y grandes logros.
          </p>
          <Adorno
            nombre="linea"
            className={styles.linea}
            sizes="(min-width: 1024px) 400px, 250px"
          />
        </div>

        <div className={styles.composicion}>
          <Adorno
            nombre="ramaFrutos"
            className={styles.ramaFrutos}
            sizes="(min-width: 1024px) 460px, 290px"
          />
          <Adorno
            nombre="regalo"
            className={styles.regalo}
            sizes="(min-width: 1024px) 350px, 230px"
          />
          <Adorno
            nombre="pina"
            className={styles.pina}
            sizes="(min-width: 1024px) 130px, 96px"
          />
        </div>

        <Adorno nombre="esferaRoja" className={styles.esferaRoja} sizes="56px" />
        <Adorno
          nombre="esferaDorada"
          className={styles.esferaDorada}
          sizes="62px"
        />
        <Adorno nombre="estrella" className={styles.estrella} sizes="70px" />
      </div>
    </section>
  );
}

/** Va dentro de la sección de cifras, que es `relative` y recorta. */
export function RamaCifras() {
  if (!useNavidadVigente()) return null;

  return (
    <Adorno
      nombre="ramaLuces"
      className={styles.ramaCifras}
      sizes="(min-width: 1024px) 330px, 170px"
    />
  );
}
