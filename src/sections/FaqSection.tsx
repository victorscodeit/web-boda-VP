import { useState } from 'react'

const faqs = [
  
  {
    q: '¿Cuál es el dresscode?',
    a: 'Etiqueta elegante. Evitad el blanco puro y el color reservado para la novia, por favor.',
  },
  {
    q: '¿Dónde puedo aparcar en Argentona?',
    a: 'Existe al lado del Saló de Pedra y alrededores zona roja de aparcamiento, que con reloj puedes estar 1h 30min aparcado.',
  },
  {
    q: '¿Dónde puedo aparcar en el restaurante La Vinya?',
    a: 'En el mismo restaurante se dispone de aparcamiento.',
  },
  {
    q: '¿Y si tengo más preguntas?',
    a: 'Escribidnos sin problema: estaremos encantados de ayudaros.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="panel panel--faq" id="faq" aria-label="Preguntas frecuentes">
      <img className="faq__crop faq__crop--hand" src="/crops/transparent/faq-hand_transparent.png" alt="" />
      <div className="faq">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <div key={item.q} className="faq__item">
              <button
                type="button"
                className="faq__question"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq__toggle" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen ? (
                <p className="faq__answer" id={`faq-a-${i}`}>
                  {item.a}
                </p>
              ) : null}
            </div>
          )
        })}
      </div>
      <img className="faq__flowers" src="/crops/transparent/faq-flowers_transparent.png" alt="" />
    </section>
  )
}
