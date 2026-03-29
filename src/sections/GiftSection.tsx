/** Sustituid el IBAN real cuando lo tengáis */
const IBAN_PLACEHOLDER = 'ES00 0000 0000 0000 0000 0000'

const GIFT_BG = '/images/gift-couple-bg.png'

export function GiftSection() {
  return (
    <section className="panel panel--gift" id="regalo" aria-label="Lista de regalo">
      <div className="gift__hero">
        <div
          className="gift__bg"
          style={{ backgroundImage: `url(${GIFT_BG})` }}
          aria-hidden="true"
        />
        <div className="gift__scrim" aria-hidden="true" />
        <div className="gift__hero-text">
          <h2 className="gift__headline">Vuestro amor no tiene precio</h2>
          <p className="gift__sub">
            Si además queréis tener un detalle con nosotros, aquí os dejamos nuestro número de
            cuenta
          </p>
          <p className="gift__iban" translate="no">
            {IBAN_PLACEHOLDER}
          </p>
        </div>
      </div>
      <div className="gift__footer">
        <img className="gift__ribbon" src="/crops/transparent/gift-ribbon_transparent.png" alt="" />
        <p className="gift__sign">Victor &amp; Patricia</p>
        <p className="gift__meta">12 de Junio de 2026 · Saló de boda de Argentona</p>
      </div>
    </section>
  )
}
