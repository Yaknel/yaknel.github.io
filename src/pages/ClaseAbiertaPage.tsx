import { Box, Container, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { Footer } from '@/components/layout/Footer'
import { Band } from '@/components/ui/Band'
import { PhotoFrame } from '@/components/ui/PhotoFrame'
import { Reveal } from '@/components/ui/Reveal'
import { Split } from '@/components/ui/Split'
import { claseAbierta as c } from '@/content/claseAbierta'
import { site } from '@/content/site'
import { KitForm } from '@/features/masterclass/KitForm'
import sections from '@/features/sections.module.css'
import classes from './ClaseAbiertaPage.module.css'

/** Landing de la masterclass gratuita: sin menú, con el estilo de la página del taller. */
export default function ClaseAbiertaPage() {
  // Vista previa de opciones de cabecera: ?cabecera=a o ?cabecera=b (provisional).
  const cabecera =
    typeof window === 'undefined'
      ? null
      : new URLSearchParams(window.location.search).get('cabecera')
  const fullTitle = `${c.seo.title} · ${site.name}`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={c.seo.description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={c.seo.description} />
      <meta property="og:image" content={`https://yaknel.com${c.seo.image}`} />
      <meta name="twitter:card" content="summary_large_image" />

      <div className={classes.landing}>
        <main id="contenido">
          {/* Arriba: título y foto */}
          {cabecera === 'a' ? (
            /* Opción A, póster: todo centrado sobre ocre, la foto en medio */
            <Box component="section" aria-labelledby="clase-title" className={classes.poster}>
              <Text size="sm" fw={700} className={sections.kind} c="white">
                {c.kicker}
              </Text>
              <Title id="clase-title" order={1} c="white" className={classes.posterTitle}>
                {c.title}
              </Title>
              <div className={classes.posterPhoto}>
                <img src={c.photos.hero.src} alt={c.photos.hero.alt} loading="eager" />
              </div>
              <Text className={classes.posterLead}>{c.lead}</Text>
            </Box>
          ) : cabecera === 'b' ? (
            /* Opción B, franja: texto centrado sobre ocre y la foto a lo ancho debajo */
            <Box component="section" aria-labelledby="clase-title">
              <div className={classes.stripText}>
                <Text size="sm" fw={700} className={sections.kind} c="white">
                  {c.kicker}
                </Text>
                <Title id="clase-title" order={1} c="white" className={classes.posterTitle}>
                  {c.title}
                </Title>
                <Text className={classes.posterLead}>{c.lead}</Text>
              </div>
              <div className={classes.stripPhoto}>
                <img src={c.photos.hero.src} alt={c.photos.hero.alt} loading="eager" />
              </div>
            </Box>
          ) : (
            <Box component="section" aria-labelledby="clase-title" className={classes.hero}>
              <div className={classes.heroPhoto}>
                <img src={c.photos.hero.src} alt={c.photos.hero.alt} loading="eager" />
              </div>
              <div className={classes.heroText}>
                <Title id="clase-title" order={1} c="white" className={classes.title}>
                  {c.title}
                </Title>
                <Text size="sm" fw={700} className={sections.kind} c="white">
                  {c.kicker}
                </Text>
                <Text className={classes.lead}>{c.lead}</Text>
              </div>
            </Box>
          )}

          {/* Fecha, horas y formulario */}
          <Band tone="verde" labelledBy="fecha-title">
            <Stack align="center" ta="center" gap="sm">
              <Title id="fecha-title" order={2}>
                {c.when}
              </Title>
              <Text size="lg">{c.details}</Text>
              <Box>
                {c.times.map((line) => (
                  <Text key={line} size="sm">
                    {line}
                  </Text>
                ))}
              </Box>
              <Box mt="lg" w="100%" className={classes.formWrap}>
                <KitForm id="form-arriba" buttonColor="mostaza" layout="row" />
              </Box>
            </Stack>
          </Band>

          <Band tone="blanco" labelledBy="para-quien-title">
            <Reveal effect="up">
              <Title id="para-quien-title" order={2} c="verde.6" ta="center" mb={40}>
                {c.forWho.title}
              </Title>
            </Reveal>
            <SimpleGrid cols={{ base: 1, md: 3 }} spacing={24}>
              {c.forWho.items.map((item, i) => (
                <Reveal key={item} effect="up" delay={i * 120}>
                  <Box
                    p="xl"
                    h="100%"
                    className={sections.card}
                    data-tone={(['rosa', 'lila', 'azul'] as const)[i % 3]}
                  >
                    <Text size="lg">{item}</Text>
                  </Box>
                </Reveal>
              ))}
            </SimpleGrid>
          </Band>

          <div className={classes.splits}>
            {/* Qué vamos a hacer + qué necesitas: foto compacta junto al bloque */}
            <Box component="section" aria-labelledby="haremos-title">
              <Container size="xl" className={classes.duo}>
                <Box className={classes.duoPhoto}>
                  <PhotoFrame photo={c.photos.needs} ratio={1} />
                </Box>
                <div className={classes.duoPanel} data-tone="rosa">
                  <Title id="haremos-title" order={2}>
                    {c.whatWeDo.title}
                  </Title>
                  {c.whatWeDo.items.map((item) => (
                    <Text key={item} size="lg">
                      {item}
                    </Text>
                  ))}
                  <div className={classes.divider} />
                  <Title order={2}>{c.needs.title}</Title>
                  <Text size="lg">{c.needs.text}</Text>
                </div>
              </Container>
            </Box>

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

            <Split tone="verde" photo={c.photos.bio} photoFirst labelledBy="quien-title">
              <Text size="sm" fw={700} className={sections.kind}>
                {c.bio.title}
              </Text>
              <Title id="quien-title" order={2}>
                {site.name}
              </Title>
              <Text>{c.bio.text}</Text>
            </Split>
          </div>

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

          <Band tone="azul" labelledBy="cierre-title" size="sm">
            <Reveal effect="up">
              <Stack align="center" ta="center" gap="md">
                <Text size="sm" fw={700} className={`${sections.kind} ${classes.ocre}`}>
                  {c.closing.kicker}
                </Text>
                <Title id="cierre-title" order={2}>
                  {c.closing.title}
                </Title>
                <KitForm id="form-abajo" buttonColor="mostaza" />
                <Text size="sm">{c.closing.note}</Text>
              </Stack>
            </Reveal>
          </Band>
        </main>

        <Footer minimal motto={c.footerMotto} mottoColor="#ac92ac" />
      </div>
    </>
  )
}
