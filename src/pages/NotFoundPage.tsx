import { Button, Text, Title } from '@mantine/core'
import { Link, Navigate, useLocation } from 'react-router'
import { Band } from '@/components/ui/Band'
import { Seo } from '@/components/ui/Seo'

/** Enlaces a la masterclass mal copiados: con **, punto o paréntesis al final. */
const masterclassLink = /^\/(masterclass|clase-abierta)(?![a-z0-9-])/i

export default function NotFoundPage() {
  const { pathname } = useLocation()
  if (masterclassLink.test(pathname)) return <Navigate to="/masterclass" replace />

  return (
    <>
      <Seo title="Página no encontrada" />
      <Band tone="blanco" labelledBy="nf-title">
        <Text c="rosa.6" fw={700}>
          404
        </Text>
        <Title id="nf-title" order={1} c="verde.6" my="md">
          Esta página se perdió en la bruma
        </Title>
        <Button component={Link} to="/" color="lila">
          Volver al inicio
        </Button>
      </Band>
    </>
  )
}
