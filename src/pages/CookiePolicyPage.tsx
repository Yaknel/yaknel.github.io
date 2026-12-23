import { LegalArticle } from '@/components/ui/LegalArticle'
import { cookies } from '@/content/legal'

export default function CookiePolicyPage() {
  return <LegalArticle page={cookies} />
}
