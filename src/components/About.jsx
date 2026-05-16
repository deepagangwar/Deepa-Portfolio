import { motion } from 'framer-motion'
import { education, expertise } from '../data/resume'
import './About.css'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.p
          className="section-label"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          About
        </motion.p>
        <motion.h2
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
        >
          Education & <em>expertise</em>
        </motion.h2>

        <div className="about__grid">
          <motion.article
            className="about__edu card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
          >
            <div className="about__edu-header">
              <span className="about__icon">🎓</span>
              <div>
                <h3>{education.school}</h3>
                <p className="about__location">{education.location}</p>
                <p className="about__period">{education.period}</p>
              </div>
            </div>
            <p className="about__degree">{education.degree}</p>
            <div className="about__coursework">
              <h4>Core concepts</h4>
              <ul>
                {education.coursework.map((course) => (
                  <li key={course}>
                    <span className="about__bullet" />
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>

          <motion.div
            className="about__expertise"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={3}
          >
            <h3 className="about__expertise-title">What I do</h3>
            {expertise.map((item, i) => (
              <motion.div
                key={item.title}
                className="about__expertise-card card"
                variants={fadeUp}
                custom={i + 4}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
