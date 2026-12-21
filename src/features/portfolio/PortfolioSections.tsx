import { SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { Band } from '@/components/ui/Band'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { Reveal } from '@/components/ui/Reveal'
import { SmartButton } from '@/components/ui/SmartButton'
import { portfolio } from '@/content/portfolio'
import { PageHeading } from '@/features/sections'
import classes from '@/features/sections.module.css'

/** Orden de colores de las tarjetas: solo la paleta C001. */
const tones = ['azul', 'verde', 'rosa', 'lila', 'mostaza'] as const

/** Página /portfolio: proyectos en tarjetas de color, como en yaknel.com/portfolio. */
export function PortfolioSections() {
  return (
    <>
      <PageHeading id="portfolio-title" title={portfolio.title} />
      <Band tone="blanco" labelledBy="portfolio-title">
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={24}>
          {portfolio.items.map((item, i) => (
            <Reveal key={item.href} effect="up" delay={(i % 3) * 120}>
              <Stack component="article" gap={0} h="100%">
                <PhotoFrame photo={item.photo} />
                <Stack
                  gap="xs"
                  p="xl"
                  flex={1}
                  className={classes.card}
                  data-tone={tones[i % tones.length]}
                  align="flex-start"
                >
                  <Text size="sm" fw={700} className={classes.kind}>
                    {item.kind}
                  </Text>
                  <Title order={3}>{item.title}</Title>
                  <Text flex={1}>{item.description}</Text>
                  <SmartButton href={item.href} color="white" variant="outline" size="sm" mt="sm">
                    {item.cta}
                  </SmartButton>
                </Stack>
              </Stack>
            </Reveal>
          ))}
        </SimpleGrid>
      </Band>
    </>
  )
}
