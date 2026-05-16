import { motion } from 'framer-motion'
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { profile } from '../data/resume'
import './Contact.css'

const links = [
  { icon: HiOutlineMail, href: `mailto:${profile.email}`, label: profile.email, text: 'Email' },
  { icon: HiOutlinePhone, href: `tel:${profile.phone.replace(/\s/g, '')}`, label: profile.phone, text: 'Phone' },
  { icon: FaLinkedin, href: profile.linkedin, label: 'LinkedIn', text: 'Connect' },
  { icon: FaGithub, href: profile.github, label: 'GitHub', text: 'Repositories' },
  { icon: SiLeetcode, href: profile.leetcode, label: 'LeetCode', text: 'deepa' },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="contact__wrapper card"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact__content">
            <p className="section-label">Contact</p>
            <h2 className="contact__title">
              Let&apos;s build something <em className="gradient-text">together</em>
            </h2>
            <p className="contact__desc">
              Open to internships, collaborations, and interesting projects. Reach out anytime.
            </p>
            <a href={`mailto:${profile.email}`} className="btn btn-primary contact__cta">
              <HiOutlineMail />
              Send an email
            </a>
          </div>

          <div className="contact__links">
            {links.map(({ icon: Icon, href, label, text }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact__link"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="contact__link-icon">
                  <Icon />
                </span>
                <span className="contact__link-text">
                  <span className="contact__link-label">{text}</span>
                  <span className="contact__link-value">{label}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
