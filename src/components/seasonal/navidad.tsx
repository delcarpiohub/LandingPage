"use client";

// Adornos de Navidad 2026 (DESIGN.md sección 24). Temporales: pasado el 24 de
// diciembre no renderizan nada y esta carpeta puede eliminarse.
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import styles from "./navidad.module.css";

// Visible hasta el 24-12-2026 inclusive, hora de Chile (UTC-3 en diciembre).
const FIN = Date.parse("2026-12-25T00:00:00-03:00");
// setTimeout desborda sobre ~24,8 días y dispararía de inmediato.
const MAX_ESPERA = 2_147_483_647;

function suscribir(alCambiar: () => void) {
  let temporizador: number | undefined;

  const esperar = () => {
    const resta = FIN - Date.now();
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
}

const enNavegador = () => Date.now() < FIN;
// El HTML estático no debe fijar la fecha del build: decide el visitante.
const enServidor = () => false;

function useNavidadVigente() {
  return useSyncExternalStore(suscribir, enNavegador, enServidor);
}

/** Va dentro de un contenedor `relative` del tamaño exacto del logo. */
export function GorroNavidad() {
  if (!useNavidadVigente()) return null;

  return (
    <svg className={styles.gorro} viewBox="0 0 100 84" aria-hidden="true">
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
    </svg>
  );
}

// Los tres cuadrados del logo, en su mismo orden.
const COLORES = ["#FBE369", "#D6532B", "#53843A"];

type Arco = {
  ancho: number;
  comba: number;
  lado: number;
  posiciones: number[];
  /** Arcos suficientes para cubrir el ancho máximo de esta variante. */
  repeticiones: number;
};

const ARCO_ESCRITORIO: Arco = {
  ancho: 144,
  comba: 13,
  lado: 12,
  posiciones: [0.2, 0.5, 0.8],
  repeticiones: 30,
};

const ARCO_MOVIL: Arco = {
  ancho: 98,
  comba: 9,
  lado: 9,
  posiciones: [0.28, 0.72],
  repeticiones: 8,
};

function Tira({ arco, className }: { arco: Arco; className: string }) {
  const { ancho, comba, lado, posiciones, repeticiones } = arco;
  // Altura del cable (curva cuadrática) en la fracción t del arco.
  const alturaCable = (t: number) => 1 + 4 * comba * t * (1 - t);

  return (
    <div className={className}>
      {Array.from({ length: repeticiones }, (_, i) => (
        <div key={i} className={styles.arco} style={{ width: ancho }}>
          <svg width={ancho} height={40}>
            <path
              d={`M0 1 Q${ancho / 2} ${1 + comba * 2} ${ancho} 1`}
              fill="none"
              stroke="#707E83"
              strokeWidth={1.75}
            />
            {posiciones.map((t) => (
              <rect
                key={t}
                x={t * ancho - 1.5}
                y={alturaCable(t)}
                width={3}
                height={3}
                fill="#707E83"
              />
            ))}
          </svg>
          {posiciones.map((t, j) => {
            const color = (i * posiciones.length + j) % COLORES.length;

            return (
              <span
                key={t}
                className={styles.luz}
                style={{
                  left: t * ancho - lado / 2,
                  top: alturaCable(t) + 3,
                  width: lado,
                  height: lado,
                  borderRadius: lado * 0.3,
                  backgroundColor: COLORES[color],
                  color: COLORES[color],
                  animationDelay: `${(-color * 3.2) / COLORES.length}s`,
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Cuelga del borde inferior de la cabecera. */
export function GuirnaldaNavidad({ oculta }: { oculta: boolean }) {
  if (!useNavidadVigente()) return null;

  return (
    <div
      className={cn(styles.guirnalda, oculta && styles.oculta)}
      aria-hidden="true"
    >
      <Tira arco={ARCO_ESCRITORIO} className={styles.escritorio} />
      <Tira arco={ARCO_MOVIL} className={styles.movil} />
    </div>
  );
}
