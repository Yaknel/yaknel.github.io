import { Seo } from '@/components/ui/Seo'
import { lecturaEditorial } from '@/content/lecturaEditorial'
import { LecturaEditorialSections } from '@/features/sections'

/** Landing del acompañamiento editorial 1:1 "Del manuscrito al libro". */
export default function LecturaEditorialPage() {
  return (
    <>
      <Seo title={lecturaEditorial.title} description={lecturaEditorial.lead} />
      <LecturaEditorialSections />
    </>
  )
}
