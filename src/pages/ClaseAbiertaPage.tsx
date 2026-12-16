import { Box, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { IconBrandInstagram, IconNews } from '@tabler/icons-react'
import { Band } from '@/components/ui/Band'
import { Reveal } from '@/components/ui/Reveal'
import { Split } from '@/components/ui/Split'
import { claseAbierta as c } from '@/content/claseAbierta'
import { site } from '@/content/site'
import { KitForm } from '@/features/masterclass/KitForm'
import sections from '@/features/sections.module.css'
import classes from './ClaseAbiertaPage.module.css'

const socialIcons = { Instagram: IconBrandInstagram, Substack: IconNews } as const
const socialColors = ['rosa', 'mostaza'] as const

/** Landing de la masterclass gratuita, con el mismo diseño que la página del taller. */
export default function ClaseAbiertaPage() {
  const fullTitle = `${c.seo.title} · ${site.name}`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={c.seo.description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={c.seo.description} />
      <meta property="og:image" content={`https://yaknel.com${c.seo.image}`} />
      <meta name="twitter:card" content="summary_large_image" />

      {/* Arriba: bloque de color con datos y formulario, junto a la foto */}
      <Split tone="verde" photo={c.photos.hero} labelledBy="clase-title" priority>
        <div className="stagger">
          <Text size="sm" fw={700} className={sections.kind}>
            {c.kicker}
          </Text>
          <Title id="clase-title" order={1} mt="md">
            {c.title}
          </Title>
          <Text size="lg" mt="md">
            {c.lead}
          </Text>
          <Group gap={8} mt="lg">
            {c.facts.map((f) => (
              <span key={f} className={sections.role}>
                {f}
              </span>
            ))}
            <span className={sections.price}>{c.price}</span>
          </Group>
          <Text size="sm" mt="md" className={classes.times}>
            {c.times}
          </Text>
          <Box mt="lg">
            <KitForm id="form-arriba" buttonColor="mostaza" />
          </Box>
          <Text size="sm" mt="sm" fs="italic">
            {c.form.recording}
          </Text>
        </div>
      </Split>

      <Band tone="blanco" labelledBy="para-quien-title">
        <Reveal effect="up">
          <Title id="para-quien-title" order={2} c="verde.6" ta="center">
            {c.forWho.title}
          </Title>
          <Text size="lg" ta="center" mt="sm" mb={40}>
            {c.forWho.intro}
          </Text>
        </Reveal>
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing={24}>
          {c.forWho.items.map((item, i) => (
            <Reveal key={item} effect="up" delay={i * 120}>
              <Box
                p="xl"
                h="100%"
                className={sections.card}
                data-tone={(['rosa', 'mostaza', 'azul'] as const)[i % 3]}
              >
                <Text size="lg">{item}</Text>
              </Box>
            </Reveal>
          ))}
        </SimpleGrid>
      </Band>

      <Band tone="blanco" labelledBy="haremos-title">
        <Reveal effect="up">
          <Title id="haremos-title" order={2} c="verde.6" ta="center" mb={40}>
            {c.whatWeDo.title}
          </Title>
        </Reveal>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={24} maw={860} mx="auto">
          {c.whatWeDo.items.map((item, i) => (
            <Reveal key={item} effect="up" delay={i * 120}>
              <Stack
                gap="sm"
                p="xl"
                h="100%"
                className={sections.card}
                data-tone={(['azul', 'lila'] as const)[i % 2]}
              >
                <Text className={sections.stepNumber}>0{i + 1}</Text>
                <Text size="lg">{item}</Text>
              </Stack>
            </Reveal>
          ))}
        </SimpleGrid>
      </Band>

      {/* El regalo: texto a la izquierda, imagen a la derecha */}
      <Split tone="lila" photo={c.photos.gift} photoFit="contain" labelledBy="regalo-title">
        <Text size="sm" fw={700} className={sections.kind}>
          {c.gift.kicker}
        </Text>
        <Title id="regalo-title" order={2}>
          {c.gift.title}
        </Title>
        <Text size="lg">{c.gift.text}</Text>
      </Split>

      <Split tone="mostaza" photo={c.photos.needs} photoFirst labelledBy="necesitas-title">
        <Title id="necesitas-title" order={2}>
          {c.needs.title}
        </Title>
        <Text size="lg">{c.needs.text}</Text>
      </Split>

      <Split tone="azul" photo={c.photos.bio} labelledBy="quien-title">
        <Text size="sm" fw={700} className={sections.kind}>
          {c.bio.title}
        </Text>
        <Title id="quien-title" order={2}>
          {site.name}
        </Title>
        <Text>{c.bio.text}</Text>
      </Split>

      {c.testimonial && (
        <Band tone="blanco" labelledBy="testimonio-title" size="sm">
          <Box p="xl" className={sections.quote} data-tone="rosa">
            <Text id="testimonio-title" size="lg">
              “{c.testimonial.quote}”
            </Text>
            <Text fw={700} mt="sm">
              {c.testimonial.author}
            </Text>
          </Box>
        </Band>
      )}

      <Band tone="mostaza" labelledBy="cierre-title" size="sm">
        <Reveal effect="up">
          <Stack align="center" ta="center" gap="md">
            <Text size="sm" fw={700} className={sections.kind}>
              {c.closing.kicker}
            </Text>
            <Title id="cierre-title" order={2} c="verde.9">
              {c.closing.title}
            </Title>
            <KitForm id="form-abajo" buttonColor="verde" />
            <Text size="sm">{c.closing.note}</Text>
          </Stack>
        </Reveal>
      </Band>

      <Band tone="blanco" labelledBy="sigo-title" size="sm">
        <Group justify="center" gap="lg">
          <Title id="sigo-title" order={3} c="verde.6">
            {c.socials.title}
          </Title>
          {c.socials.links.map((s, i) => {
            const Icon = socialIcons[s.label as keyof typeof socialIcons]
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className={classes.tile}
                style={{ backgroundColor: `var(--mantine-color-${socialColors[i % 2]}-6)` }}
              >
                <Icon size={24} stroke={1.8} />
              </a>
            )
          })}
        </Group>
      </Band>
    </>
  )
}
