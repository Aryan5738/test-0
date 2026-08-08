import React, { Suspense } from 'react'
import Scene3D from './components/Scene3D.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Stats from './components/Stats.jsx'
import Showcase from './components/Showcase.jsx'
import Process from './components/Process.jsx'
import Testimonials from './components/Testimonials.jsx'
import { TechStack, CTA, Contact } from './components/Sections.jsx'
import Footer from './components/Footer.jsx'

const marqueeItems = [
  'App Development', 'Website Development', 'Casino Games',
  'Investment Platforms', 'MLM Systems', 'Game Development',
  'Blockchain & Web3', 'UI/UX Design',
]

function Marquee() {
  const row = (key) => (
    <div className="marquee-item" key={key}>
      {marqueeItems.map((m) => (
        <React.Fragment key={m}>
          <span>{m}</span>
          <span className="star">✦</span>
        </React.Fragment>
      ))}
    </div>
  )
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}

function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href="https://wa.me/917717655637?text=Hi%20DarkStack!%20I%20want%20to%20discuss%20a%20project."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" fill="#fff"><path d="M16 .5C7.5.5.6 7.4.6 15.9c0 2.7.7 5.4 2.1 7.7L.5 31.5l8.1-2.1c2.3 1.2 4.8 1.9 7.4 1.9 8.5 0 15.4-6.9 15.4-15.4S24.5.5 16 .5zm0 28.2c-2.3 0-4.6-.6-6.6-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5c-1.3-2.1-2-4.5-2-6.9C3.1 8.8 8.9 3 16 3s12.9 5.8 12.9 12.9S23.1 28.7 16 28.7zm7.1-9.6c-.4-.2-2.3-1.1-2.6-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.5-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7-.1-.2-.9-2.1-1.2-2.9-.3-.8-.6-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.5 3.9 1.7 4.2c.2.3 2.9 4.5 7.1 6.3 1 .4 1.8.7 2.4.9 1 .3 1.9.3 2.6.2.8-.1 2.3-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5z"/></svg>
    </a>
  )
}

export default function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>
      <div className="content">
        <Navbar />
        <Hero />
        <Marquee />
        <Services />
        <Stats />
        <Showcase />
        <Process />
        <Testimonials />
        <TechStack />
        <CTA />
        <Contact />
        <Footer />
      </div>
      <WhatsAppFloat />
    </>
  )
}
