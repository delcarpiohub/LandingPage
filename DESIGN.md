---
name: Del Carpio — Sistema de Diseño
description: Sitio de marketing B2B para laboratorio de cromatografía analítica HPLC/GC en Chile
colors:
  accent: "#D5542B"
  accent-strong: "#B8431E"
  verde: "#53843A"
  amarillo: "#FBE369"
  ink: "#101820"
  ink-muted: "#5b6870"
  background: "#f7f9f8"
  surface: "#edf3f1"
  panel: "#e6eeeb"
  border: "#d4dfdc"
  border-strong: "#9fb1ac"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.16em"
rounded:
  field: "1rem"
  card: "1rem"
  container: "1.25rem"
  hero: "2rem"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    backgroundColor: "rgba(255,255,255,0.7)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "48px"
  input-field:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "48px"
  input-field-focus:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 16px"
    height: "48px"
---

# Design System: Del Carpio Análisis y Asesorías

## 1. Overview

**Creative North Star: "El Informe Técnico Chileno"**

Este sistema de diseño se comporta como un informe de auditoría técnica bien ejecutado: sobrio, denso en información útil, sin ilustraciones decorativas. Cada elemento visual cumple una función — comunicar credibilidad, orientar la atención o facilitar el contacto. Lo que no aporta información, se elimina.

La paleta de tres colores del logo Del Carpio (terracota, verde oliva, amarillo) opera con economía radical: el terracota es la única voz de acción, el verde y el amarillo sirven para diferenciación de sectores, los neutros de tinta dominan la tipografía y los fondos. El fondo general tiene un levísimo tinte verde-gris (`#f7f9f8`) — no blanco puro — que evoca el papel técnico sin ser costoso visualmente.

La tipografía usa dos familias: Manrope para titulares y Inter para texto corrido, navegación, botones, formularios y etiquetas técnicas. La diferenciación ocurre por familia, peso, tamaño, interlineado y tracking: titulares compactos en Manrope, cuerpo legible en Inter con pesos regulares, y etiquetas técnicas en Inter uppercase con tracking amplio. La densidad es media-alta: no hay bloques de aire decorativo entre secciones — el espacio sirve para respirar entre bloques de contenido, no para parecer "premium".

**Key Characteristics:**
- Fotografía documental de laboratorio real como prueba, no como decoración
- Terracota `#D5542B` como único color de acción — su rareza es el punto
- Tipografía Manrope (display) + Inter (texto y UI): dos familias con roles claros, sin fragmentar el sistema
- Fondos neutros fríos-verdes, no blancos puros ni negros puros
- Componentes precisos con radio ajustado — sensación de instrumento técnico, no app de consumo
- Cero sombras en reposo — elevación por contraste de color y borde, no por efectos

## 2. Colors: La Paleta Documental

Tres colores de marca operan con máxima economía sobre una base de neutros fríos-verdes. El sistema rechaza explícitamente cualquier color fuera de esta paleta en elementos funcionales.

### Primary
- **Terracota Acción** (`#D5542B`): El único color permitido en elementos interactivos — botones CTA, links, borders en hover/focus, checkmarks, acentos de etiqueta. Nunca decorativo. Su frecuencia de aparición en pantalla es baja por diseño; cuando aparece, el ojo lo sigue.
- **Terracota Profundo** (`#B8431E`): Estado hover y active del terracota. No se usa en superficies en reposo.

### Secondary
- **Verde Oliva** (`#53843A`): Color secundario de marca. Usado en sectores de industria (Aguas, Ambiental). En el sitio aparece principalmente en el grid de sectores y como acento de clasificación.

### Tertiary
- **Amarillo Técnico** (`#FBE369`): Color terciario del logo. Usado exclusivamente para el sector Alimentos en el grid de sectores. Alta luminosidad — nunca usar sobre fondo claro sin contraste adecuado.

### Neutral
- **Tinta** (`#101820`): Foreground principal, fondos de sección oscura (ProcessTimeline, hero overlay). Casi negro con ligero tinte azul-marino frío.
- **Pizarra** (`#5b6870`): Texto secundario, labels, captions, placeholders. Nunca para texto corrido importante.
- **Blanco Técnico** (`#f7f9f8`): Fondo de página. Levísimo tinte verde-gris — no blanco puro. Evita la fatiga visual del blanco absoluto en contexto técnico.
- **Superficie** (`#edf3f1`): Fondo de badges, etiquetas, pills de sector. Segundo nivel de superficie.
- **Panel** (`#e6eeeb`): Tercer nivel. Fondos de tarjetas internas cuando se usan sobre superficie.
- **Borde** (`#d4dfdc`): Borde estándar de cards, inputs, divisores.
- **Borde Fuerte** (`#9fb1ac`): Borde de énfasis, separadores en contextos de menor contraste.

### Named Rules
**La Regla de la Voz Única.** El terracota `#D5542B` aparece en ≤15% de cualquier pantalla. Cada uso adicional diluye su capacidad de dirigir la atención. Si estás usando terracota decorativamente, lo estás usando mal.

**La Regla del Verde Prohibido.** El teal `#18b993` y cualquier verde diferente a `#53843A` están explícitamente prohibidos. Fue un error de una iteración anterior — cualquier aparición de teal es un bug, no una variante válida.

**La Regla de Fuera de Paleta.** Gradientes azul-morado, glassmorphism, neon, cualquier color no perteneciente a la paleta del logo + neutros: prohibidos. Si el nuevo color no tiene nombre en `tailwind.config.ts`, no existe en este sistema.

## 3. Typography: Jerarquía de Instrumento

**Display Font:** Manrope (pesos 650–700 para h1/h2, 600–650 para h3/h4)
**Body Font:** Inter (pesos 400–500)
**Label/Technical Font:** Inter (pesos 600–700, uppercase con tracking amplio)

**Character:** Manrope aporta una voz de titular geométrica-humanista, sobria y corporativa sin ser genérica; Inter es el estándar de legibilidad para texto de interfaz y datos técnicos. Dos familias con roles estrictamente separados — nunca tres o más. Se exige contraste real entre usos: display compacto para autoridad, body regular con buena línea para lectura, y etiquetas técnicas en uppercase con tracking para conservar el tono documental.

**Cambio de tipografía (2026-08-12):** Se reemplazó Montserrat (familia única) por Manrope (display/h1–h4) + Inter (body, UI, formularios, datos técnicos), por dirección de Claude Code como Director Creativo a partir de una referencia visual (bloque editorial Abbott: sans-serif neo-grotesca/humanista, alta x-height, contraste por peso y escala, sin adornos) y confirmación explícita del cliente para revertir la regla de familia única del 2026-07-03. La implementación usa `next/font/google` con ambas fuentes autohospedadas (variable, `display: swap`) y tokens `font-display` → Manrope, `font-sans`/`font-mono` → Inter. `font-mono` se mantiene como alias semántico para datos técnicos (con `font-variant-numeric: tabular-nums`), no carga una fuente monoespaciada real.

### Hierarchy
- **Display** (Manrope 650–700, clamp 2.75–6rem, line-height 0.98–1.06, tracking -0.035em): Títulos de hero y secciones de portada. El line-height cercano a 1 es intencional — compacidad de titular de informe, no de póster.
- **Headline** (Manrope 650–700, clamp 2–4.25rem, line-height 1.02–1.1, tracking -0.025em): Títulos de sección (h2). Escala fluid entre móvil y desktop.
- **Title** (Manrope 600–650, clamp 1.35–2rem, line-height 1.15, tracking -0.015em): Subtítulos de card, nombres de servicio, etiquetas de paso de proceso (h3).
- **Body** (Inter 400, 1rem–1.25rem/16–20px, line-height 1.55–1.65 en párrafo destacado, 1.6 en párrafo normal): Texto corrido de descripción. Máximo 58–65ch de ancho para legibilidad.
- **Nav/Botones** (Inter 500–600, 0.875rem–1rem, line-height 1): Sin mayúsculas completas salvo etiquetas cortas.
- **Label** (Inter 600, 0.72rem–0.8rem, uppercase, letter-spacing 0.08em–0.12em): Etiquetas de categoría, indicadores técnicos y datos breves.

### Named Rules
**La Regla de Dos Familias.** Toda la interfaz usa exactamente dos familias: Manrope para display/h1–h4, Inter para todo lo demás (body, UI, formularios, tablas, footer). `font-mono` queda como alias semántico apuntando a Inter con `tabular-nums`, no carga una fuente monoespaciada separada.

**La Regla de Jerarquía por Variante.** h1, h2, h3 y h4 usan Manrope peso 700 (regla global compartida en `globals.css`, no varía por nivel); body y UI usan Inter 400/500; etiquetas usan Inter 600/700 uppercase con tracking. No mezclar una tercera familia tipográfica.

## 4. Elevation: Plano por Defecto

Este sistema es completamente plano en reposo. No hay `box-shadow` en ningún componente en estado estático. La profundidad se comunica exclusivamente por:

1. **Contraste de fondo**: carta blanca sobre `--background` verdoso; sección oscura `--foreground` sobre fondo claro.
2. **Borde**: `1px solid var(--border)` en cards y campos. El borde define el contorno sin crear ilusión de elevación.
3. **Fotografía**: las imágenes de laboratorio crean profundidad real — el único lugar donde hay "volumen" en la página.

Los hover states en botones usan `active:scale-[0.97]` (ligera compresión táctil) y color shift — nunca sombra emergente.

### Named Rules
**La Regla Plana.** Si consideras agregar `box-shadow` a un componente en reposo, la respuesta es no. La elevación solo se justifica en overlays modales y tooltips (elementos flotantes sobre el documento). Una card con sombra en este sistema parece un error de importación de otro sistema de diseño.

## 5. Components

### Buttons

Píldoras perfectas (radio full). Acción primaria densa, sin padding excesivo.

- **Shape:** Pill completo (`border-radius: 9999px`), altura fija 48px
- **Primary:** Fondo terracota `#D5542B`, texto blanco, padding `0 20px`. La única superficie de color de acción permitida.
- **Hover:** Terracota profundo `#B8431E`. Transition `background-color 200ms ease-out`.
- **Active:** `scale(0.97)` — feedback táctil inmediato.
- **Focus-visible:** Outline `2px offset-2px` en terracota — accesibilidad WCAG 2.1 AA.
- **Secondary:** Fondo `rgba(255,255,255,0.7)`, borde `1px solid var(--border)`. Hover: borde tinta. Para acciones secundarias sobre fondos claros.
- **Ghost:** Sin fondo, sin borde. Hover: `background var(--surface-muted)`. Para links de texto que necesitan área clicable.

### Cards / Contenedores

- **Corner Style:** Variable por contexto — cards de servicio y sector: `1rem` (16px). Cards de fotos: `1.25rem` (20px). Contenedor hero de imagen: `2rem` (32px).
- **Background:** Blanco (`#ffffff`) sobre fondo de página para contraste. O `var(--foreground)` para cards oscuras.
- **Shadow Strategy:** Ninguna en reposo. Solo borde `1px solid var(--border)`.
- **Border Hover:** `border-color: var(--accent)` — las cards de servicio revelan el terracota en hover como único indicador de interactividad.
- **Internal Padding:** `px-6 py-5` (24px/20px) para cards de contenido. `px-5 py-4` (20px/16px) para cards de foto.

### Inputs / Campos

- **Style:** Borde `1px solid var(--border)`, fondo `var(--background)`, `border-radius: 1rem` (16px), altura mínima 48px, `padding: 0 16px`.
- **Focus:** `border-color: var(--accent)` + `box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent)`. El glow en terracota semitransparente comunica focus sin ser agresivo.
- **Placeholder:** Color `var(--muted)` — `#5b6870`.
- **Error:** No definido todavía en el sistema. Cuando se implemente: border-red + mensaje inline, nunca solo por color.

### Navigation

- **Style:** `border-bottom: 1px solid var(--border)`, fondo con `backdrop-blur-md` y `bg-[var(--background)]/95`. Posición fixed, z-index alto.
- **Typography:** `text-sm font-medium` para links. Inter 500/600.
- **Active/Current:** Link de página activa con color terracota `var(--accent)`.
- **CTA en nav:** Botón primary completo (mismo sistema que el botón estándar).
- **Móvil:** No documentado todavía — pendiente diseño de menú hamburguesa.
- **Dropdowns "Productos" y "Servicios" (unificados 2026-08-12, `MotionNavigationMenu`/`highlight.tsx` retirados del header):** ambos usan el mismo componente `src/components/sections/nav-dropdown.tsx` (`NavDropdown`), controlado por un único estado central `activeDropdown: "productos" | "servicios" | null` en `navigation.tsx` — nunca hay dos paneles abiertos a la vez, y al cambiar de uno a otro primero se cierra el activo (`setActiveDropdown(null)`) y solo tras `DROPDOWN_TRANSITION_MS` (150ms, igual a la duración de la transición CSS) se abre el nuevo, evitando animaciones simultáneas entre paneles. La etiqueta principal ("Productos"/"Servicios") es siempre `<a href>` real y navegable; la flecha (`<button aria-expanded aria-controls>`, 44×44px) es el ÚNICO disparador del panel — **sin lógica de hover** (corregido 2026-08-12: se eliminó `onPointerEnter`/`onPointerLeave`, que cerraba el panel al mover el cursor desde el trigger hacia abajo por el hueco `mt-2`, ya que el contenedor no cubre esa zona al ser el panel `position:absolute`). Abre/cierra solo por click/tap, igual en desktop y móvil; una vez abierto permanece visible sin importar dónde esté el cursor. Escape cierra y devuelve foco, click fuera del conjunto trigger+panel cierra, navegar por un link del panel cierra antes de la navegación. Panel siempre presente en el DOM (toggle vía `visibility`/`opacity`, nunca `display:none`) para que los links sean crawleables sin JS. Variante `mobile` se integra como accordion inline en el drawer existente (sin fondo propio, hereda el fondo oscuro del drawer). Espaciado de la fila de items en escritorio (Productos/Servicios/Proyectos/Nosotros/Contacto, corregido 2026-08-12 con medición real vía Playwright): **`gap-10` (2.5rem/40px), no `gap-9`**. El proyecto aplica `html { zoom: 0.9 }` en `min-width: 1024px` (ver `globals.css`), que reduce visualmente el `gap` especificado en un 10% — un `gap-9` (36px) real solo se ve como ~33px en pantalla. Se verificó con Playwright (`getBoundingClientRect`) en 1024/1280/1440px que `gap-10` (40px especificado) renderiza como **exactamente 36px en pantalla** en los tres anchos, igual en las 4 separaciones — el valor que el cliente pidió explícitamente, ahora con evidencia real en vez de estimación. Separación interna texto↔flecha del trigger (`nav-dropdown.tsx`, solo variante desktop): `gap-[0.5rem]` (mismo motivo — 0.45rem especificado se veía como ~6.5px; 0.5rem renderiza como 0.45rem reales). El contenedor de la fila usa `flex-1` (no `w-[54%]` fijo) desde la corrección anterior; logo y CTA no se tocaron. Padding lateral (`lg:px-10` = 40px) ya cumplía el mínimo de 32px, sin cambios.
  - **Overlap del CTA en 1024px — corregido 2026-08-12 (confirmado a pedido del cliente):** a 1024px, el bloque CTA (texto + flecha + separador + 3 íconos sociales, con `shrink-0` + `whitespace-nowrap`) no cabía en su `w-[28%]` asignado y se desbordaba tapando "Nosotros"/"Contacto" — el déficit venía del CTA, no de los links; ningún `gap` en la fila de navegación podía resolverlo (persistía incluso con gap en cero). Solución: por debajo de `xl` (1280px) se oculta el texto del botón, el separador y los íconos sociales, dejando solo el botón circular de flecha (44×44px, `aria-label` ya presente) como CTA en el rango 1024–1279px; desde 1280px se muestra el CTA completo. Verificado con Playwright (`getBoundingClientRect`) en 1024/1279/1280/1440px: `overlapPx = 0` en los cuatro anchos.
  - **Estilo del panel (blanco sólido, 2026-08-12):** fondo `#FFFFFF` sólido (sin transparencia ni backdrop-blur), texto principal `#1F2933`, texto secundario `#667085`, borde `#E5E7EB`, sombra `0 12px 30px rgba(15,23,42,0.10)`. Reemplaza el panel oscuro/grafito con blur usado antes. Sin CTA al final del panel ("Ver catálogo completo"/"Ver todos los servicios" fueron eliminados por pedido explícito — no se reemplazaron por ningún otro elemento).
  - **Animación:** opacidad + traslado vertical máx. 4px, 150ms ease-out (dentro del rango 120–160ms pedido), sin spring/bounce/escala/blur/rotación de panel, `motion-reduce:transition-none`. El pequeño ícono de flecha SÍ rota como indicador de estado (no es "la animación del dropdown", es una micro-affordance de accesibilidad estándar).
  - **Contenido:** Productos usa un mega menú editorial de escritorio en cuatro grupos, construido solo con filtros reales de `mock-products.ts` y enlaces profundos a `/productos?filtro=<categoría>`. Los grupos son: Separación y análisis; Preparación y proceso; Laboratorio y agua; Aplicaciones especializadas. Se conserva el acordeón móvil de seis categorías curadas para no convertir el drawer en un listado excesivo. Servicios usa los 4 servicios reales confirmados — ver más abajo — en lista de 1 columna con descripción, enlazando a anclas `/servicios#{id}`.
  - **Componentes retirados del header (no eliminados del repo):** `src/components/ui/motion-navigation-menu.tsx` y `src/components/ui/highlight.tsx` quedan sin uso en `navigation.tsx` — su física de resorte y slide horizontal entre items no podía cumplir el requisito de animación estrictamente simple (opacidad + 4px, sin bounce/escala) pedido para ambos dropdowns. Se mantienen en el repo por si se quieren reutilizar en otro contexto; no se borraron por no ser necesario para esta corrección.
  - **Tercer sistema de mega-menú disponible pero sin usar (agregado 2026-08-12):** `src/components/ui/navigation-menu.tsx` (primitivos Radix, adaptados a las CSS vars del proyecto) + `src/components/ui/navigation-menu-06.tsx` (`RichNavigationMenu`, ejemplo compuesto con contenido de referencia genérico tipo documentación de librería de componentes — Accordion/Button/Card/etc., NO contenido real de Del Carpio). Se integró vía el proceso shadcn estándar (nueva dependencia real `@radix-ui/react-navigation-menu`; se evitó instalar `@radix-ui/react-icons` reemplazando su único uso, `ChevronDownIcon`, por el `ChevronDown` de `lucide-react` ya instalado). **Deliberadamente NO está montado en ninguna página ni reemplaza a `NavDropdown`** — el usuario confirmó explícitamente mantenerlo solo como pieza reusable en `/components/ui`, dado que usa un paradigma de menú distinto (Radix, hover/focus-driven) al `NavDropdown` bespoke ya afinado en 4 sesiones para el header real (click-only, sin hover, exclusividad centralizada). Si se decide usarlo alguna vez, requiere contenido real de Del Carpio antes de publicarse — el contenido actual es solo de referencia.
  - **Taxonomía de servicios — inconsistencia detectada, no resuelta todavía:** `src/content/site.ts` (`services`) tiene 4 servicios distintos ("Implementación HPLC", "Métodos analíticos por GC", "Validación y trazabilidad", "Mantención y soporte técnico") que alimentan las páginas huérfanas `/servicios/[slug]` — huérfanas porque ningún link del sitio apunta a ellas. La página real `/servicios` (cards visibles) y el flujo completo `/contacto/[tipo]` (con `generateStaticParams`) coinciden en una taxonomía DISTINTA y consistente entre sí: **Mantención, Correctivo, Diagnóstico, Capacitación**. El dropdown de Servicios usa esta segunda taxonomía (la real/visible), no `site.ts`. Pendiente: decidir si `site.ts` y `/servicios/[slug]` se actualizan para coincidir, o se eliminan.

### Pagination (extraída de `product-catalog.tsx`, spec agregada 2026-09-08)

Ya existe un patrón de paginación real y aprobado, implementado inline en
`src/components/sections/product-catalog.tsx` (líneas ~736–784). No se debe
importar un componente de paginación con un lenguaje visual nuevo (pill
rellena, badges de color) — se debe **extraer este patrón existente** a
`src/components/ui/pagination.tsx` como primitivo reusable, para que
cualquier listado futuro con paginación (resultados de búsqueda, otros
catálogos) lo consuma en vez de reinventarlo.

- **Contenedor:** `<nav aria-label="Paginación de productos">` (o label
  específico del listado), `flex items-center justify-center gap-4`, borde
  superior `1px solid` `ink.border` (`#E8E8E8`), `padding-top` 24px
  (`spacing.lg`).
- **Flechas prev/next:** botón cuadrado `size-11` (44×44px, mínimo de área
  táctil), ícono `CaretLeft`/`CaretRight` de `@phosphor-icons/react`
  (`size={18} weight="bold"`) — no lucide, para no mezclar dos librerías de
  íconos en el mismo componente que ya usa Phosphor en su contexto real.
  Color texto `ink.dark` (`#4A5560`). Hover: `opacity-60`. Disabled
  (primera/última página): `opacity-25 cursor-not-allowed`, sin cambiar de
  color. Sin fondo, sin borde — el mismo tratamiento plano del resto del
  sistema (ver Named Rule "La Regla Plana").
- **Números de página:** botón `min-h-11 min-w-11 px-2.5 py-1`, tipografía
  `font-display` (Manrope) `text-[15px]`. Estado inactivo: `text-secondary`
  (`#707E83`) peso medio, hover `text-ink.dark`. Estado activo
  (`aria-current="page"`): `text-ink.dark` peso `font-black`, con
  `underline underline-offset-8 decoration-2 decoration-ink.dark` — **no**
  fondo terracota. La página activa es un indicador de estado que se repite
  hasta N veces por listado; rellenarla en terracota violaría "La Regla de
  la Voz Única" (el color de acción debe mantenerse raro). El subrayado en
  tinta cumple la misma función semántica sin diluir el terracota.
- **Focus visible (todos los controles):** `focus-visible:outline
  focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-primary` (`#D6532B`) — el terracota sí aparece aquí,
  porque el focus ring es feedback de accesibilidad, no una superficie
  decorativa en reposo.
- **Ocultar el componente completo** cuando `totalPages <= 1` — no mostrar
  una barra de paginación vacía o con un solo control deshabilitado.
- **Props sugeridas del primitivo:** `currentPage: number`,
  `totalPages: number`, `onPageChange: (page: number) => void`,
  `label?: string` (para el `aria-label` del `<nav>`, default "Paginación").
  No requiere Radix ni `class-variance-authority` adicional — es
  suficientemente simple con `cn()` de `src/lib/utils.ts`, igual que el
  original en `product-catalog.tsx`.
- **No usar:** el `Button` compartido de `src/components/ui/button.tsx` (es
  un CTA tipo pill de 48px de alto pensado para acciones primarias/
  secundarias, no para una fila densa de controles numéricos) ni
  variantes/tokens ajenos al sistema (`bg-primary`/`text-primary-foreground`
  de shadcn, `zinc-950`, `oklch(...)` — no existen en `tailwind.config.ts`).

**Pendiente de implementación (Codex):** extraer el JSX de
`product-catalog.tsx` a `src/components/ui/pagination.tsx` con la firma de
props de arriba, reemplazar el uso inline en `product-catalog.tsx` por el
nuevo primitivo verificando que el comportamiento visual no cambie (mismo
markup, mismas clases), y no instalar dependencias nuevas (`lucide-react`,
`radix-ui` unificado, `class-variance-authority` extra) — todo lo necesario
ya está en el proyecto.

### Foto de Laboratorio (componente de firma)

El patrón de fotografía real es un componente distintivo del sistema.

- **Contenedor:** `overflow: hidden`, `border-radius: 1.25rem` (cards de sección) o `2rem` (hero).
- **Imagen:** `object-fit: cover`, `object-position: center`. Nunca `contain` — las fotos deben llenar el contenedor.
- **Hero overlay:** Gradiente horizontal `rgba(16,24,32,0.94) → rgba(16,24,32,0.16)` + gradiente vertical inferior para transición suave al fondo.
- **Hover en cards:** `scale(1.03)` sobre la imagen, `transition 500ms`. El contenedor mantiene su tamaño — solo la imagen escala.
- **Alt text:** Siempre descriptivo del equipo y contexto real (`"Técnica operando estación de análisis HPLC"`). Nunca genérico.

## 6. Do's and Don'ts

### Do:
- **Do** usar `#D5542B` exclusivamente para elementos interactivos (botones, links, hover borders, focus rings, checkmarks). Su aparición baja en pantalla es la fuente de su fuerza.
- **Do** usar fotografía real del laboratorio de Del Carpio para cualquier sección que necesite credibilidad visual. Las fotos están en `public/fotos/`.
- **Do** escribir etiquetas de categoría en Inter uppercase, `letter-spacing: 0.08em–0.12em`, peso 600/700. Es la firma tipográfica documental del sistema.
- **Do** mantener fondos en `var(--background)` (`#f7f9f8`) — no blanco puro `#ffffff` para superficies de página.
- **Do** usar terminología técnica real de HPLC/GC en el copy (columna, detector, cromatograma, IQ/OQ/PQ, validación de método). El visitante experto detecta el vocabulario genérico.
- **Do** respetar `prefers-reduced-motion`: todas las animaciones de entrada y hover deben desactivarse cuando el usuario lo solicita.
- **Do** mantener contraste mínimo 4.5:1 para texto normal, 3:1 para texto grande — WCAG 2.1 AA.

### Don't:
- **Don't** usar gradientes azul-morado, glassmorphism, neon, ni cualquier color fuera de la paleta del logo + neutros. Si el color no existe en `tailwind.config.ts`, no existe en este sistema.
- **Don't** usar teal `#18b993` bajo ninguna circunstancia. Fue un error de iteración anterior y está explícitamente prohibido en `AGENTS.md`.
- **Don't** introducir Montserrat, Geologica, Geist, Azeret Mono, Open Sans ni ninguna tercera familia. La interfaz va en Manrope (display) + Inter (body/UI) exclusivamente.
- **Don't** agregar `box-shadow` a componentes en reposo. Este sistema es plano por defecto — una sombra en una card es un error de sistema, no una variante válida.
- **Don't** inventar frases como "soluciones integrales", "calidad garantizada" o "líderes del mercado" en el copy. La confianza se construye con terminología técnica precisa y evidencia fotográfica real.
- **Don't** usar las fotos de `Visual Visita` — son de una óptica, no de Del Carpio. Solo usar `Laboratorio/Hanon/` e `Instalaciones/AGQLabs/Definitivas/`.
- **Don't** usar motion decorativo sin propósito. Las animaciones `Reveal` (fade-in on scroll) son el único patrón de entrada permitido. Sin parallax, sin efectos de tipo máquina de escribir, sin loops.
- **Don't** agregar colores fuera de las paletas `primary` / `ink` / `sector` de `tailwind.config.ts` sin consenso entre Claude Code y Codex.

## 7. Soluciones por Industria (arquitectura de contenido, agregado 2026-08-12)

Nueva ruta `src/app/soluciones/[industria]/page.tsx` (+ índice `src/app/soluciones/page.tsx`): al seleccionar una industria (desde el carrusel del home `industry-tabs.tsx`, la barra "Soluciones por Industria" del header, o `/soluciones`), la persona llega a una página real por sector que agrega: descripción real de la industria (`src/content/site.ts`), los 4 servicios técnicos reales (`coreServices`, con CTA a `/contacto/{id}`), y una grilla de productos reales filtrados por categoría relevante, con link a `/productos?filtro={categoría}` para ver el catálogo completo de esa categoría.

- **Fuente de verdad única:** `Industry` en `site.ts` ganó los campos `slug` y `productCategories: ProductCategory[]`. `coreServices` (los mismos 4 servicios ya validados para el dropdown "Servicios" del header) se movió a `site.ts` como export compartido — antes vivía duplicado dentro de `navigation.tsx`.
- **Mapeo categoría→industria — decisión editorial, no dato verificado del cliente:** no existe en el proyecto ningún campo de industria en productos ni servicios (`Service.sectors` y el antiguo `Industry.featuredServices` — ahora eliminado — estaban declarados pero nunca poblados, marcados "pendiente ClickUp" desde sesiones anteriores). El mapeo usa las categorías reales de producto (`ProductCategory` en `mock-products.ts`) como puente, con juicio técnico razonable (ej. Minería → categorías "Minería"/"Fire Assay"/"Trace Elemental"; Farmacéutica → "Área farmacéutica"). **Confirmado explícitamente con el cliente antes de publicarse** (2026-08-12), pero sigue sin ser un dato verificado producto-por-producto — si Del Carpio entrega una asociación real por producto, este mapeo debe reemplazarse.
- **Cobertura verificada:** las 6 industrias devuelven productos reales (7–9 cada una, confirmado en runtime), ninguna cae en el estado vacío.
- **Gap de assets, no de código:** no existe foto ni video real para "Aguas" en `public/fotos/industrias/` ni `public/videos/industrias/`. El carrusel de video del home (`industry-tabs.tsx`) por eso solo muestra 5 de las 6 industrias — "Aguas" sí tiene página completa en `/soluciones/aguas` y entrada en el header, ambos sin depender de ese video, usando una foto de laboratorio real ya existente como header estático. Pendiente: fotografía/video real de Aguas cuando estén disponibles.
- **Se corrigieron enlaces rotos preexistentes:** tanto el carrusel del home como la barra del header apuntaban a `/servicios` genérico o a las páginas huérfanas `/servicios/[slug]` (ver Sección 5 → Navigation, taxonomía de servicios). El header además tenía una industria falsa ("LABORATORIOS", no existe en `industries`) y le faltaba "Aguas" por completo.

**Hero WebGL de /soluciones — revertido (2026-08-12):** se probó un hero WebGL (Three.js/GSAP, paleta de marca) como excepción documentada a las reglas de motion, con visto bueno del cliente. El cliente pidió revertirlo tras verlo — no le gustó el resultado. Se restauró el header de texto plano original (mismo patrón que el resto del sitio) y se removieron `three`/`gsap`/`@types/three`. No reintentar este patrón sin que el cliente lo pida explícitamente de nuevo.

**Secciones nuevas en /soluciones/alimentos — fila de diferenciadores + grilla de equipos compatibles (2026-08-17):** el cliente pidió adaptar un JSON de referencia de otra empresa ("Koira Industrial Landing Page" — hero con cita/firma, fila de 5 íconos, cards_section de 3 servicios). Se rechazó usar el JSON tal cual: traía contenido real de otra compañía (cita/firma de un tercero, servicios de Petróleo/Construcción/Automotriz que Del Carpio no ofrece) y un color fuera de paleta (`#FF5722`). Se adaptó solo la **estructura** con contenido 100% real de Del Carpio, confirmado con el cliente antes de implementar:
- **Fila de diferenciadores** (`solution-differentiators.tsx`, campo opt-in `SolutionPageConfig.showDifferentiators`): 5 ítems tomados 1:1 de `coreServices`/`metrics` en `site.ts` (Cromatografía HPLC y GC, Validación NCh-ISO 17025, Calificación IQ/OQ/PQ, Diagnóstico y soporte en sitio, Capacitación técnica) — nunca frases de marketing inventadas tipo "garantía 100%" o "precios transparentes" (ver Sección 6, Don't).
- **Grilla de equipos compatibles** (`solution-compatible-equipment.tsx`, campo opt-in `SolutionPageConfig.compatibleEquipmentSlugs`): reemplaza el layout curado de 4 productos de "Equipamiento y consumibles" solo cuando el config trae la lista. Para alimentos se auditó a mano cada producto de `mock-products.ts` cuya categoría coincide con `industry.productCategories`, incluyendo solo los que mencionan textualmente "alimentos"/"piensos"/similar en su `description`/`subtitle`/`advantages`/`tags` — no por coincidencia de categoría sola. Resultado: 11 equipos verificados (Kjeldahl K1160/K9860/K9840/K1100F, digestores SH420F/SH520/SH220F, extractores Soxhlet SOX606/SOX406, liofilizador LYO60B, mezclador tipo V). Quedaron fuera productos de la misma categoría sin mención explícita (ej. equipos de Fire Assay/minería cuyo único match era la palabra "alimentación" referida a suministro eléctrico, no a la industria).
- **Alcance deliberadamente acotado a alimentos** — ambos campos son opt-in en `solution-pages.ts`; el resto de industrias no cambia hasta que se audite su propio contenido/equipamiento de la misma forma.

## 8. Página /marcas — grilla de marcas representadas, gateada desde el home (2026-08-17)

Página nueva, deliberadamente fuera de la navegación principal: solo se llega haciendo clic en un logo de la franja de marcas del home (sección `id="marcas"` en `lab-photos.tsx`, la misma cinta/carrusel que ya existía — antes puramente decorativa, ahora clickeable). Origen: el cliente pidió adaptar el componente shadcn `logo-cloud-2` (grilla con bordes + acentos "+" en las intersecciones internas). A diferencia del componente de referencia, que traía 8 logos de otras marcas de software (Nvidia, Supabase, GitHub, etc.) con clases de dark mode y tokens `bg-background`/`bg-secondary` de shadcn, esto **sí** era un patrón estructural genérico reutilizable (no contenido de negocio de otra empresa como el caso Koira) — se adaptó con los 7 logos reales de `public/marcas/` y los tokens de color de Del Carpio; se quitó `lucide-react` en favor de `@phosphor-icons/react` (ya es la librería de íconos del proyecto) y todas las clases `dark:` (el sitio no tiene modo oscuro).

- **Fuente única de logos:** `src/content/brands.ts` — antes vivían hardcodeados dentro de `lab-photos.tsx`; ahora los usan tanto la cinta del home como la grilla de `/marcas`. Agregar/quitar/reemplazar una marca es editar un solo archivo (pedido explícito del cliente: "constantemente vamos cambiando las marcas").
- **Gate de UX, no de seguridad** (`src/lib/brands-gate.ts`): al hacer clic en un logo de la cinta se marca `sessionStorage`; `/marcas` redirige en silencio al home si ese flag no está presente. Es trivial de saltar desde devtools a propósito — el objetivo es el efecto de descubrimiento, no restringir contenido sensible. Confirmado con el cliente (vía AskUserQuestion): redirección silenciosa (no mensaje de error) + Navigation/Footer completos del sitio en `/marcas` (no una página aislada sin chrome). `robots: noindex` porque es una página intencionalmente no listada.
- **Accesibilidad de la cinta:** el carrusel triplica los 7 logos para el loop infinito; solo el primer set queda en el árbol de accesibilidad (`aria-hidden`/`tabIndex=-1` en los dos sets duplicados) para no repetir 7 links de teclado/lector de pantalla 3 veces — los duplicados visuales siguen siendo clickeables con mouse/touch.
- **Grilla adaptable, no basada en dark mode:** fondo alterno por índice se descartó porque `--panel` en este proyecto es literalmente blanco (`#FFFFFF`, igual a `bg-white`) — no genera contraste visible; se dejó fondo blanco uniforme + borde, consistente con el sistema de cards ya documentado (Sección 5). Los acentos "+" se calculan por índice/columna (no a mano por logo como el original) y se renderizan en un overlay separado superpuesto sobre toda la grilla — necesario porque, al ser todas las celdas `position: relative`, la celda de la fila siguiente pinta encima de cualquier "+" posicionado dentro de la celda de la fila anterior. Los acentos solo se calculan para el layout de 4 columnas de escritorio y se ocultan en mobile (2 columnas) — decisión de simplicidad, no limitación técnica.
- **Reparación incidental:** el footer ya tenía un link a `/#marcas` que apuntaba a una sección inexistente (nunca se había construido `id="marcas"`). Quedó resuelto como efecto de este trabajo.

## 9. Secciones técnicas nuevas en /soluciones/[industria]: métodos, aplicaciones, FAQ, testimonio, siguiente paso (2026-08-17)

Origen: el usuario pidió recomendaciones de contenido en química analítica para que las páginas de industria no se sintieran vacías ni genéricas, y luego pidió aplicarlas en las 6 páginas, "que pase por alguna skill" y con "algún complemento para no repetir patrones repetitivos". Se corrió `/impeccable shape` (register `brand`); dado que el sistema de diseño ya está muy comprometido (ver Secciones 1–6), se confirmó con el usuario (vía AskUserQuestion) que la diferenciación entre las 6 industrias vendría del **contenido real**, no de color o layout decorativo nuevo — consistente con "Evidencia sobre declaración" y "Sobriedad como credibilidad".

- **Bug encontrado y corregido antes de agregar nada:** la sección "Contexto Industrial" de `solution-editorial-page.tsx` tenía el eyebrow, el titular y la foto **hardcodeados para alimentos** ("...la inocuidad alimentaria", foto de análisis microbiológico) sin condicional por industria — se mostraba igual, y textualmente incorrecto, en las otras 5 páginas (confirmado con `curl` contra `/soluciones/mineria` antes de tocar código). Se reemplazó por un mapa `industryContext` (eyebrow + titular + foto) por `industry.slug`, con titulares derivados 1:1 de `industry.detail` (sin frases nuevas) y fotos reales ya existentes en `public/fotos/industrias/` (mismo mapeo que ya usan `soluciones/page.tsx` e `industry-tabs.tsx`, sin fuente única todavía — pendiente si se quiere centralizar en site.ts).
- **`src/content/solution-content.ts` (nuevo):** por industria — tabla de métodos (técnica/aplicación/norma), 2 casos de aplicación, FAQ (4 preguntas compartidas + 1 específica) y una intro de guía de selección. Todo derivado de `industry.detail`, `process`/`coreServices` en site.ts y las descripciones reales ya auditadas de `compatibleEquipmentSlugs` (ver Sección 7) — nunca cifras de LOD/LOQ, plazos de entrega ni resultados de cliente no verificados (confirmado con el usuario antes de redactar). Dos casos de aplicación (minería, alimentos) reutilizan `labProjects` de site.ts, contenido real ya escrito que no se usaba en ninguna página.
- **`solution-methods.tsx`:** tabla HTML real (no cards) — refuerza el north star "Informe Técnico Chileno" y es el formato más rápido de escanear para confirmar técnica/matriz/norma.
- **`solution-application-cases.tsx`:** 2 bloques editoriales con un divisor (`border-l`), no cards con borde propio — evita el patrón de grilla de cards idénticas.
- **`solution-faq.tsx` + `src/components/ui/accordion.tsx` (nuevo primitivo):** Accordion sobre `@radix-ui/react-accordion` (dependencia ya instalada, sin uso hasta ahora). Estilo plano con la misma lista numerada ya usada en "Servicios aplicables" en vez de un componente "acordeón con card" genérico. Keyframes `accordion-down`/`accordion-up` agregados a `tailwind.config.ts`; el `prefers-reduced-motion` global de `globals.css` ya cubre esta animación sin trabajo adicional.
- **`solution-testimonial.tsx`:** cita a página completa, sin marquee ni card — tercer tratamiento visual distinto de testimonios en el sitio (marquee 1 fila en home, marquee 2 filas en /nosotros, cita editorial aquí), que es el "complemento" pedido para no repetir el mismo patrón en más de un lugar. Filtra `testimonials` (`content/testimonials.ts`) por el nuevo campo `industrySlugs` — un testimonio puede listar más de una industria solo cuando su propio texto lo respalda (el testimonio de "Sector Ambiental" menciona literalmente "monitoreo de aguas", así que aplica también a `aguas`, la única industria sin testimonio dedicado). Si una industria no tiene match, la sección no se renderiza — hueco honesto en vez de forzar una cita que no aplica.
- **Router "¿Qué necesita hoy?" (3 pasos, inline en `solution-editorial-page.tsx`):** enlaza a las rutas reales `/contacto/cotizar`, `/contacto/proyectos`, `/contacto/diagnostico` (no al enum `tipoConsulta` del schema, que usa slugs distintos — ver `contact-schema.ts` vs `contacto/[tipo]/page.tsx`). Reutiliza la misma lista numerada de "Servicios aplicables" a propósito, en vez de 3 botones con el mismo peso visual, para no violar el principio de PRODUCT.md "una acción por sección, no diluir CTAs" — sigue habiendo un único CTA primario (la banda final), y este router es una ayuda de pre-clasificación, no una segunda acción compitiendo.
- **Orden final de la página:** Hero → Diferenciadores → Contexto Industrial (corregido) → Métodos y normativa + Aplicaciones típicas (nuevo) → Servicios aplicables → Equipamiento y consumibles (+ intro de guía de selección) → Testimonio filtrado (nuevo) → FAQ (nuevo) → Siguiente paso (nuevo) → Banda CTA final.

## 10. Ritmo de fondos + sección ancla oscura en /soluciones/[industria] — feedback directo del cliente sobre la Sección 9 (2026-08-17)

El cliente vio la Sección 9 recién construida y dio feedback directo: "lo veo todo muy blanco, muy sólido y sin diferenciar una sección con la otra", pidiendo más diferenciación visual real entre las 6 industrias — lo contrario de lo que se había confirmado horas antes en la Sección 9 (diferenciar solo por contenido). Se corrió `/impeccable bolder` sobre `src/components/solutions/`.

- **Causa técnica del problema, no solo percepción:** `--panel` en `globals.css` es literalmente `#ffffff` (idéntico a blanco puro) y `--background` es `#f4f4f4` (4% más oscuro, imperceptible) — ya se había documentado esta misma limitación en la Sección 8 (`/marcas`) y se había evitado ahí. El template compartido tenía 6-7 secciones consecutivas todas en `bg-white/70` o equivalente, con solo un borde de 1px entre ellas.
- **Design-System Lock (regla de la skill `bolder`):** antes de tocar color, se verificó que el sistema solo tiene 3 colores de marca reales (terracota/verde/amarillo) y que el terracota es exclusivamente color de acción por regla ya documentada — no hay margen para dar 6 colores de sector distintos sin salir de paleta. Se confirmó con el cliente (vía AskUserQuestion): **no** agregar tintes nuevos derivados de los 3 colores de marca; usar solo lo que ya existe (amarillo=alimentos, verde=aguas/ambiental, y el gris `secondary` — ya en el sistema, sin uso real hasta ahora — para minería/farmacéutica/academia-id, que nunca tuvieron color de sector). Cero colores nuevos en `tailwind.config.ts`.
- **Ritmo de fondos (sin tokens nuevos):** se alternan `bg-white`, `bg-[var(--secondary)]/5` (lavado gris-azulado sutil, la única superficie clara con contraste real distinto de blanco) y `bg-[var(--nav-bg)]` (el tono oscuro ya usado en el hero dark y la banda CTA final). Orden resultante: lavado (Contexto Industrial) → **oscuro** (Métodos, nuevo ancla) → blanco (Aplicaciones típicas, separada de Métodos en su propia sección — antes vivían juntas bajo el mismo eyebrow) → lavado (Servicios) → blanco (Equipamiento) → lavado (Testimonio, antes usaba `var(--panel)` = blanco, sin contraste real) → blanco (FAQ) → lavado (Siguiente paso) → **oscuro** (CTA final). Dos anclas oscuras a modo de paréntesis alrededor del contenido central.
- **"Métodos y normativa" como ancla:** única sección con fondo `--nav-bg` fuera del hero/CTA — funciona como ficha técnica de alto contraste, el momento memorable de la página (criterio de `bolder.md`: "pick one thing the viewer should remember"). Se corrigió un fallo de contraste real detectado al construirla: las etiquetas de columna en `text-white/55` (~2.5:1) y el cuerpo en `text-white/70` (~3.9:1) no llegaban al mínimo 4.5:1 exigido por el propio DESIGN.md — se subieron a `text-white/90` y `text-white/80` respectivamente (verificado con cálculo de contraste WCAG, ~6.5:1 y ~5.6:1).
- **Acento decorativo por industria** (`industryAccent` en `solution-editorial-page.tsx`): en esta iteración vivía como un punto de color repetido junto a cada técnica de la tabla y cada caso de aplicación — **revisado en la Sección 11** tras feedback del cliente, ver abajo. Nunca como color de texto corrido ni como color de acción — sigue habiendo un solo terracota interactivo en toda la página, sin excepción, por la "Regla de la Voz Única" ya documentada.
- **Eyebrows recortados:** se quitó el eyebrow repetido de "Métodos y normativa" (ya tiene el filete de color + fondo oscuro como marca suficiente) y de "Siguiente paso" — reduce la cadencia de "eyebrow terracota + h2" idéntica en 5+ secciones seguidas, que la skill `impeccable` marca como scaffold de IA cuando se repite en cada sección.

## 11. Reemplazo de íconos de librería y puntos decorativos genéricos (2026-08-17)

El cliente dio feedback directo (actuando como "experto en diseño web"): pidió reemplazar "símbolos o cosas genéricas... círculos o iconos genéricos de plantillas" por diseño con identidad propia, explícitamente pidiendo usar `impeccable` "y otras taste skills". Se corrió `/impeccable delight` sobre `src/components/solutions/`.

- **`solution-differentiators.tsx` — 5 íconos Phosphor (Flask, SealCheck, Gauge, MagnifyingGlass, GraduationCap) sobre cada etiqueta:** coincidía literalmente con el ban de la skill ("large rounded-corner icons above every heading, screams template"). Se reemplazó por el array `metrics` de `site.ts` — contenido real ya redactado y aprobado (HPLC · GC / NCh · ISO / 6 sectores / IQ/OQ/PQ con su label descriptivo) que **no se usaba en ninguna página** — en un tratamiento tipográfico "valor grande + etiqueta" (sin ícono), igual de riguroso con la voz "Informe Técnico Chileno" y cero dependencia de librería de íconos para este componente.
- **Puntos de color repetidos por fila** en `solution-methods.tsx` y `solution-application-cases.tsx` (agregados en la Sección 10, hace unas horas): se quitaron por completo. Motivo real, no solo estético: dentro de una misma industria el color es idéntico en las 17 filas de la tabla (o en las 2 tarjetas de aplicación) — repetir el mismo punto de color muchas veces no comunicaba información nueva fila a fila, solo decoraba, que es exactamente el patrón de "colored status dot" que se ve en cualquier dashboard genérico.
- **Barra redondeada decorativa** junto al heading de "Métodos y normativa": reemplazada por una marca única por página — un rombo (`rotate-45`, no círculo) del color de acento con anillo blanco propio (visible tanto sobre el amarillo claro como sobre el verde/gris más oscuros, verificado con cálculo de contraste — ninguno de los 3 acentos por sí solo tenía suficiente contraste contra `--nav-bg` para funcionar como mancha de color sin el anillo) junto al **nombre real de la industria** en mono uppercase — funciona como una marca de clasificación de informe técnico (la ficha dice a qué industria pertenece), no como decoración pura. Es la única aparición del acento por industria en toda la página: una marca segura y con significado en vez de muchas repetidas sin él.
- **Qué NO se tocó a propósito:** flechas (`ArrowRight`/`ArrowLeft`) y el `CaretDown` del accordion — son afordancias funcionales (navegación, expandir/colapsar), no decoración de plantilla, y ya son el lenguaje de interacción establecido en todo el sitio (no solo en `/soluciones`). El componente `metrics-section.tsx` del home (íconos Phosphor en círculos con blur, mismo patrón "ícono sobre métrica") queda fuera de alcance — el cliente pidió explícitamente las páginas de industria, tocar el home es un cambio de blast radius mayor y no se pidió.

## 12. Pase minimalista: se retira todo el "sobretexto" y las marcas decorativas restantes (2026-08-17)

El cliente rechazó la traza de cromatograma de la iteración anterior ("tampoco no me gustó") y pidió explícitamente: quitar lo que se acababa de construir, guiarse por referencias de peso ("las grandes competencias") en vez de inventar un efecto nuevo, y volver a algo minimalista — "saca el sobretexto y las cosas genéricas". Se revirtieron los dos commits de la traza de cromatograma (`git revert`, sin perder historial) antes de empezar de nuevo.

- **Cero eyebrows en toda la página** (antes había 6: hero, Contexto Industrial, Métodos, Servicios, Equipamiento, FAQ, banda CTA final — ya se habían quitado 2 en la Sección 10). Donde el eyebrow llevaba información real que no estaba en ningún otro lado (ej. "Equipamiento y consumibles", "Preguntas frecuentes"), se fusionó directamente en el `<h2>` en vez de borrarla — nada de contenido se perdió, solo el patrón visual de etiqueta-chica-sobre-título repetido en cada sección. Donde el eyebrow era puramente decorativo o idéntico en las 6 páginas (el hero decía literalmente "Solución por industria" en las 6 industrias, cero valor informativo), se eliminó sin reemplazo.
- **Se retiró la marca de rombo + nombre de industria** de la sección "Métodos y normativa" (agregada hace unas horas en la Sección 11 como reemplazo de los puntos genéricos) — el nombre de la industria ya está en el breadcrumb, el `<title>` de la página y el hero; repetirlo una tercera vez con una forma decorativa no pasó el filtro de minimalismo aunque tuviera una justificación razonada. El campo `industryAccent` (color por industria) queda sin uso en este archivo tras esto — se retiró del código en vez de dejarlo muerto.
- **Se corrigieron dos violaciones reales de la Regla Plana** (`box-shadow` en reposo, prohibido en DESIGN.md Sección 4) que llevaban tiempo en el código de la sección "Contexto Industrial": `shadow-xl`/`shadow-lg` en los dos paneles de foto — no estaban relacionados con ningún pedido anterior del cliente, eran deriva del código heredado de la sesión que construyó esa sección para alimentos.
- **Qué se mantuvo:** los índices numerados `01/02/03` de las listas de "Servicios aplicables" y "Siguiente paso" — no son el patrón de eyebrow-numerado que prohíbe la skill (`01 · About / 02 · Process`), son el número de fila de una lista real de enlaces, cumplen función de orden dentro de una sola lista. El ritmo de fondos (blanco / lavado / oscuro) y la sección ancla oscura de Métodos de la Sección 10 tampoco se tocaron — el pedido fue específicamente sobre texto y marcas decorativas, no sobre la estructura de color de la página.

## 13. Se fusiona la banda CTA final con "¿Qué necesita hoy?" (2026-08-17)

El cliente marcó con una captura (flechas y recuadro rojo) que la banda final ("Cuéntenos qué necesita analizar." + foto de fondo + 2 botones) quedaba pegada justo debajo de "¿Qué necesita hoy?" — dos secciones de cierre consecutivas con el mismo propósito. Pidió sacar la banda de abajo y usar su misma foto (`/soluciones/cta-soluciones-bg.jpg`) en la sección de arriba.

- Se eliminó la sección de banda CTA completa (heading, párrafo y los 2 botones "Solicitar evaluación técnica" / "Ver catálogo").
- La foto pasó a ser el fondo de "¿Qué necesita hoy?", con el mismo tratamiento de overlay que ya tenía (gradiente sobre `#4A5560`, ligeramente más opaco para mantener el contraste con menos texto encima que antes). Los textos y bordes de la lista de 3 pasos cambiaron de la paleta clara (`--foreground`/`--muted`/`--border`) a blanco/blanco translúcido, mismo patrón ya usado en la sección ancla oscura de Métodos (Sección 10).
- El terracota de los índices `01/02/03` y del ícono de flecha se mantuvo igual — sigue siendo el único color de acción, ahora simplemente sobre un fondo oscuro en vez de uno claro.
- Página termina ahora en esta sección fusionada, directo a Footer — un cierre en vez de dos.

## 14. Excepción de motion: parallax interno del blueprint de Proyectos (2026-09-16)

Por aclaración directa del cliente, `TeamHighlightBanner` es la única excepción del home a la regla general que limita el parallax. El movimiento pertenece exclusivamente al plano técnico: la sección completa sigue el flujo normal de la página y nunca se fija al viewport.

- **Banda en flujo normal:** el bloque visible mide entre 360 y 400 px según el viewport, con 380 px desde `lg`. No existe altura auxiliar, recorrido vacío, `position: sticky` ni compensación bajo la navegación.
- **Encuadre y legibilidad:** desde `sm`, el fondo usa el plano atmosférico entregado por el cliente, con `object-fit: contain` y anclaje derecho dentro de un lienzo vertical de 140 %, para conservar las cotas, la retícula y el mobiliario completos. En móvil conserva `object-fit: cover`. El asset de referencia entregado por el cliente no contiene texto integrado; el título HTML conserva una sola capa de lectura. La máscara negro→transparente mantiene la lectura sin corte vertical visible.
- **Movimiento interno ligado al scroll:** mientras la propia banda atraviesa el viewport, el progreso controla exclusivamente el `translateY` de la imagen, desde arriba hacia abajo, con recorrido perceptible de -14 % a 14 %. El contenedor, el texto y el degradado no se transforman. No existe paneo horizontal, zoom, loops, springs, rebotes ni animaciones temporizadas autónomas.
- **Movimiento reducido:** `prefers-reduced-motion` deja la imagen estática sin alterar la altura ni el flujo de la sección.
## 15. Cabecera sin imagen de Servicios (2026-09-22)

Por instrucción directa del cliente, la cabecera de `/servicios` deja de usar fotografía y conserva únicamente el título `Nuestros servicios.`.

- **Composición:** franja de capítulo blanca, compacta y alineada al mismo contenedor `max-w-6xl` de la grilla de servicios. El título se apoya al borde inferior izquierdo; no incluye bajada, CTA, inventario de áreas ni decoración adicional.
- **Jerarquía:** `#101820` en el título sobre blanco; un borde inferior de 1 px conecta el capítulo con la grilla sin crear una superficie gris.
- **Ritmo:** la cabecera pasa de 224/256/288 px según el viewport y la grilla inicia con 48/64 px de separación, eliminando el vacío ceremonial anterior.
- **Acceso:** el título carga visible; no usa `Reveal` ni una animación que pueda ocultar el único contenido de la sección.

## 16. Tarjetas de síntesis para Minería (2026-09-28)

Por solicitud directa del cliente, `/soluciones/mineria` presentó inicialmente «Qué resolvemos» y «Aplicaciones típicas» como tarjetas breves del mismo lenguaje visual que «Qué incluye un proyecto completo» en `/proyectos`: superficies claras, bordes discretos, títulos legibles y sin ornamentación adicional. La primera sección mostró cuatro relaciones entre problema, técnica y resultado; la segunda resumió los dos escenarios publicados. La redacción se derivó únicamente de `solutionContent.mineria`, sin incorporar capacidades o resultados nuevos. Esta versión inicial fue reemplazada por la síntesis para las seis industrias descrita en la sección 17.

## 17. Síntesis única por industria con equipos (2026-09-28)

El cliente pidió extender la síntesis a las seis industrias y retirar las secciones que repiten su contenido. Cada ficha conserva su hero y un único cierre de contacto. Entre ambos se presenta una sola sección sectorial: tarjetas breves de problemas/resultados con su técnica, dos aplicaciones concretas en formato editorial y el índice de todos los equipos que ya estaban asociados mediante `compatibleEquipmentSlugs`. La asociación sigue siendo por industria; no se atribuye un equipo a un método particular sin evidencia.

La sección elimina de la página las bandas separadas de diferenciadores, contexto fotográfico repetido, tabla de métodos, aplicaciones extensas, capacidades vacías, grilla de equipos de gran formato y FAQ genérica. Las preguntas y el texto técnico original permanecen en el contenido fuente para trazabilidad. Los equipos se muestran como enlaces compactos con imagen y nombre, sin ocultar los adicionales de Minería ni inventar compatibilidades nuevas. El diseño usa Manrope/Inter, la paleta vigente, superficies planas, foco visible y la animación de entrada existente con respeto a movimiento reducido; evita iconos decorativos y grillas de tarjetas idénticas.

## 18. Explorador de equipos por industria (2026-09-28)

La referencia visual del cliente propone una navegación de categorías, modelos y vista previa. Se adapta únicamente al bloque «Equipos y consumibles» de la sección sectorial, sin convertirlo en menú global ni alterar las tarjetas de métodos o los casos de aplicación. En escritorio, una superficie plana de tres zonas mantiene las categorías a la izquierda, los enlaces a las fichas en el centro y una sola imagen del equipo enfocado a la derecha. La categoría activa tiene un indicador terracota discreto; las listas usan divisores finos y nombres legibles, sin tarjetas individuales repetidas.

Las categorías y modelos provienen exclusivamente de los productos ya asociados a cada industria mediante `compatibleEquipmentSlugs`; no se inventa una relación entre un modelo y una técnica específica. Cambiar de categoría muestra sus modelos y restablece la vista previa al primero. Pasar el cursor o enfocar un enlace actualiza la imagen; el enlace lleva a la ficha existente. En móvil, las categorías se seleccionan con botones de ancho táctil y la lista incorpora miniaturas, mientras se omite el panel de vista previa para no duplicar contenido. La selección funciona con teclado y tacto, conserva foco visible y muestra el recuento de referencias sin esconder modelos.

## 19. Mega-menú de catálogo en la barra sectorial (2026-09-28)

Christofer aprobó la Fase 1 documentada en `docs/propuesta-mega-menu-navegacion-2026-09-28.md`. La barra plana bajo la navegación principal pasa a ser una entrada de siete ámbitos: Catálogo completo y las seis industrias. El panel de escritorio conserva tres niveles: ámbito, categorías primarias con fichas en ese ámbito y, dentro de la categoría, marcas existentes a la izquierda y enlaces reales a productos a la derecha. El ámbito ofrece un enlace independiente a `/productos` o a la página de industria correspondiente. Cuando una categoría tiene una sola marca, se compacta la columna de marca y se da prioridad a los productos. La fila de doce categorías del catálogo completo se desplaza horizontalmente sin crear grupos editoriales nuevos.

El menú usa únicamente `product.category`, `detail.brand` y `product.name` de `mockProducts` y las listas auditadas de `solutionPages`; los siete ámbitos incluyen las 112 fichas del catálogo completo y las asociaciones sectoriales existentes, sin inferir compatibilidad adicional. Solo se pasa a la cabecera un árbol liviano de etiquetas, recuentos y rutas, derivado en el servidor del catálogo vigente; no se incorpora la ficha técnica completa al JavaScript del navegador. El desplegable actual «Productos» se conserva como acceso rápido hasta evaluar ambos patrones en uso.

En móvil, el panel se colapsa en acordeones progresivos de ámbito → categoría → marca → fichas dentro del drawer actual, con enlaces directos a `/productos` y `/soluciones/[industria]`. El menú se opera por toque y teclado, con `aria-expanded`/`aria-pressed` según el control, foco visible, Escape para cerrar el panel de escritorio, blancos táctiles de al menos 44 px y cierre al navegar. La superficie es blanca, con divisores sobrios, tinta `#4A5560`, Manrope para los títulos e Inter para controles y texto, y terracota `#D6532B` exclusivamente para estados activos y enlaces. No se agregan gradientes, glassmorphism ni movimiento decorativo.

### Ajuste de simplificación (2026-09-29)

Por solicitud de Christofer, la barra sectorial muestra solo las seis industrias; el catálogo general sigue accesible desde «Productos» en la navegación principal. Una referencia visual posterior precisó la jerarquía de escritorio: industria activa en la barra, categorías pertinentes en una segunda fila horizontal y, debajo, marcas a la izquierda y modelos de la marca elegida a la derecha. Si una categoría contiene una sola marca, se omite la columna redundante y los modelos ocupan el ancho disponible. Se eliminaron recuentos y encabezados repetidos; el enlace a la página de industria permanece visible. En móvil se conserva el acceso por industria y categoría, sin recuentos ni paso intermedio de marca. Las asociaciones y rutas siguen derivadas del catálogo y de `compatibleEquipmentSlugs`, sin inventar subcategorías.

## 20. Burbuja teaser del widget de WhatsApp (2026-10-19)

Se completó en `whatsapp-widget.tsx` una función que había quedado a medias en `feature/whatsapp-fallback-contacto` (constantes y estado ya existían, sin lógica ni render): una burbuja tipo globo de conversación que invita a escribir por WhatsApp antes de que la persona abra el widget.

- **Disparo único por visitante:** aparece 1,8 s después de montar el widget, solo si `localStorage["dc-whatsapp-teaser-seen"]` no está en `"1"`. Se marca como vista — y no vuelve a aparecer en visitas futuras del mismo navegador — al cerrarla con la X, al hacer clic en ella (lo que también abre el chat) o tras 9 s sin interacción (autoocultado). Abrir el widget por el botón flotante, sin haber visto el teaser, también lo cancela para esa sesión sin escribir el flag todavía.
- **Forma (revisada 2026-10-19, misma sesión — ver `.agent-log/sessions.md`):** la primera versión posicionaba la burbuja arriba del botón, con ícono de WhatsApp interno y copy «¿Tienes una consulta técnica? Escríbenos por WhatsApp.». Christofer aportó una referencia visual de un widget de WhatsApp genérico (burbuja a la izquierda del botón, sin ícono interno, texto «¿Necesitas ayuda? Habla con nosotros») y pidió usarla como spec. Versión vigente: el contenedor del widget es ahora `flex items-center justify-end gap-3` (antes el botón era el único hijo en flujo normal y la burbuja usaba `position: absolute`), con la burbuja como hermano en flujo normal a la izquierda del botón, centrada verticalmente con él. Tarjeta blanca con borde y sombra consistentes con el panel del chat (`var(--radius-card)`, mismas sombras), sin ícono interno, con una «colita» de 10×10 px rotada 45° en el borde derecho (apuntando al botón) y el texto «¿Necesitas ayuda? Habla con nosotros». Botón de cierre independiente en la esquina superior derecha de la tarjeta (mismo patrón que el header del panel de chat), nunca anidado dentro del botón principal.
- **Motion:** mismo `AnimatePresence` + easing (`[0.23, 1, 0.32, 1]`, 0.2 s) que el panel de chat; la entrada/salida ahora anima en `x` (desliza desde la derecha, hacia el botón) en vez de `y`, acorde a la nueva posición lateral. Con `prefers-reduced-motion` solo cambia opacidad, sin traslado ni escala.
- Verificado con Playwright contra el servidor de desarrollo (viewport mobile 420px): aparición a los ~2,3 s en la posición lateral correcta, clic abre el diálogo del chat y oculta el teaser, botón de cierre lo descarta, y una vez marcado como visto no reaparece tras recargar la página.

## 21. Botón "Consultar con un ejecutivo" en fichas sin compra web (2026-11-25)

**Contexto.** Las fichas con `detail.webOrderable === false` (hoy 10 visibles, todas Thermo: vanquish-core/duo/flex/horizon, dionex-integrion/inuvion/ase-350/autotrace-280, isq7610, tsq-9610; thermo-icap-tqe es borrador y redirige) reemplazan los botones de cotización por un recuadro informativo sin ninguna acción. Ventas (Nathaly) confirmó que quiere recibir esas consultas. La frase fija "No se ofrece cotización ni pedido web desde esta ficha." contradecía los textos de producto, que dicen "se define al cotizar". La regla "sin pedido web" se mantiene; lo que cambia es que ya no cierra la vía de consulta.

**Alcance.** Solo `src/app/productos/[slug]/page.tsx`. No tocar `mock-products.ts` ni datos. No cambiar ninguna ficha con `webOrderable` distinto de `false`.

**Especificación para Codex.**
1. **Hero** (aside de `availabilityNotice`, ~líneas 2358-2369): conservar título y texto del producto; agregar debajo un botón "Consultar con un ejecutivo".
2. **Banda CTA final** (aside, ~líneas 2700-2711): reemplazar la frase fija por "Sin compra web directa: un ejecutivo define la configuración contigo." y agregar el mismo botón.
3. **Destino único** en ambos: `/contacto/cotizar?producto=<slug ?? id>&accion=asesoria&from=<encodeURIComponent("/productos/<slug ?? id>")>`. Es el mismo template que ya usa el botón "Asesoría" (~línea 2730; hoy está inline, no hay helper compartido). Si se extrae un helper, debe usarlo también ese botón sin cambiar su salida. `accion=asesoria` ya es un valor válido de la lista cerrada `LEAD_FORM_SOURCES` (`src/lib/analytics.ts:36`) y el formulario lo mapea a `tipoSolicitud = "asesoria-tecnica"`; no se requiere código nuevo en el formulario.
4. **"Solicitar información" no cambia:** el bloque "Ficha técnica en preparación" (sección sin ficha técnica, ~línea 2646) mantiene su botón "Solicitar información" con `accion=ficha` en todas las fichas, incluidas las de `webOrderable === false`: ahí el visitante pide la ficha técnica, no asesoría. Solo los botones nuevos "Consultar con un ejecutivo" del hero y la banda final usan `accion=asesoria`. En esas fichas pueden coexistir ambos tipos de botón porque cumplen propósitos distintos.
5. **Mantener** `webOrderable: false` y la omisión de `offers` en el JSON-LD (~líneas 2754-2766).
6. **Estilo.** Hero: botón de acción terracota `#D6532B` con el mismo estilo del botón "Cotizar y Asesorar" de fichas normales. Banda final: mismo estilo que el botón "Asesoría" (secundario translúcido sobre `#4A5560`), sin colores nuevos. Área táctil ≥ 44 px de alto, foco visible con el anillo ya usado por `Button`, sin motion nuevo.

**Verificación requerida.**
- `tsc` y build pasan; `check:fichas-tablas` sin hallazgos; `check:responsive` no peor que 747.
- En local, las 10 fichas muestran el botón en hero y banda con `producto=<slug>&accion=asesoria`.
- Una ficha normal (p. ej. `distek-olera`) no cambia.
- `/contacto/cotizar?producto=thermo-vanquish-flex&accion=asesoria` precarga el equipo y el evento `generate_lead` envía `form_source: "asesoria"`.

## 22. Ampliar diagramas de proceso Hyperpurex (2026-11-25)

**Contexto.** Los diagramas del fabricante de las fichas Hyperpurex (su-smart, fe-eminente, eue, lu-discovery, x-flagship, fx-flagship) se muestran en una tarjeta de ~364 px de ancho en desktop y ~342 px en móvil; las leyendas no se leen. Especificación aprobada por Christofer.

**Comportamiento.** Clic, toque o Enter sobre el diagrama abre un diálogo modal con la imagen ampliada.
- Reutiliza Radix Dialog con el mismo overlay, borde y botón de cerrar que `TestimonialDialog` (componente delgado `ImageZoomDialog`), sin colores ni animaciones nuevas.
- Imagen hasta 95vw / 90vh. En <640 px la imagen mantiene 900 px de ancho y el contenedor hace scroll horizontal (no se reduce).
- Botón "Cerrar" ≥ 44 px; cierra también con Esc y clic fuera. Foco atrapado dentro del diálogo y devuelto al elemento que lo abrió.
- Botón visible "Ampliar diagrama" bajo la imagen (variante `secondary` de `Button`, ≥ 44 px) para no depender de adivinar el clic. Alt del diálogo = alt de la imagen.
- Se aplica a las imágenes descriptivas cuyo alt empieza con "Diagrama del fabricante" (los seis diagramas); no cambia ninguna otra imagen ni video de ficha.

**Nota.** Desde 1024 px el sitio aplica `zoom: 0.9` global, por lo que un control de 44 px CSS mide ~40 px en pantalla de escritorio; en móvil/tablet (zoom 1) mide 44 px.

**Verificación.** `tsc` y build; `check:responsive` no peor que 747; diálogo a 390 y 1440 px en dos fichas; navegación solo con teclado.

## 23. Familia Milestone ETHOS: EASY, UP y LEAN (2026-11-26)

**Contexto.** La ficha ETHOS UP describía las tres terminales de la plataforma y no había dónde comparar los modelos. Plan aprobado por Christofer. El modelo Plus no se ofrece: el sitio no menciona Plus ni MAIA.

**Fuentes.** CAT448EN-002 (ETHOS), CAT450EN-002 (ETHOS LEAN), fichas técnicas ETHOS LEAN y ETHOS UP REV. 02/2026 y ETHOS EASY REV. 01/2025. Los datos de la familia viven en `src/content/milestone-ethos.ts`.

**Ruta.** `/productos/milestone-ethos`, estática, sin entrada en `mockProducts`. Va en sitemap y buscador. Las tres fichas conservan su slug y enlazan a la familia desde el hero.

**Tarjeta en el catálogo.** En el listado de `/productos` (tarjetas, contadores y lista lateral por categoría) EASY, UP y LEAN se muestran como una sola tarjeta de familia que abre `/productos/milestone-ethos`. ETHOS X, X 2.0 y XL siguen aparte. Las tres fichas siguen publicadas, en el sitemap y en el buscador global.
- Título y descripción: `ethosFamily.name` ("Milestone ETHOS", el titular de la página; el `h1` es más largo) y la bajada de la página de familia. Imagen: la que la página declara como representativa (Open Graph, ETHOS UP); su franja superior es una ilustración genérica y no sirve de tarjeta. Una sola fuente: `ethosFamily` en `src/content/milestone-ethos.ts`.
- Desde el 2026-12-03, a pedido de Christofer, el título visible de esta tarjeta es "Milestone Labstation" (reemplaza lo anterior solo para el título). La página y las rutas no cambian.
- La familia aparece en toda categoría, marca o búsqueda en que aparecería al menos uno de los tres. En "Destacados" ocupa el lugar del primero de ellos; en orden por nombre se ordena por su propio título.
- Sin casilla "Comparar": el comparador selecciona productos con especificaciones propias y no admite familias. Los tres modelos se agregan desde sus fichas.
- El colapso vive en `src/lib/catalog-entries.ts`; `catalog-order.ts` no cambia.

**Composición (revisada 2026-11-27 sobre una referencia visual aportada por Christofer).** Mismo encabezado y pie que las demás páginas de producto. Sin tarjetas con fondo ni sombra: la estructura la dan el espacio y los filetes finos (`--border`). Orden de modelos en toda la página: EASY, UP, LEAN, el de la referencia (cambiado el 2026-11-27): tarjetas, columnas de la comparativa, etiquetas en móvil, grupos de rotores, bloques de accesorios y textos que enumeran los tres. `catalog-order.ts` conserva su orden, porque el listado muestra la familia como una sola tarjeta. En orden:
1. Franja oscura del hero de las fichas (reemplaza la ilustración "Productos") con el `h1` "Milestone ETHOS: EASY, UP y LEAN".
2. Hero claro de las fichas (ver "Hero" más abajo), con los tres modelos como bloque de imagen.
3. "Comparativa técnica": tabla de 8 filas con cabecera en gris suave (`secondary` al 10 %), valores alineados a la izquierda y filetes horizontales. Bajo 768 px se apila sin scroll horizontal: cada fila muestra la característica a todo el ancho y los tres valores debajo, en tres columnas, cada uno con el nombre corto de su modelo encima (EASY, UP, LEAN; etiqueta de 11 px, Inter 600 en mayúsculas) para asociarlo sin volver arriba. La cabecera se oculta a la vista y queda para lectores de pantalla; las etiquetas son `aria-hidden`. Los roles ARIA de tabla se declaran explícitos porque cambia el `display`.
4. "Rotores de digestión": desde 768 px, rejilla de tres columnas con "ETHOS EASY y ETHOS UP" (2) y después LEAN (1), separadas por un filete vertical. Los rotores compartidos no se duplican. Cada rotor con su descripción publicada; foto a la izquierda solo cuando existe en `/public` (LEAN va solo con texto).
5. "Accesorios": tres bloques apilados y separados por filetes (común a los tres, EASY y UP, adicionales en LEAN). Desde 768 px el rótulo ocupa la primera columna y el contenido las otras dos, tras un filete vertical.
6. Cierre (cambiado el 2026-11-27): la nota de compatibilidad como texto simple bajo un filete y, a todo el ancho, el mismo banner de las fichas de producto (`ProductContactCta`, `src/components/products/product-contact-cta.tsx`), con el título "¿Listo para evaluar el Milestone ETHOS · EASY, UP y LEAN en tu laboratorio?". Botones "Cotizar" (`accion=cotizar`) y "Asesoría" (`accion=asesoria`) a `/contacto/cotizar`, con `producto=milestone-ethos` y `from=/productos/milestone-ethos`. Los cambios al componente afectan a todas las fichas.

**Hero (cambiado el 2026-11-27, pedido de Christofer).** Sigue el patrón de las fichas individuales y usa sus mismos componentes (`src/components/products/product-hero.tsx`); un cambio ahí afecta a todas las fichas. No se copian sus clases.
- Franja oscura: `h1` = `ethosFamily.title` ("Milestone ETHOS: EASY, UP y LEAN", el título ya publicado de la página, que también arma el `<title>`), sin miga de pan (como las fichas Milestone).
- Columna de texto: miga de pan de ficha (Inicio / Productos / categoría / Milestone ETHOS), kicker "Milestone · Preparación de muestras" (marca y categoría tomadas de los datos), titular "Milestone" + "ETHOS" en un solo color (sección 25), bajada `ethosFamily.lead`, botón principal "Cotizar y Asesorar" (`accion=cotizar`, mismo destino que "Cotizar" del banner de cierre) y botón secundario "Ver comparativa", ancla a la tabla: el foco pasa al título "Comparativa técnica", que queda bajo la cabecera fija.
- Bloque de imagen: EASY, UP y LEAN, cada uno con foto sobre una misma línea base, nombre, línea publicada y sus datos confirmados. Cada bloque completo es un solo enlace a la ficha; el nombre lleva subrayado terracota. Desde 640 px en tres columnas separadas por filetes verticales; bajo 640 px en tres filas (foto a la izquierda, texto a la derecha). Bajo 1280 px el hero se apila (texto arriba, modelos a todo el ancho) y desde 1280 px el bloque ocupa la columna derecha (`columnsFrom="xl"`, solo en la familia; las fichas pasan a dos columnas desde 1024 px). Con dos columnas a 1024 px las fotos quedaban de unos 100 px.
- Dato bajo cada modelo: solo la pantalla ("Pantalla 5\"" o "Pantalla 6,5\""), tomada de `ethosComparisonRows` (fila con `heroLabel`), la misma fuente de la tabla; "No indicado en ficha" se omite. Cámara SafeVIEW y conexión a balanza de UP ya van en su línea publicada y no se repiten (2026-11-27). No se agregan textos comparativos.
- El hero no lleva casilla "Comparar" ni galería con miniaturas: son de una ficha con producto propio.
- Controles de la miga de pan ≥ 44 px también con el zoom de escritorio (solo en esta página).

**Equipos del hero (cambiado el 2026-12-03, pedido de Christofer; manda sobre "Bloque de imagen", "Dato bajo cada modelo" y el uso de la línea de cada modelo en el hero).** El hero usa la grilla de las fichas (dos columnas desde 1024 px): texto a la izquierda y los tres equipos a la derecha, EASY, UP y LEAN. Fotos sin fondo `ethos-{easy,up,lean}.png` en `heroImage`; `image` sigue para la tarjeta del catálogo. Sin nombre ni línea visibles: cada enlace lleva `aria-label` "Ver ficha de Milestone …". Desde 768 px, misma altura y base; bajo 768 px, tres columnas de igual ancho bajo los botones. Sin marca de agua en esta página (`watermark` de `ProductHero` es opcional). Al pasar el cursor o recibir foco solo sube ese equipo (6 px y escala 1,04, 200 ms; nada con movimiento reducido): excepción funcional. Sin `Reveal` en el bloque.

**Línea de cada modelo** (aprobadas por Christofer; viven en `ethosModels`): EASY "Tecnología de rotor avanzada" (característica de su ficha); UP "Cámara SafeVIEW y conexión a balanza" (une los rótulos de las dos filas de la comparativa que distinguen a UP; ambos datos están en la ficha técnica REV. 02/2026); LEAN "Digestión por microondas compacta" (subtítulo de su ficha).

**Reglas de datos.** La compatibilidad cruzada de rotores y accesorios no se afirma: "se confirma al cotizar". SafeVIEW y conexión a balanza de LEAN: "No indicado en ficha". SK-10 no se lista (no figura en la REV. 02/2026 de UP).

**Rotores por modelo (revisado 2026-11-27).** Las fichas técnicas ETHOS EASY REV. 01/2025 y ETHOS UP REV. 02/2026 listan en su página 2, bajo "Pressure vessels", MAXI-44, MAXI-24 HP y SK-15: los tres figuran en ambas y ninguna asigna un rotor a un solo modelo. Se mantiene el grupo "ETHOS EASY y ETHOS UP"; separarlo requiere una fuente escrita del fabricante. La ficha EASY lista además SK-10, que la de UP no incluye y la página no publica.

**Estilo.** Manrope en títulos, Inter en el resto, paleta vigente, botón terracota. Sin motion, gradientes ni colores nuevos propios de la página: el hero hereda la entrada `Reveal` de las fichas, que respeta `prefers-reduced-motion`.

**Verificación.** `tsc` y build; `check:fichas-tablas` sin hallazgos (incluye la familia por estar en el sitemap); orden del catálogo; `check:responsive` dentro de presupuesto, con dos máximos separados que no pueden crecer: 747 targets en las rutas base y 49 en la familia (`BUDGETS` en `scripts/responsive-audit.mjs`).

**Tarea cerrada (2026-11-27).** El enlace "Productos" de 40 px a 1024 px desapareció con la miga de pan antigua; con el OK de Christofer, el máximo de la familia bajó de 50 a 49.

**Tarea aparte (pendiente).** El botón de cerrar la burbuja de WhatsApp (`aria-label="Cerrar aviso"` en `whatsapp-widget.tsx`) mide 20×20 a 320 px (`h-5 w-5`): es un target real bajo 44×44, igual que el botón de texto de la burbuja, de 36 px de alto. `check:responsive` los excluye solo del conteo de la familia, porque la burbuja aparece y se oculta por tiempo; no están resueltos. Las rutas base no tienen esa exclusión.

## 24. Adornos de Navidad 2026 en la cabecera (2026-11-30)

**Pedido.** Adornos navideños sutiles pero que se noten, solo hasta el 24 de diciembre. Maqueta sobre el sitio aprobada por Christofer el 2026-11-30, en su segunda versión (más grande). Implementa Claude Code por autorización puntual.

**Vigencia.** Desde que se publica hasta el 24-12-2026 a las 23:59:59, hora de Chile (`2026-12-25T00:00:00-03:00`). Se apagan solos, también en pestañas abiertas, sin volver a publicar. El servidor no los renderiza; los decide el reloj del visitante.

**Gorro.** Sobre la punta de la primera "A" del logo del header, con la punta caída a la izquierda. Alto de referencia: ancho igual a 0,85 veces el alto del logo. Terracota `#D6532B`, borde y pompón `#F5F5F5`. No se usa el rojo descartado en "Colors". El archivo del logo no se modifica y el footer queda igual.

**Imágenes (segunda versión, aprobada por Christofer el 2026-11-30).** Fotografías de adornos aportadas por Christofer ("DelCarpio_Adornos_Individuales"), con una lámina de referencia usada solo como guía: no se quita ni cambia contenido existente. Se les borraron restos sueltos del recorte. Viven en `public/navidad/` en WebP. Su dorado y rojo no son colores de marca: excepción temporal propia de la fotografía, que no se extiende a interfaz ni texto.

**Guirnalda.** Reemplaza a la de cuadrados de colores. En todas las páginas salvo `/contacto` y sus formularios: luces doradas (`guirnalda-luces.webp`, mosaico sin costura) bajo la cabecera, de 50 px de alto desde 768 px y 40 px bajo ese ancho.

**Guirnalda de `/contacto` (pedido de Christofer, 2026-11-30).** Allí las doradas se veían mal sobre el fondo claro. En esa ruta y, desde el 2026-12-01 a pedido de Christofer, en sus formularios (`/contacto/ventas`, `proyectos`, `otras-consultas`, `cotizar`, `mantencion`, `correctivo`, `diagnostico` y `capacitacion`; no en las páginas legales) son ampolletas rojas (`#E5262B`) y verdes (`#1FA23F`) alternadas sobre cable verde (`guirnalda-roja-verde.svg`), de 40 px desde 768 px y 32 px bajo ese ancho. Excepción temporal a la paleta, solo en este adorno.

Desde el 2026-12-03, a pedido de Christofer, `/marcas` usa también esta guirnalda roja y verde.

**Gorros de la ilustración de contacto.** Las dos personas de la franja "Póngase en contacto" de la portada llevan el mismo gorro del logo, superpuesto en SVG sobre `contacto-ayuda-1.png`, que no se modifica.

**Comportamiento.** La guirnalda solo se ve con la página arriba; al bajar se desvanece y sube, para no tapar contenido. El gorro queda siempre. Los menús desplegables se pintan encima. Ningún adorno recibe clics ni foco; las imágenes llevan `alt=""`.

**Solo en la portada.**
- Rama de pino con luces en la esquina superior izquierda, bajo la cabecera.
- Franja "Felices Fiestas" entre la portada y "Sectores que atendemos", fondo blanco `#FFFFFF`, el mismo de esa sección, para que se lean como una sola superficie (cambiado el 2026-12-01 a pedido de Christofer; el gris `#F5F5F5` anterior se veía como un bloque aparte; implementa Claude Code a su pedido). Regalo y piña llevan una sombra de apoyo en dos capas (`#4A5560` al 22 % y 16 %) para que no floten sobre el blanco. El acento de líneas de la esquina superior derecha de "Sectores que atendemos" se mantiene visible (pedido de Christofer, 2026-12-01). Título en Manrope 700, completo en `#4A5560`, sin filete superior. Texto aprobado: "Gracias por ser parte de nuestros proyectos durante este año. Les deseamos una Navidad llena de bienestar y un 2027 con nuevos desafíos y grandes logros." Sin línea dorada bajo el texto (retirada el 2026-12-01, sección 25). Composición con regalo, piña, rama con frutos, dos esferas y estrella. Bajo 1024 px se apila (texto arriba, composición abajo) y quedan regalo, piña, rama y una esfera (bajo 380 px, sin esfera: tapaba el título).
- Rama con luces, reflejada, en el borde derecho de las cifras.

**Motion.** Solo la guirnalda: pulso lento de brillo (3,2 s). Con `prefers-reduced-motion` no hay pulso ni transición.

**Fuera de alcance.** Sin nieve; sin cambios en video de portada, cifras, textos existentes, footer, favicon ni correos.

**Retiro.** Pasada la fecha no se ve nada; `src/components/seasonal/`, `public/navidad/` y sus usos en `navigation.tsx`, `page.tsx`, `metrics-section.tsx` y `contact-cta.tsx` pueden eliminarse.

## 25. Limpieza UI, primeras decisiones (2026-12-01)

**Origen.** Auditoría pedida por Christofer con una lista de patrones prohibidos. Lo no indicado aquí sigue pendiente de su aprobación.

**Páginas de detalle de servicio, eliminadas.** `/servicios/[slug]` (4 páginas) se retira a pedido de Christofer. Sus rutas redirigen con 301 a `/servicios` desde `src/proxy.ts`, salen del sitemap y del buscador global, que sigue listando los servicios de `coreServices`. El texto de `services` queda en `src/content/site.ts`. No reconstruir las páginas. Implementa Claude Code a su pedido.

**Se mantiene sin cambios (excepciones a la lista).** La página `/contacto` y la sección "Qué incluye un proyecto completo" de `/proyectos`, con sus cuatro tarjetas con ícono.

**Testimonios.** Christofer confirma que son datos reales.

**Aprobado el 2026-12-01 sobre vista previa (portada, servicios y fichas de producto).** Implementa Claude Code a pedido de Christofer. Donde contradiga una sección anterior, manda esto.

- Portada: sin la etiqueta sobre "Sectores que atendemos", sin puntos de color en los sectores, sin flechas en botones y sin el brillo difuso de la portada principal. Proyectos: desde 768 px, una foto principal a la izquierda y dos secundarias a la derecha separadas por un filete; sin cajas. Testimonios sin caja, solo filete superior; se mantienen completos. Titular "Ejecutamos laboratorios completos en terreno", en un solo color. Sin línea dorada en "Felices Fiestas". Sección de marcas en `#F5F5F5`.
- Servicios: los cuatro servicios son bloques horizontales separados por filetes (imagen y texto, apilados en móvil), sin tarjetas, íconos de verificación ni flechas. Sin etiqueta sobre el título del formulario.
- Fichas y familia ETHOS: titular en un solo color, con el modelo como última línea y sin etiqueta aparte. "Características destacadas" sin cajas, solo filetes. Los avisos y bandas de ficha técnica usan filetes arriba y abajo, sin borde lateral, punto parpadeante ni etiqueta de estado. Cierre sin "Contacto técnico". Enlace del catálogo completo sin flecha.
- Portada, servicios y fichas: fondo de página sin el resplandor naranja (`data-sin-resplandor`). El resto del sitio lo conserva.

**Sin cambios por decisión de Christofer:** `/proyectos` completo, `/contacto` y el pie de página en todo el sitio.

**Cifras.** Christofer confirma que son reales: 31 años, 20+ marcas, 400+ equipos, 200+ proyectos, 100 % de clientes satisfechos, menos de 48 h y 6+ faenas activas.

**Segunda tanda (2026-12-01).** Christofer autoriza los pendientes. Sin cambios visuales: se corrige el error de hidratación de la portada con movimiento reducido y se borran 12 archivos sin uso (`who-we-are-section`, `quote-section`, `about-mission-tabs`, `service-matrix`, `process-timeline`, `contact-form`, `home-product-feed` con `product-skeleton` y `use-infinite-scroll`, `mac-os-dock` y su demo, `brand-mesh-gradient`). `tour-scene-gallery` y `tour-scene-navigation` se conservan: `docs/design/TOUR_LABORATORIO_OCULTAR_SPEC.md` pide no borrarlos. Titulares de fichas, textos de reemplazo y cambios visuales restantes se muestran antes de aplicarse.

## 26. Limpieza UI, flechas, titulares y animaciones (2026-12-01)

Christofer aprueba la vista previa y las recomendaciones. Implementa Claude Code a su pedido. Donde contradiga una sección anterior, manda esto.

- **Flechas.** Sin flecha en "Ver todos los productos", "Ver todos los servicios", "Ver producto", "Conocer la industria", "Ver analizador" ni al pasar el cursor sobre las listas de equipos del menú, la ficha y el catálogo. Se mantienen en carruseles, paginación, listas desplegables y botones que solo tienen ícono.
- **Bordes laterales.** Sin borde en la página 404 y la de error. En el comparador, los avisos usan un filete inferior, sin fondo ni borde lateral.
- **Titulares de fichas.** 54 fichas dejan el titular por defecto "Analizador Automático" y usan dos líneas propias en `HERO_LABELS_BY_SLUG`, tomadas de su nombre y descripción. Los titulares con palabras de 13 letras o más usan 44 px entre 1024 y 1279 px; con 16 o más, 50 px desde 1280 px.
- **Textos.** Se reemplazan "sin esfuerzo" e "Impulsa la separación". Los usos técnicos de "transforma" e "impulsa" quedan.
- **Menú Productos.** Sin la etiqueta "Catálogo de productos"; "Producto destacado" queda.
- **Puntos medios.** Se quitan de botones, avisos y etiquetas de interfaz (comparador, filtro por marca, enlace de detector). Los datos y textos de ficha quedan igual.
- **Animaciones al desplazarse.** Sin animación de entrada. `Reveal` anima solo en `/proyectos` y `/contacto`; la sección de marcas se muestra quieta. El carrusel, la barra de avance y el desplazamiento del plano de laboratorios se mantienen.
- **Sin cambios:** pie de página, páginas legales, `/proyectos` y `/contacto` (salvo el menú, que es común a todo el sitio).

## 27. Rediseño de /servicios: damero y contacto (2026-12-01)

**Pedido.** Especificación aprobada por Christofer (con su corrección por Ley de diseño y sus respuestas del mismo día). Solo cambian la sección de servicios y la de contacto de `/servicios`. Implementa Claude Code a su pedido. Donde contradiga el §25 sobre `/servicios`, manda esto.

**No cambia.** El banner (`PageBanner` con `banner-servicios-20261125.jpg`: planos de equipos y "SERVICIOS" en caja redondeada, identidad de marca existente), la guirnalda de Navidad, el menú, el footer y el `h1` solo para lectores de pantalla "Nuestros servicios." (no hay título visible ni se agrega uno). La línea de cañería de la esquina superior derecha de la sección de servicios se conserva.

**Servicios.** Damero de 12 columnas con 24 px entre bloques, desde 768 px: Diagnóstico (1 a 7) y Mantención (8 a 12); Correctivo (1 a 5) y Capacitación (6 a 12). Bajo 768 px, una columna en ese mismo orden. Cada bloque es una sola pieza rectangular, sin radio, borde ni sombra: foto arriba (200 px bajo 768, 220 px de 768 a 1023, 260 px desde 1024; `object-cover`) y un pie `#4A5560` con texto blanco. El pie lleva el título (Manrope 700), el párrafo, la lista de 4 puntos con viñetas simples blancas y el enlace "Solicitar servicio" subrayado, con el mismo destino de siempre (`/contacto/diagnostico`, `mantencion`, `correctivo`, `capacitacion`). Textos sin cambios. Sin movimiento: ni aparición al desplazarse ni agrandado de foto ni cambio de color al pasar el cursor; los enlaces solo se subrayan y muestran foco visible.

**Contacto.** Fondo `--background` (`#F4F4F4`). Desde 1024 px, 5/12 de texto y 7/12 de formulario; debajo, una columna. Izquierda: H2 "¿Tiene un problema o requerimiento técnico en su laboratorio?", el texto "Contáctenos y nuestro equipo le entregará una respuesta a la brevedad." (verificado y existente) y una lista de texto plano (Teléfono, WhatsApp, Correo, Dirección) con los valores de `company` en `src/content/site.ts`, la misma fuente del footer; solo el valor es enlace (`tel:`, `wa.me`, `mailto:`). Derecha: el formulario actual sin cambios funcionales (campos, validaciones, envío, Turnstile, consentimiento, mensajes). Solo cambia el diseño: etiqueta visible sobre cada campo, sin texto de ejemplo, campos de 48 px, fondo blanco y borde de 1 px `--secondary` (`#707E83`, que da 3:1 contra el fondo; el borde `--border` no lo alcanza), sin sombra; Nombre con Empresa y Correo con Teléfono de a dos desde 1024 px; 16 px en móvil. Botón "Enviar" terracota `#D6532B`, sin ícono ni mayúsculas forzadas, a la izquierda. El aviso de éxito es texto simple, sin tarjeta. Se eliminan el bloque oscuro, su foto y las dos capas oscuras sobre ella.

**Excepciones funcionales.** Los cuatro servicios comparten estructura (foto, título y texto) por ser el mismo tipo de dato. Los íconos de éxito y de error del formulario se conservan por ser estado, no adorno.

## 28. Saludo emergente de Felices Fiestas (2026-12-11)

**Pedido.** Especificación de Christofer, implementada por Claude Code a su pedido. Componente `src/components/seasonal/navidad-popup.tsx`, montado en el layout.

**Pieza.** `public/navidad/felices-fiestas.{webm,mp4}` y su poster, 720×924, 5 s en bucle, mudo. El texto y el logo van dentro del video; no se agrega texto, título visible ni botón alrededor. Con movimiento reducido se muestra solo el poster.

**Vigencia y frecuencia.** Corte propio desde el 2026-12-28 (pedido de Christofer): hasta el 3-01-2027 a las 23:59:59, hora de Chile (`2027-01-04T00:00:00-03:00`). Los adornos del §24 siguen con su corte del 25-12. Mismo reloj del visitante que el §24. Una vez por sesión (`sessionStorage`, clave `navidad-popup-2026`), en la primera página a la que se llegue, después de `load`, de un momento libre del navegador y de la carga del poster.

**Forma (ajustada el 2026-12-11 a pedido de Christofer).** El video usa el alto disponible menos 96 px, conservando 720/924, con tope de 720 px de ancho (su tamaño nativo) y 96vw. Sin marco, radio ni sombra. Fondo sólido `rgba(0,0,0,0.7)`. La X va fuera de la pieza, sobre el fondo oscuro, encima de la esquina superior derecha: solo el ícono blanco de trazo 2 px, sin caja, con área de toque transparente de 44×44 px. Única animación: aparición de 150 ms, sin ella con movimiento reducido.

**Foco.** Al abrir va al contenedor del diálogo, sin anillo. La X muestra anillo blanco de 2 px (offset 2 px) solo al llegar con teclado.

**Cierre.** X, Escape, clic en el fondo o solo a los 45 s (`POPUP_AUTOCLOSE_MS`). El tiempo se pausa con el cursor encima, con la pestaña oculta y cuando el usuario navega con Tab (el foco automático no pausa).

**Banner de cookies.** El fondo y el popup ocupan solo el espacio sobre el banner (`--cookie-bar-offset`), que sigue respondiendo a clics y toques. Con teclado se llega a él al cerrar el popup, porque el diálogo atrapa el foco. 

**Espera por cookies (decisión de Christofer, 2026-12-11).** Si con el banner visible el video quedaría de menos de 300 px de ancho (caso de 320×568 y 844×390), el popup no aparece hasta que la persona acepte o rechace. Se vuelve a evaluar al cambiar el tamaño o girar el teléfono. La marca de sesión y los 45 s empiezan cuando el popup se muestra. Sin decisión sobre las cookies, no aparece.

**Retiro.** Junto con el resto del §24; quitar también `PopupNavidad` de `layout.tsx` y el atributo `data-cookie-banner`.
