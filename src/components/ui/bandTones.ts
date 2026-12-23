/** Colores de bloque disponibles (paleta C001). Sobre color, texto en blanco. */
export type BandTone = 'azul' | 'verde' | 'rosa' | 'mostaza' | 'lila' | 'blanco'

/** Bloques de color: el texto va siempre en blanco. */
export const darkTones: BandTone[] = ['azul', 'verde', 'rosa', 'mostaza', 'lila']

/** Color del botón principal sobre cada bloque. */
export const bandAccent: Record<BandTone, string> = {
  azul: 'mostaza',
  verde: 'mostaza',
  rosa: 'azul',
  mostaza: 'verde',
  lila: 'azul',
  blanco: 'lila',
}
