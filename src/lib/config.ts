/** Configuración leída de variables de entorno (ver .env.example). Un único punto de acceso. */
export const config = {
  // El ID es público (va en cada envío); la variable solo hace falta para usar otro formulario.
  formspreeId: import.meta.env.VITE_FORMSPREE_ID?.trim() || 'xyejnoqr',
  substackUrl: (import.meta.env.VITE_SUBSTACK_URL?.trim() || 'https://yaknel.substack.com').replace(
    /\/$/,
    '',
  ),
} as const
