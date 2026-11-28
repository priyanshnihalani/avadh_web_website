import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyClientsTrustUs from './components/WhyClientsTrustUs'
import WhyChooseUs from './components/WhyChooseUs'
import Process from './components/Process'
import TestimonialsAndFaq from './components/TestimonialsAndFaq'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col relative bg-[#FAF9F6] text-[#1A2644] overflow-x-hidden">
      {/* Subtle ambient background shapes */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 8% 38%, rgba(226, 232, 244, 0.55) 0%, transparent 28%), radial-gradient(circle at 92% 72%, rgba(226, 232, 244, 0.55) 0%, transparent 30%)',
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar onOpenContact={() => setContactOpen(true)} />

        <main className="flex-1">
          <Hero onOpenContact={() => setContactOpen(true)} />
          <Services onOpenContact={() => setContactOpen(true)} />
          <WhyClientsTrustUs />
          <WhyChooseUs />
          <Process />
          <TestimonialsAndFaq />
        </main>

        <Footer onOpenContact={() => setContactOpen(true)} />
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}
