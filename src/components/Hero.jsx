import { motion } from 'framer-motion'
import { HiArrowDown, HiOutlineMail } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import { profile, heroStats, education } from '../data/resume'
import './Hero.css'

const socials = [
  { icon: FaLinkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: FaGithub, href: profile.github, label: 'GitHub' },
  { icon: SiLeetcode, href: profile.leetcode, label: 'LeetCode' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="hero__badge-dot" />
            Available for opportunities
          </motion.span>

          <h1 className="hero__title">
            Hi, I&apos;m{' '}
            <span className="hero__name">{profile.name.split(' ')[0]}</span>
            <br />
            <span className="gradient-text">{profile.name.split(' ')[1]}</span>
          </h1>

          <p className="hero__role">
            {profile.role} @ {profile.company}
            <span className="hero__location"> · {profile.location}</span>
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__stack-pills">
            <span className="hero__pill hero__pill--fe">Frontend</span>
            <span className="hero__pill hero__pill--be">Backend</span>
            <span className="hero__pill hero__pill--fs">Full-Stack</span>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              View my work
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-outline">
              <HiOutlineMail />
              Email me
            </a>
          </div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__card card">
            <motion.div
              className="hero__avatar"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              DG
            </motion.div>
            <div className="hero__stats">
              {heroStats.map((stat, i) => (
                <div key={stat.label} className="hero__stat-wrap">
                  {i > 0 && <div className="hero__stat-divider" />}
                  <div className="hero__stat">
                    <span className="hero__stat-value">{stat.value}</span>
                    <span className="hero__stat-label">{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="hero__card-note">
              B.Tech CSE · {education.school}
            </p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <HiArrowDown />
      </motion.a>
    </section>
  )
}
