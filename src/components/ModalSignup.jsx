import React, { useState } from 'react'

export default function ModalSignup({ onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', plan: 'torcedor' })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    // simulate submit
    setSubmitted(true)
    setTimeout(() => {
      // keep modal open but show success; user can close
    }, 600)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {!submitted ? (
          <div>
            <h3>Garantir Acesso</h3>
            <p>Preencha os dados para garantir acesso ao Palestra Analytics.</p>
            <form onSubmit={handleSubmit} className="modal-form">
              <label>
                Nome
                <input name="name" value={form.name} onChange={handleChange} required />
              </label>
              <label>
                Email
                <input name="email" type="email" value={form.email} onChange={handleChange} required />
              </label>
              <label>
                Plano
                <select name="plan" value={form.plan} onChange={handleChange}>
                  <option value="torcedor">Plano Torcedor (Grátis)</option>
                  <option value="analista">Plano Sócio Analista (R$29/mês)</option>
                </select>
              </label>
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">Enviar</button>
                <button type="button" className="btn btn-ghost" onClick={onClose}>Cancelar</button>
              </div>
            </form>
          </div>
        ) : (
          <div className="success">
            <h3>Cadastro Recebido</h3>
            <p>Obrigado! Enviamos um e-mail de confirmação (simulado). Em breve você terá acesso ao painel.</p>
            <button className="btn btn-primary" onClick={onClose}>Fechar</button>
          </div>
        )}
      </div>
    </div>
  )
}
