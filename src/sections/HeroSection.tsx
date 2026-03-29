export function HeroSection() {
  return (
    <section className="panel panel--hero" id="inicio" aria-label="Invitación">
      <img className="hero__crop hero__crop--candles" src="/crops/transparent/hero-candles_transparent.png" alt="" />
      <img className="hero__crop hero__crop--coupe" src="/crops/transparent/hero-coupe_transparent.png" alt="" />
      <div className="hero__content">
        <div className="hero__names">
          <span className="hero__name">Victor</span>
          <span className="hero__amp" aria-hidden="true">
            &
          </span>
          <span className="hero__name">Patricia</span>
        </div>
        <p className="hero__date">12 de Junio de 2026</p>
        <p className="hero__venue">Saló de boda de Argentona</p>
      </div>
    </section>
  )
}
