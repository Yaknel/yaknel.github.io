import { Button, Stack, Text, TextInput } from '@mantine/core'
import { useState, type FormEvent } from 'react'
import { claseAbierta } from '@/content/claseAbierta'
import classes from './KitForm.module.css'

type Status = 'idle' | 'sending' | 'done' | 'error'

/**
 * Formulario propio con el estilo de la web que envía los datos al formulario de Kit.
 * Kit se encarga del resto: email de confirmación (email 1) y los envíos programados.
 */
export function KitForm({ id }: { id: string }) {
  const { kitFormId, form } = claseAbierta
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!kitFormId) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://app.kit.com/forms/${kitFormId}/subscriptions`, {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: { Accept: 'application/json' },
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div className={classes.box} role="status">
        <Text className={classes.success}>{form.success}</Text>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={classes.box}
      aria-label="Reserva tu lugar en la masterclass"
    >
      <Stack gap="sm">
        <TextInput
          name="fields[first_name]"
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
          color="tinta"
          size="lg"
          fullWidth
          loading={status === 'sending'}
          className={classes.button}
        >
          {form.button}
        </Button>
        {status === 'error' && (
          <Text size="sm" fw={700} role="alert">
            {form.error}
          </Text>
        )}
        <Text size="sm" className={classes.note}>
          {form.note}
        </Text>
      </Stack>
    </form>
  )
}
