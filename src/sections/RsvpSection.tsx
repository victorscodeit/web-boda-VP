import { useState } from 'react'
import {
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_SUBMIT_URL,
} from '../config/rsvpWeb3'

type Web3FormsResponse = { success?: boolean; message?: string }

const PRIMER_1 = 'Bogavante vivo a la plancha'
const PRIMER_2 = 'Canelón XL de setas'
const SEGON_1 = 'Filete de ternera a la brasa'
const SEGON_2 =
  'Suquet de cola de rape con mejillones, almejas y cigala'

export function RsvpSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const [formHint, setFormHint] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormHint('')
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('err')
      return
    }
    const form = e.currentTarget
    const fd = new FormData(form)
    const acompanante = String(fd.get('acompanante') ?? '').trim()
    const ppA = fd.get('primer_plat_acompanyant')
    const spA = fd.get('segon_plat_acompanyant')

    if (acompanante && (!ppA || !spA)) {
      setStatus('err')
      setFormHint(
        'Si indicas acompañante, elige el 1.er y el 2.º plato para esa persona.',
      )
      return
    }

    setStatus('sending')
    try {
      const body = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'RSVP Boda Patri y Víctor',
        nombre: String(fd.get('nombre') ?? '').trim(),
        acompanante,
        primer_plat_principal: String(fd.get('primer_plat_principal') ?? ''),
        segon_plat_principal: String(fd.get('segon_plat_principal') ?? ''),
        primer_plat_acompanyant: ppA ? String(ppA) : '(sin acompañante)',
        segon_plat_acompanyant: spA ? String(spA) : '(sin acompañante)',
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
      if (ok) {
        form.reset()
        setFormHint('')
      }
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

          <fieldset className="rsvp__menu">
            <legend className="rsvp__menu-legend">
              Menú (persona que rellena el formulario)
            </legend>
            <p className="rsvp__menu-sub">1.er plato</p>
            <div className="rsvp__radio-list">
              <label className="rsvp__radio">
                <input type="radio" name="primer_plat_principal" value={PRIMER_1} required />
                <span>{PRIMER_1}</span>
              </label>
              <label className="rsvp__radio">
                <input type="radio" name="primer_plat_principal" value={PRIMER_2} />
                <span>{PRIMER_2}</span>
              </label>
            </div>
            <p className="rsvp__menu-sub">2.º plato</p>
            <div className="rsvp__radio-list">
              <label className="rsvp__radio">
                <input type="radio" name="segon_plat_principal" value={SEGON_1} required />
                <span>{SEGON_1}</span>
              </label>
              <label className="rsvp__radio">
                <input type="radio" name="segon_plat_principal" value={SEGON_2} />
                <span>{SEGON_2}</span>
              </label>
            </div>
          </fieldset>

          <input
            className="rsvp__field"
            name="acompanante"
            type="text"
            placeholder="Nombre y apellidos acompañante"
            autoComplete="name"
          />

          <fieldset className="rsvp__menu">
            <legend className="rsvp__menu-legend">Menú del acompañante</legend>
            <p className="rsvp__menu-hint">
              Obligatorio si has indicado nombre de acompañante.
            </p>
            <p className="rsvp__menu-sub">1.er plato</p>
            <div className="rsvp__radio-list">
              <label className="rsvp__radio">
                <input type="radio" name="primer_plat_acompanyant" value={PRIMER_1} />
                <span>{PRIMER_1}</span>
              </label>
              <label className="rsvp__radio">
                <input type="radio" name="primer_plat_acompanyant" value={PRIMER_2} />
                <span>{PRIMER_2}</span>
              </label>
            </div>
            <p className="rsvp__menu-sub">2.º plato</p>
            <div className="rsvp__radio-list">
              <label className="rsvp__radio">
                <input type="radio" name="segon_plat_acompanyant" value={SEGON_1} />
                <span>{SEGON_1}</span>
              </label>
              <label className="rsvp__radio">
                <input type="radio" name="segon_plat_acompanyant" value={SEGON_2} />
                <span>{SEGON_2}</span>
              </label>
            </div>
          </fieldset>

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
          {formHint ? (
            <p className="rsvp__msg rsvp__msg--err" role="alert">
              {formHint}
            </p>
          ) : null}
          {status === 'err' && !formHint ? (
            <p className="rsvp__msg rsvp__msg--err" role="alert">
              {WEB3FORMS_ACCESS_KEY
                ? 'No se ha podido enviar. Inténtalo de nuevo más tarde.'
                : 'Configura Web3Forms (gratis): crea una clave en web3forms.com y pégala en src/config/rsvpWeb3.ts o en VITE_WEB3FORMS_ACCESS_KEY.'}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
