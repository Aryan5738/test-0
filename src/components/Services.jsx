import React from 'react'
import { motion } from 'framer-motion'

const services = [
  {
    img: '/images/app-dev.jpg',
    icon: '📱',
    title: 'App Development',
    desc: 'Native & cross-platform mobile apps for iOS and Android. Beautiful UI, blazing performance, and App Store / Play Store deployment handled end-to-end.',
    tags: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  },
  {
    img: '/images/web-dev.jpg',
    icon: '🌐',
    title: 'Website Development',
    desc: 'High-converting business websites, e-commerce stores, SaaS dashboards and web apps built with the latest stacks and SEO baked in from day one.',
    tags: ['React', 'Next.js', 'Node.js', 'E-commerce'],
  },
  {
    img: '/images/casino-dev.jpg',
    icon: '🎰',
    title: 'Casino Game Development',
    desc: 'Complete online casino platforms — slots, poker, teen patti, rummy, aviator, live dealer games — with secure wallets, RNG certification support and admin panels.',
    tags: ['Slots', 'Poker', 'Aviator', 'Live Casino'],
  },
  {
    img: '/images/investment-dev.jpg',
    icon: '📈',
    title: 'Investment & MLM Platforms',
    desc: 'All types of investment platforms and MLM systems — binary, matrix, level & referral plans, ROI engines, e-wallets, KYC, payouts and powerful admin controls.',
    tags: ['Binary Plan', 'Matrix', 'ROI Engine', 'E-Wallet'],
  },
  {
    img: '/images/game-dev.jpg',
    icon: '🎮',
    title: 'Game Development',
    desc: 'Immersive 2D/3D games for mobile, web and desktop. Multiplayer real-money gaming, fantasy sports, ludo, and hyper-casual titles that keep players hooked.',
    tags: ['Unity', 'Unreal', 'WebGL', 'Multiplayer'],
  },
  {
    img: '/images/blockchain-dev.jpg',
    icon: '⛓️',
    title: 'Blockchain & Web3',
    desc: 'Crypto exchanges, token development, smart contracts, NFT marketplaces and DeFi platforms — audited, secure and ready for scale.',
    tags: ['Smart Contracts', 'Tokens', 'NFT', 'DeFi'],
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -8 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Our Services</span>
          <h2>
            Everything You Need To <span className="grad">Launch &amp; Scale</span>
          </h2>
          <p>
            One agency, full stack. We design, develop, deploy and maintain — so you
            can focus on growing your business.
          </p>
        </motion.div>

        <div className="services-grid" style={{ perspective: 1200 }}>
          {services.map((s, i) => (
            <motion.div
              className="service-card"
              key={s.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              <div className="service-img">
                <img src={s.img} alt={s.title} loading="lazy" />
              </div>
              <div className="service-body">
                <h3>
                  <span>{s.icon}</span> {s.title}
                </h3>
                <p>{s.desc}</p>
                <div className="service-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
