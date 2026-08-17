import React from 'react'
import { pricing } from '../data/mockData'

export default function Pricing({ onCta }) {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2 className="section-title">Oferta e Preço</h2>
        <p className="muted">Planos pensados para diferentes níveis de interesse.</p>
        <div className="grid grid-2">
          {pricing.map((p) => (
            <div key={p.id} className={`card pricing ${p.featured ? 'featured' : ''}`}>
              <h3>{p.title}</h3>
              <div className="price">{p.price}</div>
              <ul>
                {p.perks.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <button className="btn btn-primary" onClick={onCta}>Escolher {p.title}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
