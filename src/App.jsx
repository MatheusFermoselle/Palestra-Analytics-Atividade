import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import HowItWorks from './components/HowItWorks'
import ProductMocks from './components/ProductMocks'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import ModalSignup from './components/ModalSignup'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="app-root">
      <Header onCta={() => setModalOpen(true)} />
      <main>
        <Hero onCta={() => setModalOpen(true)} />
        <Benefits />
        <HowItWorks />
        <ProductMocks />
        <Testimonials />
        <Pricing onCta={() => setModalOpen(true)} />
        <FAQ />
      </main>
      <Footer />
      {modalOpen && <ModalSignup onClose={() => setModalOpen(false)} />}
    </div>
  )
}
