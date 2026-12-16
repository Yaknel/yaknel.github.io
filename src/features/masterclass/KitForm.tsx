import { Button, Stack, Text, TextInput } from '@mantine/core'
import { useState, type FormEvent } from 'react'
import { claseAbierta } from '@/content/claseAbierta'
import classes from './KitForm.module.css'

type Status = 'idle' | 'sending' | 'done' | 'error'

interface KitFormProps {
  id: string
  /** Color del botón (de la paleta). */
  buttonColor?: 'verde' | 'mostaza' | 'azul' | 'rosa' | 'lila'
  /** 'row': nombre, email y botón en una línea (en pantallas anchas). */
  layout?: 'stack' | 'row'
}

/**
 * Formulario con el estilo de la web que envía los datos al formulario de Kit.
 * Kit se encarga del resto: email de confirmación (email 1) y los envíos programados.
 */
export function KitForm({ id, buttonColor = 'mostaza', layout = 'stack' }: KitFormProps) {
  const { kitFormId, form } = claseAbierta
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!kitFormId) {
      setStatus('error')
      return
    }
    setStatus('sending')
    const body = new FormData(event.currentTarget)
    // El nombre va al campo del formulario de Kit (tu_nombre) y al nombre estándar,
    // para que el saludo {{ subscriber.first_name }} de los emails funcione.
    body.set('fields[first_name]', String(body.get('fields[tu_nombre]') ?? ''))
    try {
      const res = await fetch(`https://app.kit.com/forms/${kitFormId}/subscriptions`, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className={classes.form} role="status">
        <Text size="lg" fw={700}>
          {form.success}
        </Text>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={classes.form}
      data-layout={layout}
      aria-label="Reserva tu lugar en la masterclass"
    >
      <Stack gap="sm">
        <div className={classes.fields}>
          <TextInput
            name="fields[tu_nombre]"
            required
            id={`${id}-nombre`}
            placeholder="Tu nombre"
            aria-label="Tu nombre"
            autoComplete="given-name"
            classNames={{ input: classes.input }}
          />
          <TextInput
            name="email_address"
            id={`${id}-email`}
            type="email"
            required
            placeholder="Tu email"
            aria-label="Tu email"
            autoComplete="email"
            classNames={{ input: classes.input }}
          />
          <Button
            type="submit"
            color={buttonColor}
            fullWidth={layout === 'stack'}
            loading={status === 'sending'}
            className={classes.button}
          >
            {form.button}
          </Button>
        </div>
        {status === 'error' && (
          <Text size="sm" fw={700} role="alert">
            {form.error}
          </Text>
        )}
        <Text size="sm" ta={layout === 'row' ? 'center' : undefined}>
          {form.note}
        </Text>
      </Stack>
    </form>
  )
}
