import React from 'react'
import heatmapImg from '../assets/dashboard-heatmap.svg'

export default function ProductMocks(){
  const bars = [38, 56, 28, 68, 52, 60, 44, 32, 26]

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Representação do Produto</h2>
        <p className="muted">Previews visuais do dashboard, mapas de calor e relatórios — imagens ilustrativas e atraentes para demonstrar o produto.</p>

        <div className="mocks-grid">
          <div className="mock-card">
            <div className="mock-graph" style={{height:260}}>
              <img src={heatmapImg} alt="Mapa de calor coletivo" className="mock-img" />
            </div>
            <p>Mapa de calor coletivo</p>
          </div>

          <div className="mock-card">
            <div className="mock-graph timeline" style={{height:220}}>
              <div className="timeline-bars">
                {bars.map((b,i)=> (
                  <div key={i} className="bar" style={{height:`${b}%`}} title={`${b} eventos` } />
                ))}
              </div>
            </div>
            <p>Timeline de eventos</p>
          </div>

          <div className="mock-card">
            <div className="mock-graph xg" style={{height:220}}>
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="xg-svg" aria-hidden>
                <polyline points="0,36 12,28 24,30 36,22 48,24 60,18 72,16 84,12 96,6 100,4" fill="none" stroke="#006437" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="60" cy="18" r="1.8" fill="#D4AF37" />
              </svg>
            </div>
            <p>Relatório de xG</p>
          </div>
        </div>
      </div>
    </section>
  )
}
