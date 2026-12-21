/**
 * Proyectos de la página /portfolio. Textos copiados de yaknel.com/portfolio.
 * Edita aquí: la página solo lee estos datos.
 */
import type { Photo } from './photos'

/** Fotos en public/images/portfolio, las mismas del portfolio de yaknel.com. */
const img = (file: string, alt: string, position?: string): Photo => ({
  src: `/images/portfolio/${file}`,
  alt,
  position,
})

export interface PortfolioItem {
  /** Título grande de la tarjeta */
  title: string
  /** Línea pequeña en mayúsculas encima del título (lugar, editorial, proyecto…) */
  kind: string
  description: string
  href: string
  cta: string
  photo: Photo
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
      photo: img('poetry-project.jpg', 'Pintura de formas de colores alrededor de una estrella'),
    },
    {
      title: 'Sigo Aquí',
      kind: 'Substack',
      description:
        'Escritura somática, poesía y prosa para habitar la cuerpa, el lenguaje y el tiempo.',
      href: 'https://yaknel.substack.com/',
      cta: 'Leer',
      photo: img('sigo-aqui.jpg', 'Pintura de trazos rosas y naranjas sobre fondo azul'),
    },
    {
      title: 'I Don’t Want to Quote Anyone but Myself',
      kind: 'Futuress',
      description:
        'A lyrical resistance blooming where exile and memory intertwine, reclaiming the self in full.',
      href: 'https://futuress.org/stories/anyone-but-myself/',
      cta: 'Articulo',
      photo: img(
        'futuress.jpg',
        'Pintura: un árbol dentro de un círculo azul rodeado de estrellas',
      ),
    },
    {
      title: 'Bruma',
      kind: 'La niña azul editorial',
      description: 'Una novela de deseos sáficos y una pregunta abierta acerca de cómo amamos.',
      href: 'https://laninaazul.es/tienda/bruma/',
      cta: 'Libro',
      photo: img('bruma.jpg', 'Ilustración: pies descalzos en el agua'),
    },
    {
      title: 'Shell Congress',
      kind: 'Embodying our personal magic',
      description: 'Imaginaries beyond superficial',
      href: 'https://shellcongress.com/',
      cta: 'Creative Production',
      photo: img(
        'shell-congress.jpg',
        'Yaknel con la cabeza hacia atrás sobre un fondo pintado de morado',
      ),
    },
    {
      title: 'Porto Design Biennale',
      kind: 'Control Wars Laboratory',
      description: 'Exploration of a new imaginary',
      href: 'https://controlwars.org/Projects',
      cta: 'Poetry Performance',
      photo: img(
        'porto-design-biennale.jpg',
        'Performance con una tela roja frente a un edificio amarillo',
      ),
    },
    {
      title: 'Queer & Quer',
      kind: 'Ballhaus Naunynstrasse',
      description:
        'Deconstructing normativity in order to create new artistic forms of representation.',
      href: 'https://ballhausnaunynstrasse.de/play/queer__quer/',
      cta: 'Screen Writing & Performance',
      photo: img('queer-quer.jpg', 'Escena de Queer & Quer en Ballhaus Naunynstrasse'),
    },
    {
      title: 'Lalove’s Kitchen Show',
      kind: 'Strategies of food',
      description: 'Cook Love. Eat Love',
      href: 'https://www.facebook.com/laloveskitchen',
      cta: 'Performance',
      photo: img(
        'laloves-kitchen.jpg',
        'Lalove’s Kitchen Show: performance en una sala con luces de colores',
      ),
    },
    {
      title: 'La Gran Drama Tisch',
      kind: 'Three Fantasy Meals',
      description: 'A parade of culinary performances',
      href: 'https://www.youtube.com/watch?v=bVpVsZ7KR8k&t=6s',
      cta: 'Creative Production',
      photo: img('gran-drama-tisch.jpg', 'Yaknel leyendo un texto al aire libre'),
    },
  ] satisfies PortfolioItem[],
}
