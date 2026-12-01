"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/** Páginas que conservan la animación de entrada (DESIGN.md §26). */
const ANIMATED_ROUTES = ["/proyectos", "/contacto"];

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const pathname = usePathname();
  const reduceMotion = usePrefersReducedMotion();
  const animates =
    !reduceMotion &&
    ANIMATED_ROUTES.some((route) => pathname.startsWith(route));

  if (!animates) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
