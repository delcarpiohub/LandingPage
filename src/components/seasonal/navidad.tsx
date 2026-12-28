"use client";

// Adornos de Navidad 2026 (DESIGN.md sección 24). Temporales: pasado el 24 de
// diciembre no renderizan nada y esta carpeta puede eliminarse.
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import styles from "./navidad.module.css";

// Visible hasta el 24-12-2026 inclusive, hora de Chile (UTC-3 en diciembre).
const FIN = Date.parse("2026-12-25T00:00:00-03:00");
// setTimeout desborda sobre ~24,8 días y dispararía de inmediato.
const MAX_ESPERA = 2_147_483_647;

// El popup del saludo dura más: hasta el 03-01-2027 inclusive (sección 28).
const FIN_POPUP = Date.parse("2027-01-04T00:00:00-03:00");

function crearVigencia(fin: number) {
  const suscribir = (alCambiar: () => void) => {
    let temporizador: number | undefined;

    const esperar = () => {
      const resta = fin - Date.now();
      if (resta <= 0) return;

      temporizador = window.setTimeout(
        () => {
          alCambiar();
          esperar();
        },
        Math.min(resta, MAX_ESPERA),
      );
    };

    esperar();
    return () => window.clearTimeout(temporizador);
  };
  const enNavegador = () => Date.now() < fin;
  // El HTML estático no debe fijar la fecha del build: decide el visitante.
  const enServidor = () => false;

  return function useVigencia() {
    return useSyncExternalStore(suscribir, enNavegador, enServidor);
  };
}

export const useNavidadVigente = crearVigencia(FIN);
export const usePopupNavidadVigente = crearVigencia(FIN_POPUP);

/** Dibujo del gorro en una caja de 100 x 84, con la punta caída a la derecha. */
function DibujoGorro() {
  return (
    <>
      <path
        d="M30 66 C30 36 46 12 66 13 C79 14 85 24 85 38 C78 31 71 31 68 36 C74 44 80 54 84 66 Z"
        fill="#D6532B"
      />
      <path
        d="M66 13 C79 14 85 24 85 38 C79 29 70 25 58 27 Z"
        fill="#000"
        opacity="0.16"
      />
      <rect x="22" y="60" width="70" height="17" rx="8.5" fill="#F5F5F5" />
      <circle cx="85" cy="41" r="10" fill="#F5F5F5" />
    </>
  );
}

/** Va dentro de un contenedor `relative` del tamaño exacto del logo. */
export function GorroNavidad() {
  if (!useNavidadVigente()) return null;

  return (
    <svg className={styles.gorro} viewBox="0 0 100 84" aria-hidden="true">
      <DibujoGorro />
    </svg>
  );
}

// Posición sobre `contacto-ayuda-1.png` (1317 x 1743): centro del borde del
// gorro, ancho del dibujo, giro y hacia dónde cae la punta.
const CABEZAS = [
  { x: 678, y: 222, ancho: 250, giro: -8, espejo: false },
  { x: 262, y: 650, ancho: 180, giro: -14, espejo: true },
];
// Centro del borde blanco dentro de la caja de 100 x 84.
const BORDE = { x: 57, y: 68.5 };

/**
 * Gorros para las dos personas de la ilustración de contacto. Va en el mismo
 * contenedor que la imagen, que usa `object-contain` centrada bajo 768 px y
 * alineada a la derecha desde ese ancho.
 */
export function GorrosContacto() {
  if (!useNavidadVigente()) return null;

  return (
    <>
      {[
        { alinear: "xMidYMid meet", visible: styles.centrado },
        { alinear: "xMaxYMid meet", visible: styles.alaDerecha },
      ].map(({ alinear, visible }) => (
        <svg
          key={alinear}
          className={cn(styles.gorrosContacto, visible)}
          viewBox="0 0 1317 1743"
          preserveAspectRatio={alinear}
          aria-hidden="true"
        >
          {CABEZAS.map(({ x, y, ancho, giro, espejo }) => (
            <g
              key={x}
              transform={`translate(${x} ${y}) rotate(${giro}) scale(${(espejo ? -ancho : ancho) / 100} ${ancho / 100}) translate(${-BORDE.x} ${-BORDE.y})`}
            >
              <DibujoGorro />
            </g>
          ))}
        </svg>
      ))}
    </>
  );
}

// Páginas de fondo claro, donde las doradas se pierden: contacto y sus
// formularios, y marcas representadas. Las páginas legales no entran.
const RUTAS_ROJO_VERDE = new Set([
  "/contacto",
  "/contacto/ventas",
  "/contacto/proyectos",
  "/contacto/otras-consultas",
  "/contacto/cotizar",
  "/contacto/mantencion",
  "/contacto/correctivo",
  "/contacto/diagnostico",
  "/contacto/capacitacion",
  "/marcas",
]);

/** Cuelga del borde inferior de la cabecera. */
export function GuirnaldaNavidad({ oculta }: { oculta: boolean }) {
  const rojaVerde = RUTAS_ROJO_VERDE.has(usePathname());
  if (!useNavidadVigente()) return null;

  return (
    <div
      className={cn(
        styles.guirnalda,
        rojaVerde && styles.rojaVerde,
        oculta && styles.oculta,
      )}
      aria-hidden="true"
    />
  );
}
