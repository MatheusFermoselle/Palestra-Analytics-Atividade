import React, { useState } from 'react'

const steps = [
  { id: 1, title: 'Escolha o jogo', desc: 'Selecione partida e período que deseja analisar.' },
  { id: 2, title: 'Monte a formação', desc: 'Arraste e posicione jogadores no campo para simular táticas.' },
  { id: 3, title: 'Receba insights', desc: 'Obtenha mapas de calor, xG e recomendações táticas.' }
]

export default function HowItWorks() {
  const [active, setActive] = useState(1)

  return (
    <section id="how" className="section alt">
      <div className="container">
        <h2 className="section-title">Como Funciona</h2>
        <div className="how-grid">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.id} className={`step ${active === s.id ? 'active' : ''}`} onClick={() => setActive(s.id)}>
                <div className="step-num">{s.id}</div>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="how-visual">
            <div className="mini-dashboard">
              <h4>{steps[active - 1].title}</h4>
              <p>{steps[active - 1].desc}</p>
              <div className="chart-mock">
                {active === 1 && (
                  <div className="select-game">
                    <div className="game" tabIndex={0}>
                      <div className="team">TIME A</div>
                      <div className="meta">18:00 · Estádio</div>
                    </div>
                    <div className="game" tabIndex={0}>
                      <div className="team">TIME B</div>
                      <div className="meta">20:30 · Estádio</div>
                    </div>
                    <div className="game" tabIndex={0}>
                      <div className="team">TIME C</div>
                      <div className="meta">22:00 · Estádio</div>
                    </div>
                  </div>
                )}

                {active === 2 && (
                  <div className="formation-mock">
                    <div className="field">
                      <div className="player" style={{left:'12%', top:'20%'}}>9</div>
                      <div className="player" style={{left:'30%', top:'40%'}}>7</div>
                      <div className="player" style={{left:'50%', top:'45%'}}>10</div>
                      <div className="player" style={{left:'70%', top:'30%'}}>11</div>
                    </div>
                    <div className="hint">Arraste os jogadores para testar formações (simulado)</div>
                  </div>
                )}

                {active === 3 && (
                  <div className="insights-mock">
                    <div className="insight-card">Mapa de calor gerado — Zonas de pressão identificadas</div>
                    <div className="insight-card">xG progressivo — 1.8 vs 1.35</div>
                    <div className="insight-card">Recomendação: abrir pelos flancos</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
