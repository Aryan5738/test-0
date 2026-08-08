import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const { scrollY } = useScroll()
  const yImg = useTransform(scrollY, [0, 600], [0, 120])
  const opacityHint = useTransform(scrollY, [0, 200], [1, 0])

  return (
    <header className="hero" id="top">
      <div
        className="hero-bg-img"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="container hero-inner">
        <div>
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            🚀 #1 Full-Stack Development Agency
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            We Build <span className="grad">Digital Empires</span> That Dominate
          </motion.h1>
          <motion.p
            className="sub"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            From mobile apps and websites to casino platforms, investment &amp; MLM
            systems, and full-scale games — DarkStack delivers battle-tested products
            that scale to millions of users.
          </motion.p>
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a href="#contact" className="btn btn-primary">Start Your Project →</a>
            <a
              href="https://wa.me/917717655637?text=Hi%20DarkStack!%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
            >
              💬 WhatsApp Us
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ y: yImg }}
        >
          <div className="glow-card">
            <img src="/images/app-dev.jpg" alt="DarkStack app development" />
          </div>
          <motion.div
            className="floating-chip chip-1"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="chip-dot" /> 500+ Projects Delivered
          </motion.div>
          <motion.div
            className="floating-chip chip-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            ⭐ 4.9/5 Client Rating
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="scroll-hint" style={{ opacity: opacityHint }}>
        <div className="mouse" />
        Scroll
      </motion.div>
    </header>
  )
}
