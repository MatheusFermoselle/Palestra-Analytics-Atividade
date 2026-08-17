import React, { useState } from 'react'
import { faq } from '../data/mockData'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="section alt">
      <div className="container">
        <h2 className="section-title">Perguntas Frequentes</h2>
        <div className="accordion">
          {faq.map((f, i) => (
            <div key={i} className="accordion-item">
              <button className="accordion-btn" onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <span>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="accordion-panel">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
