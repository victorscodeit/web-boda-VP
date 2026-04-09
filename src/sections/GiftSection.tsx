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
          <h2 className="gift__headline">La aventura de nuestras vidas</h2>
        <p style={{ display: 'none' }} className="gift__adventure">La aventura de nuestras vidas</p>
        </div>
      </div>
      <div className="gift__footer">
        <img className="gift__ribbon" src="/crops/transparent/gift-ribbon_transparent.png" alt="" />
        <p className="gift__sign">Patri &amp; Victor</p>
        <p className="gift__meta">12 | 06 | 26</p>
      </div>
    </section>
  )
}
