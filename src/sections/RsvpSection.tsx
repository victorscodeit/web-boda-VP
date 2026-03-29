import { useState } from 'react'

const FORMSPREE =
  import.meta.env.VITE_FORMSPREE_URL ?? ''

export function RsvpSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!FORMSPREE) {
      setStatus('err')
      return
    }
    const form = e.currentTarget
    setStatus('sending')
    try {
      const data = new FormData(form)
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      setStatus(res.ok ? 'ok' : 'err')
      if (res.ok) form.reset()
    } catch {
      setStatus('err')
    }
  }

  return (
    <section className="panel panel--rsvp" id="rsvp" aria-label="Confirmar asistencia">
      <img className="rsvp__crop rsvp__crop--pear" src="/crops/transparent/rsvp-pear_transparent.png" alt="" />
      <img className="rsvp__crop rsvp__crop--dove" src="/crops/transparent/rsvp-dove_transparent.png" alt="" />
      <div className="rsvp__wrap">
        <h2 className="rsvp__title">¿Nos confirmas?</h2>
        <form className="rsvp" onSubmit={onSubmit} noValidate>
          <input
            className="rsvp__field"
            name="nombre"
            type="text"
            placeholder="Nombre y Apellidos"
            required
            autoComplete="name"
          />
          <input
            className="rsvp__field"
            name="acompanante"
            type="text"
            placeholder="Nombre y Apellidos Acompañante"
            autoComplete="name"
          />
          <input
            className="rsvp__field"
            name="autobus"
            type="text"
            placeholder="¿Necesitarás servicio de autobús?"
          />
          <input
            className="rsvp__field"
            name="intolerancias"
            type="text"
            placeholder="¿Tienes alguna intolerancia?"
          />
          <input type="hidden" name="_subject" value="RSVP Boda Victor y Patricia" />
          <button className="rsvp__submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'RSVP'}
          </button>
          {status === 'ok' ? (
            <p className="rsvp__msg rsvp__msg--ok" role="status">
              ¡Gracias! Hemos recibido tu respuesta.
            </p>
          ) : null}
          {status === 'err' ? (
            <p className="rsvp__msg rsvp__msg--err" role="alert">
              {FORMSPREE
                ? 'No se ha podido enviar. Probáis de nuevo más tarde.'
                : 'Configurad VITE_FORMSPREE_URL en Vercel (Formspree) para activar el envío.'}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
