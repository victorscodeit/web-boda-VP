import { useState } from 'react'
import {
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_SUBMIT_URL,
} from '../config/rsvpWeb3'

type Web3FormsResponse = { success?: boolean; message?: string }

export function RsvpSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('err')
      return
    }
    const form = e.currentTarget
    setStatus('sending')
    try {
      const fd = new FormData(form)
      const body = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'RSVP Boda Patri y Víctor',
        nombre: String(fd.get('nombre') ?? '').trim(),
        acompanante: String(fd.get('acompanante') ?? '').trim(),
        intolerancias: String(fd.get('intolerancias') ?? '').trim(),
      }

      const res = await fetch(WEB3FORMS_SUBMIT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
      })

      const data = (await res.json().catch(() => ({}))) as Web3FormsResponse
      const ok = res.ok && data.success === true
      setStatus(ok ? 'ok' : 'err')
      if (ok) form.reset()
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
            placeholder="Nombre y apellidos"
            required
            autoComplete="name"
          />
          <input
            className="rsvp__field"
            name="acompanante"
            type="text"
            placeholder="Nombre y apellidos acompañante"
            autoComplete="name"
          />
          <input
            className="rsvp__field"
            name="intolerancias"
            type="text"
            placeholder="¿Tienes alguna intolerancia?"
          />
          <button className="rsvp__submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Enviando…' : 'Enviar'}
          </button>
          {status === 'ok' ? (
            <p className="rsvp__msg rsvp__msg--ok" role="status">
              ¡Gracias! Hemos recibido tu respuesta.
            </p>
          ) : null}
          {status === 'err' ? (
            <p className="rsvp__msg rsvp__msg--err" role="alert">
              {WEB3FORMS_ACCESS_KEY
                ? 'No se ha podido enviar. Probáis de nuevo más tarde.'
                : 'Configura Web3Forms (gratis): crea una clave en web3forms.com y pégala en src/config/rsvpWeb3.ts o en VITE_WEB3FORMS_ACCESS_KEY.'}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
