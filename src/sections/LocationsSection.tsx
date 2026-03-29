const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3+de+boda+Argentona+Argentona'

const BG = '/images/locations-building-bw.png'

export function LocationsSection() {
  return (
    <section className="panel panel--locations" id="lugar" aria-label="Lugar">
      <div className="locations__bg" style={{ backgroundImage: `url(${BG})` }} aria-hidden="true" />
      <div className="locations__scrim" aria-hidden="true" />
      <div className="locations__card">
        <div className="locations__block">
          <p className="locations__label">Ceremonia</p>
          <p className="locations__name">Saló de boda de Argentona</p>
          <a className="locations__btn" href={MAPS_URL} target="_blank" rel="noreferrer">
            ¿Cómo llegar?
          </a>
        </div>
        <div className="locations__divider" aria-hidden="true" />
        <div className="locations__block">
          <p className="locations__label">Celebración</p>
          <p className="locations__name">Saló de boda de Argentona</p>
          <a className="locations__btn" href={MAPS_URL} target="_blank" rel="noreferrer">
            ¿Cómo llegar?
          </a>
        </div>
      </div>
    </section>
  )
}
