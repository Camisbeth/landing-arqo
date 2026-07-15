/**
 * Configuración central de ARQO.
 * ----------------------------------------------------------------------------
 * Editá SOLO este archivo para actualizar los datos de contacto del estudio.
 * Los valores marcados con "TODO" deben reemplazarse por los datos reales.
 */

export const site = {
  name: "ARQO",
  legalName: "ARQO — Anteproyectos y gestiones municipales",
  tagline: "Hacemos simple lo que parece complejo.",
  description:
    "Anteproyectos y gestiones municipales en CABA. Acompañamos a estudios, desarrolladores y particulares desde la evaluación normativa hasta la aprobación de sus trámites.",
  url: "https://www.arqoestudio.com.ar",
};

export const contact = {
  email: "aarqo.estudio@gmail.com",

  // Número de WhatsApp en formato internacional, SOLO dígitos (sin +, espacios ni guiones).
  // Argentina (móvil): 54 + 9 + área + número. Cel 11 3431-0378 → 5491134310378
  // (si no funcionara, probar la variante sin 9: 541134310378)
  whatsapp: "5491134310378",

  // Link de Calendly (o similar) para agendar consultas. Vacío = se oculta.
  calendly: "",

  // Redes sociales (dejá el string vacío "" para ocultar el ícono).
  instagram: "https://instagram.com/aarqo.estudio",
  linkedin: "", // sin LinkedIn por ahora

  // Ubicación (texto libre, informativo).
  location: "Buenos Aires, Argentina",
};

/**
 * Formulario de contacto.
 * - Si pegás una "Access Key" de https://web3forms.com (gratis), el formulario
 *   enviará los mensajes directo al email del estudio.
 * - Si lo dejás vacío, el formulario funciona igual: arma el mensaje y lo abre
 *   en WhatsApp listo para enviar.
 */
export const formConfig = {
  web3formsKey: "", // TODO (opcional): pegar Access Key de web3forms.com
};

/** Mensaje pre-cargado al abrir WhatsApp desde botones del sitio. */
export const whatsappDefaultMessage =
  "¡Hola ARQO! Quería hacerles una consulta sobre un proyecto.";

export const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajamos", href: "#proceso" },
  { label: "Por qué ARQO", href: "#por-que" },
  { label: "Contacto", href: "#contacto" },
];

/** Helper para construir un link de WhatsApp con mensaje pre-cargado. */
export function waLink(message: string = whatsappDefaultMessage): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
