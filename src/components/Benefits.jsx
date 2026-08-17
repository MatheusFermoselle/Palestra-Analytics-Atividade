import React from 'react'
import { benefits } from '../data/mockData'

export default function Benefits() {
  return (
    <section id="benefits" className="section">
      <div className="container">
        <h2 className="section-title">Benefícios e Diferenciais</h2>
        <p className="muted">Ferramentas pensadas para quem gosta de entender o jogo além do resultado.</p>
        <div className="grid grid-4">
          {benefits.map((b) => (
            <div key={b.title} className="card">
              <div className="card-icon" aria-hidden>⚽</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
