import React from 'react'
import { motion } from 'framer-motion'

const steps = [
  {
    step: 'STEP 01',
    icon: '💡',
    title: 'Discovery & Strategy',
    desc: 'We deep-dive into your idea, market and users to craft a winning product roadmap and fixed-price proposal.',
  },
  {
    step: 'STEP 02',
    icon: '🎨',
    title: 'Design & Prototype',
    desc: 'Stunning UI/UX with interactive prototypes so you see and feel your product before a single line of code.',
  },
  {
    step: 'STEP 03',
    icon: '⚙️',
    title: 'Develop & Test',
    desc: 'Agile sprints, weekly demos, rigorous QA and security testing. You watch it come alive in real time.',
  },
  {
    step: 'STEP 04',
    icon: '🚀',
    title: 'Launch & Scale',
    desc: 'Deployment, store submission, monitoring and 24/7 support. We stay with you as you grow.',
  },
]

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">How We Work</span>
          <h2>
            From Idea To Launch In <span className="grad">4 Steps</span>
          </h2>
        </motion.div>

        <div className="process-grid">
          {steps.map((s, i) => (
            <motion.div
              className="process-card"
              key={s.step}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <div className="process-step">{s.step}</div>
              <div className="icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
