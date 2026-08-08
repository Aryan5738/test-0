import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({ target, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])

  return (
    <div ref={ref} className="stat-num">
      {val.toLocaleString()}
      {suffix}
    </div>
  )
}

const stats = [
  { target: 500, suffix: '+', label: 'Projects Delivered' },
  { target: 320, suffix: '+', label: 'Happy Clients Worldwide' },
  { target: 8, suffix: '+', label: 'Years of Experience' },
  { target: 60, suffix: '+', label: 'Expert Developers' },
]

export default function Stats() {
  return (
    <div className="stats-band">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Counter target={s.target} suffix={s.suffix} />
            <div className="stat-label">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
