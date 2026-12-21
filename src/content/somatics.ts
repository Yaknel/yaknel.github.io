/**
 * Página /somatics (yoga). Textos copiados tal cual de yaknel.com/somatics.
 * Edita aquí: la página solo lee estos datos.
 */
import type { Photo } from './photos'

/** Fotos en public/images/somatics, las mismas de yaknel.com/somatics. */
const img = (file: string, alt: string, position?: string): Photo => ({
  src: `/images/somatics/${file}`,
  alt,
  position,
})

/** Un año y lo que pasó ese año. */
export interface Year {
  year: string
  items: string[]
}

export const somatics = {
  title: 'Yoga Movement & Breathing',
  heroPhoto: img(
    'yoga-cabecera.jpg',
    'Yaknel en postura de guerrero en un aparcamiento vacío',
    '45% 50%',
  ),
  paragraphs: [
    'I’ve been practising Ashtanga Yoga, Meditation and Movement for over 15 years.',
    'I focus in the biodynamics of the body, anatomy and exploring breathing, using ourselves, our experiences & our breath as our teachers.',
    'Everyone can practise yoga. It doesn’t matter what age, shape or size you are. What unfolds on your mat offers insight into the direction of your daily life.',
    'Nothing is stable : focus on your breath : practice : each day',
  ],
  teaching: {
    title: 'Teaching',
    years: [
      { year: '2022', items: ['CRH – Amsterdam', 'Het GymLokaal – Amsterdam'] },
      {
        year: '2021',
        items: ['Control Wars – Porto Design Biennale', 'Tier – Digital Summit', 'Kenjo – Berlin'],
      },
      {
        year: '2019-2021',
        items: [
          'WeWork Berlin',
          'Stick & Stones – Europe’s largest LGBT + Job & Career Fair',
          'UNIT (Unicorns in Tech Festival) an international LGBT+ Tech Community and Network.',
          'Co- Living festival – Berlin',
        ],
      },
      {
        year: '2019',
        items: [
          'HiYoga – Berlin',
          'Yoga & Salt – Berlin',
          'Yalp Yoga Studio – Berlin',
          'PRANAYoga Studio – Rhodes',
        ],
      },
      { year: '2017', items: ['Bamboo yoga – Nottingham'] },
      { year: '2016', items: ['Ashtanga Studio – Berlin'] },
    ] as Year[],
  },
  training: {
    title: 'Training',
    years: [
      {
        year: '2022',
        items: ['John & Julia Scott – Ashtanga Vinyasa 3 days intensive – Amsterdam'],
      },
      {
        year: '2021',
        items: ['Good Body Feel Teaching Training – Full Scholarship 200h Hamilton- Canada'],
      },
      {
        year: '2020',
        items: [
          'John & Julia Scott – Transcendental Ashtanga Vinyasa intensive · Balancing Surya and Chandra Nadis – Berlin',
          'Women and Yoga: A History of Female Practitioners Yogic Studies with Ruth Westoby – London',
        ],
      },
      {
        year: '2017',
        items: [
          'Intensive month KPJAYI – Saraswathi Jois – Mysore, India',
          'Sanskrit Level 1 & 2 Laksmish · KPJAYI – Mysore, India',
        ],
      },
      {
        year: '2016',
        items: [
          'Adjustment Clinic 1st series – Nancy Gilgoff – Athens',
          '· Making Friends With Our Mind: The Psychology of Yoga and Meditation · Embodying Movement & Stillness – Michael Stone – Berlin',
          '· Fussen und unsere Extremitäten\n· Einführung in der “Intermediate serie” – Andrea Lutz – Berlin',
          'Yoga Biomechanics and Asana – Jules Mitchell',
          'Birth of Modern Yoga – Eric Shaw',
          'Assisting key asanas of the Primary Series of Ashtanga Yoga & Solar Fire: The Sun Salutations – Ashtanga Yoga Intensive – Kino MacGregor – Berlin',
        ],
      },
      {
        year: '2015',
        items: [
          'Ashtanga yoga teaching training · 200h – Andrea Lutz and Aris Kapetanakis – Berlin',
          '· Yoga and mindfulness practice for transforming pain\n· The New Wave of Yoga: Postures, Mindfulness and Meditative Insight · Boundless presence: The deeper dimensions of yoga – Michael Stone – Copenhagen & London',
          'Sanskrit : Writing & Phonetics – Sanskrit Akademie -Berlin',
        ],
      },
      { year: '2013 · 2019', items: ['Intensive week – Peter Sanson – Barcelona'] },
      { year: '2015 · 2018', items: ['Intensive week – Nancy Gilgoff – Berlin'] },
      { year: '2012', items: ['Ashtanga Yoga intensive – Richard Freeman – Berlin'] },
    ] as Year[],
  },
  widePhoto: img('yoga-meditacion.jpg', 'Yaknel meditando sentada en un aparcamiento vacío'),
  supporters: {
    title: 'Supporters',
    logos: [
      img('wework.jpg', 'WeWork'),
      img('ohlala.png', 'Ohlala Group'),
      img('unicorns-in-tech.png', 'Unicorns in Tech'),
      img('we-stay-pride.jpg', 'We Stay Pride'),
      img('tier.png', 'Tier'),
      img('pitaya.png', 'Pitaya'),
    ],
  },
}
