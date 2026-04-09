const MAPS_CEREMONY =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent("Saló de Pedra d'Argentona")

const MAPS_CELEBRATION =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent("Masia La Vinya d'Alella")

const BG = '/images/locations-building-bw.png'

export function LocationsSection() {
  return (
    <section className="panel panel--locations" id="lugar" aria-label="Lugar">
      <div className="locations__bg" style={{ backgroundImage: `url(${BG})` }} aria-hidden="true" />
      <div className="locations__scrim" aria-hidden="true" />
      <div className="locations__card">
        <div className="locations__block">
          <p className="locations__label">Ceremonia</p>
          <p className="locations__name">Saló de Pedra d&apos;Argentona</p>
          <a className="locations__btn" href={MAPS_CEREMONY} target="_blank" rel="noreferrer">
            ¿Cómo llegar?
          </a>
        </div>
        <div className="locations__divider" aria-hidden="true" />
        <div className="locations__block">
          <p className="locations__label">Celebración</p>
          <p className="locations__name">Masia La Vinya d&apos;Alella</p>
          <a className="locations__btn" href={MAPS_CELEBRATION} target="_blank" rel="noreferrer">
            ¿Cómo llegar?
          </a>
        </div>
      </div>
    </section>
  )
}
