import { createBrowserRouter, type RouteObject } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { RedirectTo } from '@/components/layout/RedirectTo'
import { RouteError } from '@/components/layout/RouteError'

const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
})

/** Direcciones antiguas que redirigen a las actuales (conservan ?asunto=…). */
const oldPaths: Record<string, string> = {
  talleres: '/taller',
  suscribete: '/newsletter',
  writing: '/escritura',
  workshop: '/taller',
  link: '/links',
  'taller/escritura-somatica': '/taller',
  'work-with-me': '/trabaja-conmigo',
  speaking: '/',
  charlas: '/',
  about: '/sobre-mi',
  contact: '/contacto',
  shop: '/tienda',
  cart: '/tienda',
  checkout: '/tienda',
  'my-account': '/tienda',
  inicio: '/',
}

// Cada página se carga bajo demanda (code splitting por ruta).
export const routes: RouteObject[] = [
  // Landing de la masterclass: sin menú arriba, con el pie de la web (versión corta).
  // /clase-abierta es la dirección anterior: no quitarla, está en emails y promos.
  ...['/masterclass', '/clase-abierta'].map((path) => ({
    path,
    ErrorBoundary: RouteError,
    lazy: page(() => import('@/pages/ClaseAbiertaPage')),
  })),
  {
    path: '/',
    Component: AppLayout,
    ErrorBoundary: RouteError,
    children: [
      { index: true, lazy: page(() => import('@/pages/HomePage')) },
      { path: 'escritura', lazy: page(() => import('@/pages/WritingPage')) },
      { path: 'taller', lazy: page(() => import('@/pages/SomaticaPage')) },
      { path: 'somatics', lazy: page(() => import('@/pages/SomaticsPage')) },
      { path: 'trabaja-conmigo', lazy: page(() => import('@/pages/WorkWithMePage')) },
      {
        path: 'trabaja-conmigo/lectura-editorial',
        lazy: page(() => import('@/pages/LecturaEditorialPage')),
      },
      { path: 'portfolio', lazy: page(() => import('@/pages/PortfolioPage')) },
      { path: 'sobre-mi', lazy: page(() => import('@/pages/AboutPage')) },
      { path: 'contacto', lazy: page(() => import('@/pages/ContactPage')) },
      { path: 'newsletter', lazy: page(() => import('@/pages/SubscribePage')) },
      { path: 'tienda', lazy: page(() => import('@/pages/ShopPage')) },
      { path: 'impressum', lazy: page(() => import('@/pages/ImpressumPage')) },
      { path: 'privacy-policy', lazy: page(() => import('@/pages/PrivacyPolicyPage')) },
      { path: 'cookie-policy', lazy: page(() => import('@/pages/CookiePolicyPage')) },
      // Mismas direcciones que en la web antigua. /links va sin enlace en el menú.
      {
        path: 'michael-stone-meditation-tattoos-and-the-inevitability-of-pain',
        lazy: page(() => import('@/pages/MichaelStonePage')),
      },
      { path: 'links', lazy: page(() => import('@/pages/LinksPage')) },
      ...Object.entries(oldPaths).map(([from, to]) => ({
        path: from,
        element: <RedirectTo to={to} />,
      })),
      { path: '*', lazy: page(() => import('@/pages/NotFoundPage')) },
    ],
  },
]

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/',
})
