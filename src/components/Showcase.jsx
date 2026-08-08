import React from 'react'
import { motion } from 'framer-motion'

const rows = [
  {
    num: '01',
    img: '/images/casino-dev.jpg',
    title: 'Casino & Real-Money Gaming Platforms',
    desc: 'We engineer complete iGaming ecosystems — from slot engines and card games to live-dealer streaming and aviator-style crash games. Provably-fair RNG, multi-currency wallets, bonus engines, agent systems and a powerful admin dashboard included.',
    features: [
      'Teen Patti, Rummy, Poker, Andar Bahar, Aviator & 50+ games',
      'Secure payment gateway + crypto deposits & withdrawals',
      'Anti-fraud, KYC/AML & responsible-gaming modules',
      'White-label ready — launch in weeks, not months',
    ],
  },
  {
    num: '02',
    img: '/images/investment-dev.jpg',
    title: 'Investment, Trading & MLM Systems',
    desc: 'All investment plan types under one roof: fixed ROI, daily returns, staking, trading platforms and every MLM structure — binary, matrix, unilevel, board and generation plans — with automated payouts and genealogy trees.',
    features: [
      'Binary / Matrix / Unilevel / Board / Hybrid plans',
      'Automated ROI & commission distribution engine',
      'E-wallet, top-up, withdrawal & KYC management',
      'Real-time genealogy tree & rank achievement system',
    ],
  },
  {
    num: '03',
    img: '/images/game-dev.jpg',
    title: 'Games, Apps & Web Products',
    desc: 'Full-cycle product development — concept, design, build, launch, and growth. Mobile apps, fantasy sports, ludo & multiplayer games, SaaS platforms and enterprise websites shipped with obsessive attention to detail.',
    features: [
      '2D/3D games with Unity, Unreal & WebGL',
      'iOS + Android apps with a single codebase',
      'Scalable cloud backend — millions of concurrent users',
      'Post-launch support, updates & growth marketing',
    ],
  },
]

export default function Showcase() {
  return (
    <section className="section" id="work">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Flagship Solutions</span>
          <h2>
            Built For <span className="grad">High-Stakes Industries</span>
          </h2>
          <p>
            Deep domain expertise where most agencies fear to go. These are the
            platforms we're known for.
          </p>
        </motion.div>

        {rows.map((r, i) => (
          <div className={`showcase-row ${i % 2 ? 'reverse' : ''}`} key={r.num}>
            <motion.div
              className="showcase-text"
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="showcase-num">{r.num}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
              <ul className="feature-list">
                {r.features.map((f) => (
                  <li key={f}>
                    <span className="check">✓</span> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="showcase-media"
              initial={{ opacity: 0, x: i % 2 ? -60 : 60, rotateY: i % 2 ? -10 : 10 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              whileHover={{ scale: 1.03 }}
            >
              <img src={r.img} alt={r.title} loading="lazy" />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
