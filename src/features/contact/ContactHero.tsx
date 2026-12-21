import { Container, Text, Title } from '@mantine/core'
import type { CSSProperties } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import { ContactForm } from './ContactForm'
import classes from './ContactHero.module.css'

export type ContactOption = '1' | '2' | '3'

const tone = (name: string) => ({ '--tono': `var(--${name})` }) as CSSProperties
const letterTones = ['ocre', 'azul', 'rosa', 'verde', 'lila']

function Topics({ tones }: { tones: string[] }) {
  return (
    <ul className={classes.topics}>
      {site.contact.topics.map((t, i) => (
        <li key={t} style={tone(tones[i % tones.length]!)}>
          {t}
        </li>
      ))}
    </ul>
  )
}

/** Tres propuestas de diseño para /contacto (provisional: se queda la que elija Yak). */
export function ContactHero({ subject, option }: { subject?: string; option: ContactOption }) {
  const { title, lead } = site.contact
  const form = <ContactForm key={subject} initialSubject={subject} />
  const place = <Text className={classes.place}>{site.location}</Text>

  if (option === '2') {
    return (
      <section aria-labelledby="contact-title" className={classes.root}>
        <div className={classes.colores}>
          <Title id="contact-title" order={1} className={classes.title} aria-label={title}>
            <span aria-hidden="true">
              {[...title].map((l, i) => (
                <span key={i} style={tone(letterTones[i % letterTones.length]!)}>
                  {l}
                </span>
              ))}
            </span>
          </Title>
          <Topics tones={['verde', 'rosa', 'azul', 'lila', 'ocre']} />
          <Reveal effect="up">
            {form}
            <div style={{ marginTop: '2rem' }}>{place}</div>
          </Reveal>
        </div>
      </section>
    )
  }

  if (option === '3') {
    return (
      <section aria-labelledby="contact-title" className={`${classes.root} ${classes.foto}`}>
        <Container size="xl" className={classes.duo}>
          <div className={classes.photo}>
            <img src={photos.aboutMore.src} alt={photos.aboutMore.alt} />
          </div>
          <div className={classes.panel}>
            <Title id="contact-title" order={1} className={classes.title}>
              {title}
            </Title>
            <Text className={classes.lead}>{lead}</Text>
            {form}
            {place}
          </div>
        </Container>
      </section>
    )
  }

  return (
    <section aria-labelledby="contact-title" className={classes.root}>
      <Container size="xl" className={classes.duo}>
        <div className={classes.panel}>
          <Title id="contact-title" order={1} className={classes.title}>
            {title}
          </Title>
          <Topics tones={['verde', 'rosa', 'ocre', 'lila', 'verde']} />
          {place}
        </div>
        <div className={classes.formSide}>{form}</div>
      </Container>
    </section>
  )
}
