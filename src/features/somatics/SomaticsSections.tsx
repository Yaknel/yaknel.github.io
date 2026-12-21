import { SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { Band } from '@/components/ui/Band'
import { Reveal } from '@/components/ui/Reveal'
import { Split } from '@/components/ui/Split'
import { somatics, type Year } from '@/content/somatics'
import sections from '@/features/sections.module.css'
import classes from './SomaticsSections.module.css'

/** Tarjeta de color con una lista por años (Teaching / Training). */
function YearsCard({
  title,
  years,
  tone,
}: {
  title: string
  years: Year[]
  tone: 'azul' | 'verde'
}) {
  return (
    <Stack gap="md" p="xl" h="100%" className={sections.card} data-tone={tone}>
      <Title order={2}>{title}</Title>
      {years.map((y) => (
        <div key={y.year}>
          <Text fw={700} className={classes.year}>
            {y.year}
          </Text>
          {y.items.map((item) => (
            <Text key={item} className={classes.item}>
              {item}
            </Text>
          ))}
        </div>
      ))}
    </Stack>
  )
}

/** Página /somatics: como yaknel.com/somatics, con los colores y letras de la web. */
export function SomaticsSections() {
  const t = somatics
  return (
    <>
      <Split tone="lila" photo={t.heroPhoto} photoFirst labelledBy="somatics-title" priority>
        <Title id="somatics-title" order={1} className={classes.title}>
          {t.title}
        </Title>
        {t.paragraphs.map((p) => (
          <Text key={p} size="lg">
            {p}
          </Text>
        ))}
      </Split>

      <Band tone="blanco">
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={24}>
          <Reveal effect="up">
            <YearsCard title={t.teaching.title} years={t.teaching.years} tone="azul" />
          </Reveal>
          <Reveal effect="up" delay={120}>
            <YearsCard title={t.training.title} years={t.training.years} tone="verde" />
          </Reveal>
        </SimpleGrid>
        <Reveal effect="fade">
          <img
            className={classes.wide}
            src={t.widePhoto.src}
            alt={t.widePhoto.alt}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </Band>

      <Band tone="mostaza" labelledBy="supporters-title" size="sm">
        <Title id="supporters-title" order={2} ta="center" c="white" className={classes.title}>
          {t.supporters.title}
        </Title>
      </Band>
      <Band tone="blanco">
        <SimpleGrid cols={{ base: 2, sm: 3 }} spacing={40} verticalSpacing={48}>
          {t.supporters.logos.map((logo) => (
            <div key={logo.src} className={classes.logo}>
              <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" />
            </div>
          ))}
        </SimpleGrid>
      </Band>
    </>
  )
}
