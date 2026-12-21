import { Title } from '@mantine/core'
import { Seo } from '@/components/ui/Seo'
import { michaelStone, type InterviewText } from '@/content/michaelStone'
import classes from './OldPages.module.css'

function Content({ value }: { value: InterviewText }) {
  if (typeof value === 'string') return value
  return value.map((s, i) => {
    if (s.href) {
      return (
        <a key={i} href={s.href} target="_blank" rel="noopener noreferrer">
          {s.text}
        </a>
      )
    }
    return s.em ? <em key={i}>{s.text}</em> : s.text
  })
}

/** Entrevista en inglés; conserva la misma dirección que en la web antigua. */
export default function MichaelStonePage() {
  return (
    <article lang="en" className={classes.article}>
      <Seo
        title={michaelStone.title}
        description="An interview with Michael Stone about meditation, pain and tattoos."
      />
      <Title order={1}>{michaelStone.title}</Title>
      {michaelStone.blocks.map((b, i) => {
        if (b.type === 'image') return <img key={i} src={b.src} alt="" loading="lazy" />
        if (b.type === 'quote') {
          return (
            <blockquote key={i} className={classes.quote}>
              <Content value={b.content} />
            </blockquote>
          )
        }
        return (
          <p key={i} className={b.type === 'question' ? classes.question : undefined}>
            <Content value={b.content} />
          </p>
        )
      })}
    </article>
  )
}
