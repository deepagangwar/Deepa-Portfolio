import { motion } from 'framer-motion'
import { skills } from '../data/resume'
import './Skills.css'

const categories = [
  { key: 'languages', title: 'Languages', icon: '⟨/⟩' },
  { key: 'frontend', title: 'Frontend', icon: '◈' },
  { key: 'backend', title: 'Backend', icon: '⚙' },
  { key: 'databases', title: 'Databases', icon: '⬡' },
  { key: 'tools', title: 'Developer Tools', icon: '🛠' },
  { key: 'coreConcepts', title: 'Core Concepts', icon: '◉' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45 },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.p
          className="section-label"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          Skills
        </motion.p>
        <motion.h2
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
        >
          Frontend & <em>backend stack</em>
        </motion.h2>

        <div className="skills__grid">
          {categories.map((cat, i) => (
            <motion.article
              key={cat.key}
              className={`skills__card card skills__card--${cat.key}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i + 2}
            >
              <div className="skills__card-header">
                <span className="skills__icon">{cat.icon}</span>
                <h3>{cat.title}</h3>
              </div>
              <div className="skills__tags">
                {skills[cat.key].map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
