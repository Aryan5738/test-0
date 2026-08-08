import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const links = [
  ['Services', '#services'],
  ['Work', '#work'],
  ['Process', '#process'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="bolt">⚡</span>
          Dark<span className="grad">Stack</span>
        </a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
              Get a Quote →
            </a>
          </li>
        </ul>
        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </motion.nav>
  )
}
