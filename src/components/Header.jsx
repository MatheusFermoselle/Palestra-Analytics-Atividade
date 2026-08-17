import React, { useState } from 'react'

export default function Header({ onCta }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="header header-sticky">
      <div className="container header-inner">
        <a href="#home" className="logo">
          <div className="logo-mark">PA</div>
          <div className="logo-text">Palestra Analytics</div>
        </a>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menu">{open ? '✕' : '☰'}</button>

        <nav className={`nav ${open ? 'open' : ''}`} aria-expanded={open}>
          <a href="#benefits" onClick={() => setOpen(false)}>Diferenciais</a>
          <a href="#how" onClick={() => setOpen(false)}>Como Funciona</a>
          <a href="#pricing" onClick={() => setOpen(false)}>Preços</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
        </nav>

        <div className="header-cta">
          <button className="btn btn-cta" onClick={onCta}>Experimentar Agora</button>
        </div>
      </div>
    </header>
  )
}
