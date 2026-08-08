import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    text: 'DarkStack built our complete casino platform with 40+ games in record time. Payments, admin panel, agent system — everything flawless. Revenue crossed 7 figures within 6 months.',
    name: 'Rahul Mehta',
    role: 'Founder, Gaming Startup',
    color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    initials: 'RM',
  },
  {
    text: 'Our MLM investment platform handles 200,000+ users with automated binary payouts and zero downtime. Their ROI engine and genealogy tree are the best we have seen anywhere.',
    name: 'Sarah Williams',
    role: 'CEO, FinTech Company',
    color: 'linear-gradient(135deg, #22d3ee, #0891b2)',
    initials: 'SW',
  },
  {
    text: 'From app design to Play Store launch, the team was insanely professional. Our fantasy sports app hit 1 million downloads. Best development agency, period.',
    name: 'Arjun Singh',
    role: 'Director, Sports Tech',
    color: 'linear-gradient(135deg, #ec4899, #be185d)',
    initials: 'AS',
  },
]

export default function Testimonials() {
  return (
    <section className="section" id="reviews">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Testimonials</span>
          <h2>
            Trusted By <span className="grad">Winners</span>
          </h2>
        </motion.div>

        <div className="testi-grid">
          {testimonials.map((t, i) => (
            <motion.div
              className="testi-card"
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="stars">★★★★★</div>
              <p>“{t.text}”</p>
              <div className="testi-author">
                <div className="avatar" style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
