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

export function useNavidadVigente() {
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

/** Cuelga del borde inferior de la cabecera. */
export function GuirnaldaNavidad({ oculta }: { oculta: boolean }) {
  if (!useNavidadVigente()) return null;

  return (
    <div
      className={cn(styles.guirnalda, oculta && styles.oculta)}
      aria-hidden="true"
    />
  );
}
