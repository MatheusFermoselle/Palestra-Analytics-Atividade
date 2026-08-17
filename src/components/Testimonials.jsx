import React from 'react'
import { testimonials } from '../data/mockData'

function Stars({ n = 5 }) {
  return <div className="stars">{'★'.repeat(n)}</div>
}

export default function Testimonials() {
  return (
    <section className="section alt">
      <div className="container">
        <h2 className="section-title">Prova Social</h2>
        <p className="muted">O que nossos usuários fictícios dizem</p>
        <div className="grid grid-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card testimonial">
              <div className="avatar">{t.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
              <div className="test-body">
                <strong>{t.name}</strong>
                <span className="muted">{t.role}</span>
                <p>{t.comment}</p>
                <Stars n={t.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
