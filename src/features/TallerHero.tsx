import { Box, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { SmartButton } from '@/components/ui/SmartButton'
import { somatica as t } from '@/content/somatica'
import landing from '@/pages/ClaseAbiertaPage.module.css'
import classes from './sections.module.css'
import hero from './TallerHero.module.css'

/** Opciones de cabecera para elegir (provisional): /taller?cabecera=1..4 */
export const heroVariant = (): number => {
  if (typeof window === 'undefined') return 0
  const v = Number(new URLSearchParams(window.location.search).get('cabecera'))
  return v >= 1 && v <= 4 ? v : 0
}

const info = [
  { label: 'Cuándo', value: 'Domingo 31 de enero, 17:00 Berlín' },
  { label: 'Cómo', value: '2 horas en vivo por Zoom + grabación un mes' },
  { label: 'Plazas', value: 'Unas 12' },
  { label: 'Precio', value: t.price.split(' · ')[0] + ' hasta el 25 de enero (luego 65 €)' },
]

const Cta = ({ label = t.cta }: { label?: string }) => (
  <Group mt="xl" justify="center" w="100%">
    <SmartButton href={t.bookingHref} color="mostaza" size="md">
      {label}
    </SmartButton>
  </Group>
)

const Head = ({ lead = true }: { lead?: boolean }) => (
  <>
    <Text size="sm" fw={700} className={classes.kind}>
      {t.eyebrow}
    </Text>
    <Title id="somatica-title" order={1} mt="md">
      {t.title}
    </Title>
    {lead && (
      <Text size="lg" mt="md">
        {t.lead}
      </Text>
    )}
  </>
)

export function TallerHeroPanel({ variant }: { variant: number }) {
  if (variant === 1)
    return (
      <div>
        <Head />
        <Text fw={700} size="lg" mt="xl">
          Domingo 31 de enero · 17:00 Berlín
        </Text>
        <Text size="xs" mt={4}>
          {t.timesLatam}
        </Text>
        <Cta label={`${t.cta} · ${t.price.split(' · ')[0]}`} />
        <Text size="xs" ta="center" mt="sm">
          Precio especial hasta el lunes 25 de enero. Después, 65 € por taller.
        </Text>
      </div>
    )
  if (variant === 2)
    return (
      <div>
        <Head />
        <Stack gap="sm" mt="xl" className={hero.list}>
          {info.map((i) => (
            <div key={i.label} className={hero.row}>
              <Text size="xs" fw={700} className={`${classes.kind} ${landing.ocre}`}>
                {i.label}
              </Text>
              <Text>{i.value}</Text>
            </div>
          ))}
        </Stack>
        <Cta />
      </div>
    )
  if (variant === 3)
    return (
      <div>
        <Head lead={false} />
        <Text size="lg" mt="md">
          {t.lead}
        </Text>
        <SimpleGrid cols={2} spacing="lg" mt="xl">
          <div>
            <Title order={3} className={hero.big}>
              31 de enero
            </Title>
            <Text size="sm">Domingo, 17:00 Berlín</Text>
          </div>
          <div>
            <Title order={3} className={hero.big}>
              45 €
            </Title>
            <Text size="sm">Hasta el 25 de enero. Luego 65 €</Text>
          </div>
        </SimpleGrid>
        <Cta />
      </div>
    )
  // 4: solo lo esencial; los datos van en la franja de debajo
  return (
    <div>
      <Head />
      <Cta />
    </div>
  )
}

/** Franja de datos debajo de la cabecera (opción 4). */
export function TallerInfoStrip() {
  return (
    <Box data-tone="azul" className={hero.strip}>
      <SimpleGrid cols={{ base: 2, md: 4 }} spacing="lg" className={hero.stripInner}>
        {info.map((i) => (
          <div key={i.label}>
            <Text size="xs" fw={700} className={`${classes.kind} ${landing.ocre}`}>
              {i.label}
            </Text>
            <Text mt={4}>{i.value}</Text>
          </div>
        ))}
      </SimpleGrid>
    </Box>
  )
}
