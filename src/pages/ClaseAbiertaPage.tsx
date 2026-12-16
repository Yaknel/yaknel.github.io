import { Anchor, Box, Button, Container, List, Stack, Text, Title } from '@mantine/core'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { claseAbierta as c } from '@/content/claseAbierta'
import { site } from '@/content/site'
import { KitForm } from '@/features/masterclass/KitForm'
import classes from './ClaseAbiertaPage.module.css'

type Tone = 'blanco' | 'verde' | 'mostaza' | 'azul' | 'rosa' | 'lila'

function Section({ tone, id, children }: { tone: Tone; id: string; children: ReactNode }) {
  return (
    <Box component="section" aria-labelledby={id} className={classes.section} data-tone={tone}>
      <Container size={640}>
        <Stack gap="lg" align="center">
          {children}
        </Stack>
      </Container>
    </Box>
  )
}

/** Landing de la masterclass gratuita: una columna, sin menú, con el formulario arriba y al final. */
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

      <header className={classes.top}>
        <Anchor component={Link} to="/" className={classes.brand} underline="never">
          {site.name}
        </Anchor>
      </header>

      <main id="contenido">
        {/* Arriba: título, horas y formulario */}
        <Section tone="blanco" id="titulo">
          <Text className={classes.kicker}>{c.kicker}</Text>
          <Title id="titulo" order={1} className={classes.title}>
            {c.title}
          </Title>
          <Text className={`subtitle ${classes.center}`}>{c.lead}</Text>
          <PhotoFrame photo={c.photos.hero} ratio={3 / 2} priority />
          <Text fw={700} size="lg" className={classes.center}>
            {c.when}
          </Text>
          <dl className={classes.times}>
            {c.times.map((t) => (
              <div key={t.place} className={classes.timeRow}>
                <dt>{t.place}</dt>
                <dd>{t.time}</dd>
              </div>
            ))}
          </dl>
          <KitForm id="form-arriba" />
          <Text size="sm" className={classes.center}>
            {c.form.recording}
          </Text>
        </Section>

        <Section tone="verde" id="para-quien">
          <Title id="para-quien" order={2}>
            {c.forWho.title}
          </Title>
          <Text size="lg">{c.forWho.intro}</Text>
          <List spacing="md" size="lg" className={classes.list}>
            {c.forWho.items.map((item) => (
              <List.Item key={item}>{item}</List.Item>
            ))}
          </List>
        </Section>

        <Section tone="blanco" id="que-haremos">
          <Title id="que-haremos" order={2} c="verde.6">
            {c.whatWeDo.title}
          </Title>
          <ol className={classes.steps}>
            {c.whatWeDo.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Section>

        <Section tone="lila" id="regalo">
          <Text className={classes.kicker} c="tinta.6">
            {c.gift.kicker}
          </Text>
          <Title id="regalo" order={2}>
            {c.gift.title}
          </Title>
          <Box maw={420} w="100%">
            <PhotoFrame photo={c.photos.gift} ratio={1080 / 1350} />
          </Box>
          <Text size="lg" className={classes.center}>
            {c.gift.text}
          </Text>
        </Section>

        <Section tone="mostaza" id="que-necesitas">
          <Title id="que-necesitas" order={2}>
            {c.needs.title}
          </Title>
          <PhotoFrame photo={c.photos.needs} ratio={3 / 2} />
          <Text size="lg" className={classes.center}>
            {c.needs.text}
          </Text>
        </Section>

        <Section tone="blanco" id="quien">
          <Title id="quien" order={2} c="verde.6">
            {c.bio.title}
          </Title>
          <Box w={240}>
            <PhotoFrame photo={c.photos.bio} shape="arch" ratio={3 / 4} />
          </Box>
          <Text size="lg" className={classes.center}>
            {c.bio.text}
          </Text>
        </Section>

        {c.testimonial && (
          <Section tone="rosa" id="testimonio">
            <Text id="testimonio" fw={700} className={classes.kicker} c="white">
              Testimonio
            </Text>
            <Text className={`subtitle ${classes.center}`}>“{c.testimonial.quote}”</Text>
            <Text fw={700}>{c.testimonial.author}</Text>
          </Section>
        )}

        <Section tone="azul" id="cierre">
          <Title id="cierre" order={2}>
            {c.closing.title}
          </Title>
          <Text size="lg" className={classes.center}>
            {c.closing.facts}
          </Text>
          <KitForm id="form-abajo" />
          <Text size="sm" className={classes.center}>
            {c.closing.note}
          </Text>
        </Section>
        <Section tone="blanco" id="substack">
          <Title id="substack" order={2} c="verde.6">
            {c.substack.title}
          </Title>
          <Text size="lg" className={classes.center}>
            {c.substack.text}
          </Text>
          <Button
            component="a"
            href={c.substack.href}
            target="_blank"
            rel="noopener noreferrer"
            color="verde"
          >
            {c.substack.cta}
          </Button>
        </Section>
      </main>

      <footer className={classes.footer}>
        <Anchor component={Link} to="/" c="inherit">
          yaknel.com
        </Anchor>
      </footer>
    </>
  )
}
