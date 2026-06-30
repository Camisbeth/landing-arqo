# ARQO — Landing

Landing page para **ARQO**, estudio de anteproyectos y gestiones municipales en CABA.

Construida con [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com). Sitio estático, rápido y optimizado para SEO local.

## Requisitos

- Node.js 18+ (probado con Node 22)

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # genera el sitio estático en /dist
npm run preview  # previsualiza el build de producción
```

## Editar el contenido

Casi todo se edita desde dos archivos, sin tocar componentes:

- **`src/config.ts`** → datos de contacto del estudio:
  - `contact.email` — email (ya cargado).
  - `contact.whatsapp` — número de WhatsApp (formato internacional, solo dígitos, ej. `54911...`). **Reemplazar el placeholder.**
  - `contact.calendly` — link de Calendly para agendar. **Reemplazar.**
  - `contact.instagram` / `contact.linkedin` — redes (dejar `""` para ocultar).
  - `formConfig.web3formsKey` — *(opcional)* Access Key de [web3forms.com](https://web3forms.com) para recibir el formulario por email.
- **`src/data.ts`** → textos de servicios, pasos del proceso y beneficios.

## Cómo funciona el formulario de contacto

- **Sin configurar nada:** al enviar, abre WhatsApp con el mensaje pre-cargado.
- **Con `web3formsKey` cargada:** envía la consulta directo al email del estudio (gratis, sin backend).

## Deploy

Sitio 100% estático. Recomendado: [Vercel](https://vercel.com) o [Netlify](https://netlify.com).

- Build command: `npm run build`
- Output directory: `dist`

## Pendientes de marca (opcional)

- Reemplazar la composición de arcos del hero por fotografías reales de proyectos.
- Confirmar usuarios reales de Instagram/LinkedIn y dominio final.
