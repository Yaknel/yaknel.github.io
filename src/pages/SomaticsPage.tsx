import { Seo } from '@/components/ui/Seo'
import { somatics } from '@/content/somatics'
import { SomaticsSections } from '@/features/somatics/SomaticsSections'
// Misma regla de colores que la landing: solo los 5 colores de la paleta y blanco.
import palette from './ClaseAbiertaPage.module.css'

/** Página /somatics: yoga, movimiento y respiración (antes en yaknel.com/somatics). */
export default function SomaticsPage() {
  return (
    <div className={palette.landing}>
      <Seo title={somatics.title} description={somatics.paragraphs[0]} />
      <SomaticsSections />
    </div>
  )
}
