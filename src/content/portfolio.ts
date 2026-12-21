/**
 * Proyectos de la página /portfolio. Textos copiados de yaknel.com/portfolio.
 * Edita aquí: la página solo lee estos datos.
 */
export interface PortfolioItem {
  /** Título grande de la tarjeta */
  title: string
  /** Línea pequeña en mayúsculas encima del título (lugar, editorial, proyecto…) */
  kind: string
  description: string
  href: string
  cta: string
}

export const portfolio = {
  title: 'Portfolio',
  items: [
    {
      title: 'Escritura Creativa',
      kind: 'The Poetry Project Berlin',
      description: 'Talleres semanales de escritura creativa y somática',
      href: 'https://thepoetryproject.de/workshops/spanisch',
      cta: 'Taller',
    },
    {
      title: 'Sigo Aquí',
      kind: 'Substack',
      description:
        'Escritura somática, poesía y prosa para habitar la cuerpa, el lenguaje y el tiempo.',
      href: 'https://yaknel.substack.com/',
      cta: 'Leer',
    },
    {
      title: 'I Don’t Want to Quote Anyone but Myself',
      kind: 'Futuress',
      description:
        'A lyrical resistance blooming where exile and memory intertwine, reclaiming the self in full.',
      href: 'https://futuress.org/stories/anyone-but-myself/',
      cta: 'Articulo',
    },
    {
      title: 'Bruma',
      kind: 'La niña azul editorial',
      description: 'Una novela de deseos sáficos y una pregunta abierta acerca de cómo amamos.',
      href: 'https://laninaazul.es/tienda/bruma/',
      cta: 'Libro',
    },
    {
      title: 'Shell Congress',
      kind: 'Embodying our personal magic',
      description: 'Imaginaries beyond superficial',
      href: 'https://shellcongress.com/',
      cta: 'Creative Production',
    },
    {
      title: 'Porto Design Biennale',
      kind: 'Control Wars Laboratory',
      description: 'Exploration of a new imaginary',
      href: 'https://controlwars.org/Projects',
      cta: 'Poetry Performance',
    },
    {
      title: 'Queer & Quer',
      kind: 'Ballhaus Naunynstrasse',
      description:
        'Deconstructing normativity in order to create new artistic forms of representation.',
      href: 'https://ballhausnaunynstrasse.de/play/queer__quer/',
      cta: 'Screen Writing & Performance',
    },
    {
      title: 'Lalove’s Kitchen Show',
      kind: 'Strategies of food',
      description: 'Cook Love. Eat Love',
      href: 'https://www.facebook.com/laloveskitchen',
      cta: 'Performance',
    },
    {
      title: 'La Gran Drama Tisch',
      kind: 'Three Fantasy Meals',
      description: 'A parade of culinary performances',
      href: 'https://www.youtube.com/watch?v=bVpVsZ7KR8k&t=6s',
      cta: 'Creative Production',
    },
  ] satisfies PortfolioItem[],
}
