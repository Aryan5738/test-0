import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="logo">
              <span className="bolt">⚡</span>
              Dark<span className="grad">Stack</span>
            </a>
            <p>
              A full-stack development agency building apps, websites, casino
              platforms, investment &amp; MLM systems, and games that dominate
              their markets.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#services">App Development</a></li>
              <li><a href="#services">Website Development</a></li>
              <li><a href="#services">Casino Games</a></li>
              <li><a href="#services">Investment &amp; MLM</a></li>
              <li><a href="#services">Game Development</a></li>
              <li><a href="#services">Blockchain &amp; Web3</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#work">Our Work</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Get In Touch</h4>
            <ul>
              <li><a href="mailto:hello@darkstack.agency">hello@darkstack.agency</a></li>
              <li><a href="tel:+917717655637">+91 77176 55637</a></li>
              <li><a href="https://wa.me/917717655637" target="_blank" rel="noopener noreferrer">WhatsApp Us 💬</a></li>
              <li><a href="#contact">India · Worldwide</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DarkStack Agency. All rights reserved.</span>
          <div className="socials">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="GitHub">⌥</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
