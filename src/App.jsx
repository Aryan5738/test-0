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
    </>
  )
}
