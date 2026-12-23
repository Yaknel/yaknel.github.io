import { Title } from '@mantine/core'
import { Link } from 'react-router'
import type { LegalPage } from '@/content/legal'
import classes from '@/pages/OldPages.module.css'
import { Seo } from './Seo'

export function LegalArticle({ page }: { page: LegalPage }) {
  return (
    <article className={classes.article}>
      <Seo title={page.title} description={page.intro} />
      <Title order={1}>{page.title}</Title>
      <p>{page.intro}</p>
      {page.sections.map((s) => (
        <section key={s.heading}>
          <Title order={2}>{s.heading}</Title>
          {s.text && <p>{s.text}</p>}
          {s.link && (
            <p>
              <Link to={s.link.to}>{s.link.label}</Link>
            </p>
          )}
          {s.list && (
            <ul>
              {s.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {page.updated && <p>{page.updated}</p>}
    </article>
  )
}
