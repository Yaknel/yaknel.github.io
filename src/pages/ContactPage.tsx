import { useSearchParams } from 'react-router'
import { Seo } from '@/components/ui/Seo'
import { site } from '@/content/site'
import { subjectFromSlug } from '@/features/contact/subjects'
import { ContactHero, type ContactOption } from '@/features/contact/ContactHero'
import { NewsletterSection } from '@/features/sections'

/** Formulario de contacto y, debajo, la invitación a suscribirse a la newsletter. */
export default function ContactPage() {
  const [params] = useSearchParams()
  return (
    <>
      <Seo title={site.contact.title} description={site.contact.lead} />
      <ContactHero
        subject={subjectFromSlug(params.get('asunto'))}
        option={(params.get('opcion') ?? '1') as ContactOption}
      />
      <NewsletterSection />
    </>
  )
}
