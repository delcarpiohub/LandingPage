"use client";

// Saludo emergente de Felices Fiestas (DESIGN.md sección 28). Una vez por
// sesión; tiene su propio corte de fecha, posterior al de los demás adornos.
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getStoredConsent } from "@/lib/cookie-consent";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { usePopupNavidadVigente } from "./navidad";
import styles from "./navidad-popup.module.css";

// sessionStorage y no localStorage ni cookies: no es seguimiento y no depende
// del consentimiento.
const CLAVE = "navidad-popup-2026";
const POPUP_AUTOCLOSE_MS = 45_000;
const POSTER = "/navidad/felices-fiestas-poster.jpg";
const DESCRIPCION =
  "Felices Fiestas. Que no falten los encuentros, las risas y los buenos momentos. ¡Un abrazo de parte de todo el equipo! Del Carpio";
// El banner de cookies queda fuera del diálogo y debe seguir respondiendo.
const BANNER_COOKIES = "[data-cookie-banner]";
// Con el banner visible, bajo este ancho de video el texto no se lee.
const ANCHO_MINIMO_CON_BANNER = 300;

// Falso mientras el banner deje al video demasiado chico. Repite en píxeles
// reales el ancho que calcula .popup en navidad-popup.module.css.
function puedeMostrarse() {
  const banner = document.querySelector(BANNER_COOKIES);
  // Sin decisión y sin banner todavía: está por aparecer.
  if (!banner) return getStoredConsent() !== null;

  const altoLibre = window.innerHeight - banner.getBoundingClientRect().height;
  const ancho = Math.min(
    window.innerWidth * 0.96,
    720,
    ((altoLibre - 96) * 720) / 924,
  );
  return ancho >= ANCHO_MINIMO_CON_BANNER;
}

function yaMostrado() {
  try {
    return window.sessionStorage.getItem(CLAVE) !== null;
  } catch {
    return false;
  }
}

function marcarMostrado() {
  try {
    window.sessionStorage.setItem(CLAVE, "1");
  } catch {
    // Almacenamiento bloqueado: el saludo se repetirá al recargar.
  }
}

export function PopupNavidad() {
  const vigente = usePopupNavidadVigente();
  const reducirMovimiento = usePrefersReducedMotion();
  const [abierto, setAbierto] = useState(false);
  const [cursorEncima, setCursorEncima] = useState(false);
  const [focoDelUsuario, setFocoDelUsuario] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const focoPrevioRef = useRef<HTMLElement | null>(null);
  const restanteRef = useRef(POPUP_AUTOCLOSE_MS);

  // Espera `load`, luego un momento libre del navegador y por último el
  // poster, para no competir con la carga de la página. Si el banner de cookies
  // no le deja espacio, espera además a que desaparezca.
  useEffect(() => {
    if (!vigente || yaMostrado()) return;

    let cancelado = false;
    let ocioso: number | undefined;
    let espera: number | undefined;
    // Detecta cuándo el banner entra o sale de la página.
    const observador = new MutationObserver(() => intentar());

    const dejarDeEsperar = () => {
      observador.disconnect();
      window.removeEventListener("resize", intentar);
    };
    function intentar() {
      if (cancelado || !puedeMostrarse()) return;
      dejarDeEsperar();
      focoPrevioRef.current = document.activeElement as HTMLElement | null;
      marcarMostrado();
      setAbierto(true);
    }

    const abrir = () => {
      const poster = new window.Image();
      poster.onload = () => {
        if (cancelado) return;
        observador.observe(document.body, { childList: true, subtree: true });
        window.addEventListener("resize", intentar);
        intentar();
      };
      poster.src = POSTER;
    };

    const programar = () => {
      if ("requestIdleCallback" in window) {
        ocioso = window.requestIdleCallback(abrir, { timeout: 3000 });
      } else {
        espera = setTimeout(abrir, 1200) as unknown as number;
      }
    };

    if (document.readyState === "complete") programar();
    else window.addEventListener("load", programar, { once: true });

    return () => {
      cancelado = true;
      dejarDeEsperar();
      window.removeEventListener("load", programar);
      if (ocioso !== undefined) window.cancelIdleCallback(ocioso);
      window.clearTimeout(espera);
    };
  }, [vigente]);

  // Cierre automático. Se pausa con el cursor encima, con el foco puesto por
  // el usuario y con la pestaña oculta; al reanudar sigue el tiempo restante.
  const pausado = cursorEncima || focoDelUsuario;
  useEffect(() => {
    if (!abierto || pausado) return;

    let temporizador: number | undefined;
    let inicio: number | undefined;

    const detener = () => {
      if (inicio === undefined) return;
      window.clearTimeout(temporizador);
      restanteRef.current -= Date.now() - inicio;
      inicio = undefined;
    };
    const seguir = () => {
      if (document.hidden || inicio !== undefined) return;
      inicio = Date.now();
      temporizador = window.setTimeout(
        () => setAbierto(false),
        Math.max(restanteRef.current, 0),
      );
    };
    const alCambiarVisibilidad = () => (document.hidden ? detener() : seguir());

    seguir();
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    return () => {
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      detener();
    };
  }, [abierto, pausado]);

  if (!vigente) return null;

  return (
    <Dialog.Root open={abierto} onOpenChange={setAbierto}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.fondo} />
        <Dialog.Content
          ref={popupRef}
          tabIndex={-1}
          className={styles.popup}
          aria-modal="true"
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            popupRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            focoPrevioRef.current?.focus();
          }}
          onInteractOutside={(event) => {
            const destino = event.target as Element | null;
            if (destino?.closest(BANNER_COOKIES)) event.preventDefault();
          }}
          onPointerEnter={() => setCursorEncima(true)}
          onPointerLeave={() => setCursorEncima(false)}
          // El foco automático no pausa: si lo hiciera, el saludo no se
          // cerraría nunca. Pausa cuando el usuario navega con el teclado.
          onKeyDown={(event) => {
            if (event.key === "Tab") setFocoDelUsuario(true);
          }}
        >
          <Dialog.Title className="sr-only">
            Felices Fiestas de parte de todo el equipo Del Carpio
          </Dialog.Title>

          {reducirMovimiento ? (
            // eslint-disable-next-line @next/next/no-img-element -- mismo archivo ya precargado como poster
            <img
              className={styles.pieza}
              src={POSTER}
              width={720}
              height={924}
              alt={DESCRIPCION}
            />
          ) : (
            <video
              className={styles.pieza}
              width={720}
              height={924}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              poster={POSTER}
              aria-label={DESCRIPCION}
            >
              <source src="/navidad/felices-fiestas.webm" type="video/webm" />
              <source src="/navidad/felices-fiestas.mp4" type="video/mp4" />
            </video>
          )}

          <Dialog.Close
            type="button"
            className={styles.cerrar}
            aria-label="Cerrar mensaje de Felices Fiestas"
          >
            <X aria-hidden="true" className={styles.icono} strokeWidth={2} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
