import { Seo } from '@/components/ui/Seo'
import { portfolio } from '@/content/portfolio'
import { PortfolioSections } from '@/features/portfolio/PortfolioSections'
// Misma regla de colores que la landing: solo los 5 colores de la paleta y blanco.
import palette from './ClaseAbiertaPage.module.css'

/** Página de portfolio (/portfolio): proyectos, publicaciones y colaboraciones. */
export default function PortfolioPage() {
  return (
    <div className={palette.landing}>
      <Seo
        title={portfolio.title}
        description="Proyectos, publicaciones y colaboraciones de Yaknel Elorza."
      />
      <PortfolioSections />
    </div>
  )
}
