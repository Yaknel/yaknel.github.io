import { Title } from '@mantine/core'
import { Seo } from '@/components/ui/Seo'
import { links } from '@/content/links'
import { photos } from '@/content/photos'
import { site } from '@/content/site'
import classes from './OldPages.module.css'

export default function LinksPage() {
  return (
    <section className={classes.links}>
      <Seo title="Links" description={site.tagline} />
      <img src={photos.hero.src} alt={photos.hero.alt} />
      <Title order={1}>{site.name}</Title>
      <p>{links.roles}</p>
      <p>{links.phrase}</p>
      <ul>
        {links.items.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
