import { motion } from 'framer-motion'
import { HiExternalLink } from 'react-icons/hi'
import { projects } from '../data/resume'
import './Projects.css'

function ProjectStacks({ stacks }) {
  return (
    <div className="projects__stacks">
      <div className="projects__stack-group projects__stack-group--fe">
        <span className="projects__stack-label">Frontend</span>
        <div className="projects__stack-tags">
          {stacks.frontend.map((t) => (
            <span key={t} className="tag tag--fe">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="projects__stack-group projects__stack-group--be">
        <span className="projects__stack-label">Backend</span>
        <div className="projects__stack-tags">
          {stacks.backend.map((t) => (
            <span key={t} className="tag tag--be">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          Things I&apos;ve <em>built</em>
        </motion.h2>
        <p className="projects__intro">
          Each project is built with both frontend and backend stacks — tailored for full-stack,
          frontend-focused, or backend-focused roles.
        </p>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className={`projects__card card ${project.featured ? 'projects__card--featured' : ''}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
            >
              <div className="projects__card-top">
                <div>
                  <span className="projects__period">{project.period}</span>
                  <h3>{project.title}</h3>
                  <p className="projects__subtitle">{project.subtitle}</p>
                </div>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects__link"
                    aria-label={`Visit ${project.title}`}
                  >
                    <HiExternalLink />
                  </a>
                )}
              </div>

              <ProjectStacks stacks={project.stacks} />

              <ul className="projects__highlights">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__live"
                >
                  View live site
                  <HiExternalLink />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
