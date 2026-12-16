import { ActionIcon, Anchor, Box, Container, Group, List, Stack, Text, Title } from '@mantine/core'
import { IconBrandInstagram, IconNews } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { claseAbierta as c } from '@/content/claseAbierta'
import { site } from '@/content/site'
import { KitForm } from '@/features/masterclass/KitForm'
import classes from './ClaseAbiertaPage.module.css'

type Tone = 'blanco' | 'azul' | 'mostaza' | 'tinta' | 'rosa'

function Section({
  tone,
  id,
  size = 640,
  children,
}: {
  tone: Tone
  id: string
  size?: number
  children: ReactNode
}) {
  return (
    <Box component="section" aria-labelledby={id} className={classes.section} data-tone={tone}>
      <Container size={size}>
        <Stack gap="lg" align="center">
          {children}
        </Stack>
      </Container>
    </Box>
  )
}

const socialIcons = { Instagram: IconBrandInstagram, Substack: IconNews } as const

/** Landing de la masterclass gratuita: una columna, sin menú, con el formulario arriba y al final. */
export default function ClaseAbiertaPage() {
  const fullTitle = `${c.seo.title} · ${site.name}`
  return (
    <div className={classes.page}>
      <title>{fullTitle}</title>
      <meta name="description" content={c.seo.description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={c.seo.description} />
      <meta property="og:image" content={`https://yaknel.com${c.seo.image}`} />
      <meta name="twitter:card" content="summary_large_image" />

      <header className={classes.top}>
        <Anchor component={Link} to="/" className={classes.brand} underline="never">
          {site.name}
        </Anchor>
      </header>

      <main id="contenido">
        {/* Arriba: título, fecha, horas y formulario */}
        <Section tone="blanco" id="titulo">
          <Text className={classes.kicker}>{c.kicker}</Text>
          <Title id="titulo" order={1} className={classes.title}>
            {c.title}
          </Title>
          <Text className={classes.lead}>{c.lead}</Text>
          <PhotoFrame photo={c.photos.hero} ratio={3 / 2} priority />
          <Stack gap={6} align="center">
            <Text className={classes.when}>{c.when}</Text>
            <Text className={classes.times}>{c.times}</Text>
          </Stack>
          <KitForm id="form-arriba" />
          <Text className={classes.small}>{c.form.recording}</Text>
        </Section>

        <Section tone="azul" id="para-quien">
          <Title id="para-quien" order={2}>
            {c.forWho.title}
          </Title>
          <Text className={classes.body}>{c.forWho.intro}</Text>
          <List spacing="md" className={classes.list}>
            {c.forWho.items.map((item) => (
              <List.Item key={item}>{item}</List.Item>
            ))}
          </List>
        </Section>

        <Section tone="blanco" id="que-haremos" size={820}>
          <Title id="que-haremos" order={2}>
            {c.whatWeDo.title}
          </Title>
          <ol className={classes.steps}>
            {c.whatWeDo.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          {/* El regalo: texto a la izquierda, imagen a la derecha */}
          <div className={classes.gift}>
            <Stack gap="xs" className={classes.giftText}>
              <Text className={classes.kicker}>{c.gift.kicker}</Text>
              <Title order={3} className={classes.giftTitle}>
                {c.gift.title}
              </Title>
              <Text className={classes.body}>{c.gift.text}</Text>
            </Stack>
            <Box className={classes.giftImage}>
              <PhotoFrame photo={c.photos.gift} ratio={1080 / 1350} />
            </Box>
          </div>
        </Section>

        <Section tone="mostaza" id="que-necesitas">
          <Title id="que-necesitas" order={2}>
            {c.needs.title}
          </Title>
          <PhotoFrame photo={c.photos.needs} ratio={3 / 2} />
          <Text className={classes.body}>{c.needs.text}</Text>
        </Section>

        <Section tone="blanco" id="quien">
          <Title id="quien" order={2}>
            {c.bio.title}
          </Title>
          <Box w={260}>
            <PhotoFrame photo={c.photos.bio} ratio={3 / 4} />
          </Box>
          <Text className={classes.body}>{c.bio.text}</Text>
        </Section>

        {c.testimonial && (
          <Section tone="rosa" id="testimonio">
            <Text id="testimonio" className={classes.kicker}>
              Testimonio
            </Text>
            <Text className={classes.lead}>“{c.testimonial.quote}”</Text>
            <Text fw={700}>{c.testimonial.author}</Text>
          </Section>
        )}

        <Section tone="tinta" id="cierre">
          <Title id="cierre" order={2}>
            {c.closing.title}
          </Title>
          <KitForm id="form-abajo" />
          <Text className={classes.small}>{c.closing.note}</Text>
        </Section>
      </main>

      <footer className={classes.footer}>
        <Text className={classes.footerTitle}>{c.socials.title}</Text>
        <Group gap="sm" justify="center">
          {c.socials.links.map((s) => {
            const Icon = socialIcons[s.label as keyof typeof socialIcons]
            return (
              <ActionIcon
                key={s.label}
                component="a"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                size={44}
                radius="xl"
                color="tinta"
                variant="filled"
              >
                <Icon size={24} stroke={1.6} />
              </ActionIcon>
            )
          })}
        </Group>
        <Anchor component={Link} to="/" className={classes.home}>
          yaknel.com
        </Anchor>
      </footer>
    </div>
  )
}
