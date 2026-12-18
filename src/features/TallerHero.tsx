import { Group, SimpleGrid, Text, Title } from '@mantine/core'
import { SmartButton } from '@/components/ui/SmartButton'
import { precioEspecial, somatica as t } from '@/content/somatica'
import landing from '@/pages/ClaseAbiertaPage.module.css'
import classes from './sections.module.css'
import hero from './TallerHero.module.css'

/** Datos del taller en la franja azul bajo la cabecera (cada valor en dos líneas). */
const info = [
  { label: 'Cuándo', lines: ['Domingo 31 de enero', '17:00 Berlín'] },
  { label: 'Cómo', lines: ['2 horas en vivo por Zoom', 'y la grabación durante un mes'] },
  {
    label: 'Precio',
    lines: precioEspecial ? ['45 € hasta el 25 de enero', 'y luego 65 €'] : ['65 €', 'por taller'],
  },
]

/** Bloque de color de la cabecera: etiqueta, título, frase y botón. */
export function TallerHeroPanel() {
  return (
    <div className={hero.panel}>
      <Text size="sm" fw={700} className={classes.kind}>
        {t.eyebrow}
      </Text>
      <Title id="somatica-title" order={1} className={`${hero.title} ${landing.ocre}`}>
        {t.title}
      </Title>
      <Text size="lg">{t.lead}</Text>
      <Group justify="center" w="100%" mt="md">
        <SmartButton href={t.bookingHref} color="mostaza" size="md">
          {t.cta}
        </SmartButton>
      </Group>
    </div>
  )
}

/** Franja azul con los datos, justo debajo de la cabecera. */
export function TallerInfoStrip() {
  return (
    <section data-tone="azul" className={hero.strip} aria-label="Datos del taller">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={40} className={hero.stripInner}>
        {info.map((i) => (
          <div key={i.label}>
            <Text fw={700} className={`${classes.kind} ${landing.ocre} ${hero.stripLabel}`}>
              {i.label}
            </Text>
            {i.lines.map((l) => (
              <Text key={l} className={hero.stripValue}>
                {l}
              </Text>
            ))}
          </div>
        ))}
      </SimpleGrid>
    </section>
  )
}
