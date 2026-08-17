import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <strong>Palestra Analytics</strong>
          <p className="muted">Projeto acadêmico — trabalho individual</p>
        </div>

        <div className="footer-col">
          <h4>Links</h4>
          <a href="#benefits">Diferenciais</a>
          <a href="#pricing">Preços</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-col">
          <h4>Contato</h4>
          <p className="muted">contato@palestra-analytics.fake</p>
          <div className="socials">
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>

        <div className="footer-col newsletter">
          <h4>Receba novidades</h4>
          <form onSubmit={(e)=>e.preventDefault()} className="newsletter-form">
            <input placeholder="Seu melhor email" aria-label="email" />
            <button className="btn btn-primary">Inscrever</button>
          </form>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom muted">© {new Date().getFullYear()} Palestra Analytics — Projeto Acadêmico</div>
      </div>
    </footer>
  )
}
