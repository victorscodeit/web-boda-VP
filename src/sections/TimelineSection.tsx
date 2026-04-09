type TimelineEvent = {
  title: string
  time: string
  image: string
  swirl: string | null
  reverse: boolean
  largeIcon: boolean
  /** En el DOM pero oculto con CSS (no borrar el bloque) */
  hidden?: boolean
}

const events: TimelineEvent[] = [
  {
    title: 'Ceremonia',
    time: '12:00h',
    image: '/crops/transparent/timeline-rings_transparent.png',
    swirl: null,
    reverse: false,
    largeIcon: false,
  },
  {
    title: 'Cóctel',
    time: '13:30h',
    image: '/crops/transparent/timeline-cocktail_transparent.png',
    swirl: '/crops/transparent/timeline-swril-top_transparent.png',
    reverse: true,
    largeIcon: true,
  },
  {
    title: 'Comida',
    time: '14:30h',
    image: '/crops/transparent/timeline-plate_transparent.png',
    swirl: '/crops/transparent/timeline-swirl-mid_transparent.png',
    reverse: false,
    largeIcon: true,
  },
  {
    title: 'Fiesta',
    time: '23:00h',
    image: '/crops/transparent/timeline-disco_transparent.png',
    swirl: '/crops/transparent/timeline-swirl-bottom_transparent.png',
    reverse: true,
    largeIcon: true,
    hidden: true,
  },
]

export function TimelineSection() {
  return (
    <section className="panel panel--timeline" id="horario" aria-label="Horario del día">
      <div className="timeline">
        {events.map((ev, i) => (
          <div
            key={ev.title}
            className={ev.hidden ? 'timeline__event timeline__event--hidden' : 'timeline__event'}
          >
            {i > 0 && ev.swirl ? (
              <div className="timeline__swirl-wrap">
                <img className="timeline__swirl" src={ev.swirl} alt="" />
              </div>
            ) : null}
            <div
              className={`timeline__row${ev.reverse ? ' timeline__row--reverse' : ''}`}
            >
              <div className="timeline__visual" aria-hidden="true">
                <img
                  className={`timeline__icon-svg${ev.largeIcon ? ' timeline__icon-svg--lg' : ''}`}
                  src={ev.image}
                  alt=""
                />
              </div>
              <div className="timeline__text">
                <h2 className="timeline__title">{ev.title}</h2>
                <p className="timeline__time">{ev.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
