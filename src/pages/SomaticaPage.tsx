import { Seo } from '@/components/ui/Seo'
import { somatica } from '@/content/somatica'
import { SomaticaSections } from '@/features/sections'
// Misma regla de colores que la landing: solo los 5 colores de la paleta y blanco.
import palette from './ClaseAbiertaPage.module.css'
import classes from './SomaticaPage.module.css'

/** Página del taller mensual de escritura creativa y somática (/taller). */
export default function SomaticaPage() {
  return (
    <div className={`${palette.landing} ${classes.taller}`}>
      <Seo title="Taller mensual: Escribir desde la cuerpa" description={somatica.lead} />
      <SomaticaSections />
    </div>
  )
}
