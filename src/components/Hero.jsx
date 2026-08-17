import React from 'react'

export default function Hero({ onCta }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>Entenda a tática. Veja além do placar.</h1>
          <p className="lead">Palestra Analytics traz análise tática interativa e mapas de calor para torcedores e analistas amadores — tudo em uma interface intuitiva.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onCta}>Garantir Acesso</button>
            <a href="#pricing" className="btn btn-ghost">Ver planos</a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden>
          <div className="dashboard-mock">
            <div className="dash-top">
              <div className="stat">Posse <strong>62%</strong></div>
              <div className="stat">xG <strong>1.8</strong></div>
              <div className="stat">Chutes <strong>14</strong></div>
            </div>
            <div className="field-mock">
              <div className="player" style={{left: '18%', top: '28%'}}>7</div>
              <div className="player" style={{left: '44%', top: '42%'}}>10</div>
              <div className="player" style={{left: '62%', top: '56%'}}>11</div>
              <div className="heat-dot" style={{left:'50%', top:'30%'}} />
              <div className="heat-dot" style={{left:'65%', top:'48%'}} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
