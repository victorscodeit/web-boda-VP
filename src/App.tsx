import { useCallback, useEffect, useState } from 'react'
import './App.css'
import { FaqSection } from './sections/FaqSection'
import { GiftSection } from './sections/GiftSection'
import { HeroSection } from './sections/HeroSection'
import { LocationsSection } from './sections/LocationsSection'
import { RsvpSection } from './sections/RsvpSection'
import { TimelineSection } from './sections/TimelineSection'

const SECTION_IDS = [
  'inicio',
  'horario',
  'lugar',
  'regalo',
  'rsvp',
  'faq',
] as const

function App() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!visible?.target.id) return

        const index = SECTION_IDS.findIndex((id) => id === visible.target.id)
        if (index >= 0) setActiveIndex(index)
      },
      { threshold: [0.3, 0.45, 0.6, 0.75] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToId = useCallback((id: (typeof SECTION_IDS)[number]) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div className="app">
      <div className="app__shell">
        <main className="app__main">
          <HeroSection />
          <TimelineSection />
          <LocationsSection />
          <GiftSection />
          <RsvpSection />
          <FaqSection />
        </main>

        <nav className="section-nav" aria-label="Ir a sección">
          {SECTION_IDS.map((id, index) => (
            <button
              key={id}
              type="button"
              className={`section-nav__dot${index === activeIndex ? ' section-nav__dot--active' : ''}`}
              onClick={() => scrollToId(id)}
              title={labelFor(id)}
            >
              <span className="visually-hidden">{labelFor(id)}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}

function labelFor(id: (typeof SECTION_IDS)[number]): string {
  switch (id) {
    case 'inicio':
      return 'Inicio'
    case 'horario':
      return 'Horario'
    case 'lugar':
      return 'Lugar'
    case 'regalo':
      return 'Regalo'
    case 'rsvp':
      return 'RSVP'
    case 'faq':
      return 'Preguntas'
    default:
      return id
  }
}

export default App
