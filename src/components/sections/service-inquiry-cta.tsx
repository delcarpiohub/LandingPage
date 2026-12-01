"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { WarningCircle, CheckCircle } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { PrivacyConsentField } from "@/components/forms/privacy-consent-field";
import {
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/security/turnstile-widget";
import { trackGenerateLead, toLeadFormTypeFromSolicitud } from "@/lib/analytics";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

// Formulario de contacto de /servicios: texto y datos directos a la izquierda,
// formulario a la derecha (ver DESIGN.md sección 27).
// Reutiliza contactSchema/api/contacto ya existentes; tipoConsulta queda fijo
// en "soporte-tecnico" porque este banner es general, no ligado a una
// tarjeta de servicio específica (a diferencia de los forms de /contacto/[tipo]).
const LINK_CLASS =
  "underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A5560]";

export function ServiceInquiryCta() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  // Evita que un doble clic dispare dos envíos (y dos eventos de conversión)
  // antes de que `isLoading` alcance a re-renderizar el botón.
  const isSubmittingRef = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      tipoConsulta: "soporte-tecnico",
      formularioOrigen: "servicios-rapido",
      tipoSolicitud: "servicio-tecnico",
      consentimientoPrivacidad: false,
    },
  });

  async function onSubmit(data: ContactFormData) {
    if (!turnstileToken) {
      setIsError(true);
      return;
    }
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken }),
      });
      if (!res.ok) throw new Error();
      // Conversión: solo con 2xx del servidor; valor de lista cerrada.
      trackGenerateLead(
        toLeadFormTypeFromSolicitud(data.tipoSolicitud),
        "servicios_consulta",
      );
      setIsSuccess(true);
    } catch {
      setIsError(true);
      turnstileRef.current?.reset();
      setTurnstileToken(null);
    } finally {
      isSubmittingRef.current = false;
      setIsLoading(false);
    }
  }

  return (
    <section className="bg-[var(--background)] py-16 text-[#4A5560] md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <h2 className="font-display text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
            ¿Tiene un problema o requerimiento técnico en su laboratorio?
          </h2>
          <p className="mt-4 text-base leading-relaxed">
            Contáctenos y nuestro equipo le entregará una respuesta a la
            brevedad.
          </p>
          <ul className="mt-6 space-y-2 text-base">
            <li>
              Teléfono:{" "}
              <a href={`tel:${company.phone}`} className={LINK_CLASS}>
                {company.phone}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a
                href={`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, "")}`}
                className={LINK_CLASS}
              >
                {company.whatsapp}
              </a>
            </li>
            <li>
              Correo:{" "}
              <a href={`mailto:${company.email}`} className={LINK_CLASS}>
                {company.email}
              </a>
            </li>
            <li>
              Dirección:{" "}
              <a href={company.mapsUrl} className={LINK_CLASS}>
                {company.location}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          {isSuccess ? (
            <div className="flex flex-col items-start gap-3">
              <CheckCircle size={40} weight="fill" className="text-[#53843A]" />
              <p className="font-display text-xl font-bold">
                Consulta enviada.
              </p>
              <p className="text-base">
                Recibirá respuesta en máximo 1 día hábil.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid gap-6"
              noValidate
            >
              <div className="grid gap-6 lg:grid-cols-2">
                <FormField
                  id="servicios-cta-nombre"
                  label="Nombre completo*"
                  autoComplete="name"
                  registration={register("nombre")}
                  error={errors.nombre?.message}
                />
                <FormField
                  id="servicios-cta-empresa"
                  label="Empresa*"
                  autoComplete="organization"
                  registration={register("empresa")}
                  error={errors.empresa?.message}
                />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <FormField
                  id="servicios-cta-correo"
                  type="email"
                  label="Correo electrónico*"
                  autoComplete="email"
                  registration={register("correo")}
                  error={errors.correo?.message}
                />
                <FormField
                  id="servicios-cta-telefono"
                  type="tel"
                  label="Teléfono*"
                  autoComplete="tel"
                  registration={register("telefono")}
                  error={errors.telefono?.message}
                />
              </div>

              <FormField
                id="servicios-cta-mensaje"
                as="textarea"
                label="Mensaje"
                registration={register("mensaje")}
                error={errors.mensaje?.message}
              />

              <PrivacyConsentField
                id="servicios-cta-privacidad"
                registration={register("consentimientoPrivacidad")}
                error={errors.consentimientoPrivacidad?.message}
              />

              {isError && (
                <p className="text-sm font-semibold text-red-700">
                  Hubo un error al enviar. Intenta de nuevo o escríbenos a{" "}
                  <a href={`mailto:${company.email}`} className="underline">
                    {company.email}
                  </a>
                  .
                </p>
              )}

              <TurnstileWidget
                ref={turnstileRef}
                onVerify={setTurnstileToken}
                onExpire={() => setTurnstileToken(null)}
                theme="light"
              />

              <div>
                <button
                  type="submit"
                  disabled={isLoading || !turnstileToken}
                  className="inline-flex h-12 items-center rounded-[2px] bg-[#D6532B] px-8 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#B8431E] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A5560]"
                >
                  {isLoading ? "Enviando..." : "Enviar"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FormField({
  id,
  label,
  registration,
  error,
  type = "text",
  as = "input",
  autoComplete,
}: {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  type?: string;
  as?: "input" | "textarea";
  autoComplete?: string;
}) {
  const errorId = `${id}-error`;
  const sharedClassName =
    "w-full border border-[#707E83] bg-white px-3 text-base text-[#4A5560] focus-visible:border-[#4A5560] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A5560]";

  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea
          id={id}
          rows={5}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(sharedClassName, "resize-none py-3")}
          {...registration}
        />
      ) : (
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(sharedClassName, "h-12")}
          {...registration}
        />
      )}
      {error ? (
        <span
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-semibold text-red-700"
        >
          <WarningCircle size={13} weight="bold" />
          {error}
        </span>
      ) : null}
    </div>
  );
}
