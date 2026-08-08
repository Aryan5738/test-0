import React, { useState } from 'react'
import { motion } from 'framer-motion'

const techs = [
  '⚛️ React', '▲ Next.js', '📱 React Native', '🐦 Flutter', '🟢 Node.js',
  '🐍 Python', '🎮 Unity', '🔷 TypeScript', '☁️ AWS', '🔥 Firebase',
  '⛓️ Solidity', '🍃 MongoDB', '🐘 PostgreSQL', '🎨 Figma', '🐳 Docker',
]

export function TechStack() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Tech Stack</span>
          <h2>
            Powered By <span className="grad">Modern Technology</span>
          </h2>
        </motion.div>
        <motion.div
          className="tech-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {techs.map((t, i) => (
            <motion.span
              className="tech-pill"
              key={t}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -4 }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <motion.div
          className="cta-box"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <h2>
            Ready To Build Your <br />
            <span className="grad" style={{
              background: 'linear-gradient(90deg,#8b5cf6,#22d3ee)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Next Big Thing?</span>
          </h2>
          <p>
            Get a free consultation and a detailed quote within 24 hours. No hidden
            costs, full NDA protection, and a dedicated project manager from day one.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '16px 40px' }}>
            Get Free Consultation →
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="section" id="contact" style={{ paddingTop: 20 }}>
      <div className="container contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Contact Us</span>
          <h3 style={{ marginTop: 18 }}>Let's Talk Business 🤝</h3>
          <p>
            Tell us about your project — app, website, casino platform, MLM system or
            game. We reply within a few hours, every single day.
          </p>
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div>
              <div className="label">Email</div>
              <div className="value">hello@darkstack.agency</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div>
              <div className="label">Phone / WhatsApp</div>
              <div className="value">+91 98xxx xxxxx</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <div className="label">Office</div>
              <div className="value">Punjab, India · Serving Worldwide</div>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="form-row">
            <input type="text" placeholder="Your Name *" required />
            <input type="email" placeholder="Email Address *" required />
          </div>
          <div className="form-row">
            <input type="tel" placeholder="Phone / WhatsApp" />
            <select defaultValue="" required>
              <option value="" disabled>Select Service *</option>
              <option>App Development</option>
              <option>Website Development</option>
              <option>Casino Game Development</option>
              <option>Investment / MLM Platform</option>
              <option>Game Development</option>
              <option>Blockchain / Web3</option>
              <option>Other</option>
            </select>
          </div>
          <textarea rows="5" placeholder="Tell us about your project... *" required />
          {sent && (
            <div className="form-success">
              ✅ Thank you! Your message has been received. We'll get back to you within 24 hours.
            </div>
          )}
          <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
            Send Message 🚀
          </button>
        </motion.form>
      </div>
    </section>
  )
}
