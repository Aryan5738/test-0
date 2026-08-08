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
              <div className="value">+91 77176 55637</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <div className="label">Office</div>
              <div className="value">India · Serving Worldwide</div>
            </div>
          </div>
          <a
            href="https://wa.me/917717655637?text=Hi%20DarkStack!%20I%20want%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa"
            style={{ marginTop: 10 }}
          >
            <svg viewBox="0 0 32 32" width="20" height="20" fill="#fff"><path d="M16 .5C7.5.5.6 7.4.6 15.9c0 2.7.7 5.4 2.1 7.7L.5 31.5l8.1-2.1c2.3 1.2 4.8 1.9 7.4 1.9 8.5 0 15.4-6.9 15.4-15.4S24.5.5 16 .5zm0 28.2c-2.3 0-4.6-.6-6.6-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5c-1.3-2.1-2-4.5-2-6.9C3.1 8.8 8.9 3 16 3s12.9 5.8 12.9 12.9S23.1 28.7 16 28.7zm7.1-9.6c-.4-.2-2.3-1.1-2.6-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.5-.2.3-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7-.1-.2-.9-2.1-1.2-2.9-.3-.8-.6-.7-.9-.7h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.4s1.5 3.9 1.7 4.2c.2.3 2.9 4.5 7.1 6.3 1 .4 1.8.7 2.4.9 1 .3 1.9.3 2.6.2.8-.1 2.3-1 2.7-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5z"/></svg>
            Chat on WhatsApp
          </a>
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
