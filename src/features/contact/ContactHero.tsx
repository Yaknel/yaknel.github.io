import { Text, Title } from '@mantine/core'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/content/site'
import { ContactForm } from './ContactForm'
import classes from './ContactHero.module.css'

/** Contacto: título grande en ocre, los temas en una línea y el formulario con líneas lila. */
export function ContactHero({ subject }: { subject?: string }) {
  return (
    <section aria-labelledby="contact-title" className={classes.root}>
      <Title id="contact-title" order={1} className={classes.title}>
        {site.contact.title}
      </Title>
      <Text mt="lg" mb={36} className={classes.line}>
        {site.contact.topics.join('\u00a0· ')}
      </Text>
      <Reveal effect="up">
        {/* key: si cambia el asunto en la URL, el formulario se reinicia con el nuevo valor */}
        <ContactForm key={subject} initialSubject={subject} />
        <Text mt="xl" className={classes.line}>
          {site.location}
        </Text>
      </Reveal>
    </section>
  )
}
