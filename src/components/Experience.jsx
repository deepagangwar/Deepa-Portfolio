import { motion } from 'framer-motion'
import { experience } from '../data/resume'
import './Experience.css'

function StackGroup({ label, items, variant }) {
  return (
    <div className={`experience__stack experience__stack--${variant}`}>
      <span className="experience__stack-label">{label}</span>
      <div className="experience__stack-tags">
        {items.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          Where I&apos;ve <em>worked</em>
        </motion.h2>

        <div className="experience__timeline">
          {experience.map((job, i) => (
            <motion.article
              key={job.company}
              className="experience__item card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="experience__marker" />
              <div className="experience__content">
                <div className="experience__header">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="experience__company">
                      {job.company}
                      <span className="experience__location"> · {job.location}</span>
                    </p>
                  </div>
                  <span className="experience__period">{job.period}</span>
                </div>

                <div className="experience__stacks">
                  <StackGroup label="Frontend" items={job.stacks.frontend} variant="fe" />
                  <StackGroup label="Backend" items={job.stacks.backend} variant="be" />
                  <StackGroup label="Tools" items={job.stacks.tools} variant="tools" />
                </div>

                <ul className="experience__highlights">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
