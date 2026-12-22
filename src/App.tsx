import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Sparkles } from 'lucide-react'

const projects = [
  { number: '01', title: 'Project One', type: 'MACHINE LEARNING', description: 'Add a short explanation of a machine learning project you have built, the problem it solves, and what you learned.', tags: ['Python', ' scikit-learn'], link: 'https://github.com/' },
  { number: '02', title: 'Project Two', type: 'AI / DEEP LEARNING', description: 'Replace this with a project description. Highlight the model, dataset, or interesting technical decision behind it.', tags: ['Python', 'PyTorch'], link: 'https://github.com/' },
  { number: '03', title: 'Project Three', type: 'SOFTWARE / EXPERIMENT', description: 'Showcase another project, experiment, or useful tool. A clear outcome is more compelling than a long list of features.', tags: ['TypeScript', 'React'], link: 'https://github.com/' },
]

const skills = ['Python', 'Machine Learning', 'Data Analysis', 'NumPy', 'Pandas', 'Scikit-learn', 'Deep Learning', 'Git']

function App() {
  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#home">AC<span>.</span></a>
        <div className="nav-links"><a href="#about">About</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div>
        <a className="nav-cta" href="#contact">LET'S CONNECT <ArrowUpRight size={14} /></a>
        <a className="mobile-menu" href="#contact" aria-label="Contact"><Menu /></a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
            <span className="status-dot" /> PORTFOLIO / 2026
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .1 }}>
            AAYUSH<br /><span>CHAUDHARY</span>
          </motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
            <p className="hero-role">AI / ML STUDENT <span>—</span> CURIOUS BY NATURE.</p>
            <p className="hero-intro">Exploring the space between data, intelligence, and ideas. Learning deeply. Building thoughtfully.</p>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </div>
        <div className="hero-index">01 — 04</div>
      </section>

      <section className="section about" id="about">
        <div className="section-kicker"><span>01 / THE INTRODUCTION</span><span>ABOUT ME</span></div>
        <div className="about-grid">
          <h2>Curiosity is<br />my <em>starting point.</em></h2>
          <div className="about-copy">
            <p className="lead">I'm Aayush, an AI/ML student interested in how intelligent systems can help solve meaningful problems.</p>
            <p>This is where I'll share what I'm learning, the projects I'm experimenting with, and the ideas I'm exploring. I'm currently growing my skills in programming, machine learning, and data-driven problem solving.</p>
            <div className="about-note"><Sparkles size={16} /><span>OPEN TO LEARNING, COLLABORATION & NEW IDEAS</span></div>
          </div>
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>PROJECT ARCHIVE</span></div>
        <div className="section-heading"><h2>Things I've <em>built.</em></h2><span className="muted">A FEW OF MY EXPERIMENTS</span></div>
        <div className="project-list">
          {projects.map((project) => <motion.article className="project" key={project.number} whileHover={{ x: 7 }} transition={{ duration: .2 }}>
            <span className="project-number">{project.number}</span>
            <div className="project-main"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag.trim()}</span>)}</div></div>
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={'Open ' + project.title}><ArrowUpRight /></a>
          </motion.article>)}
        </div>
        <p className="edit-hint">NOTE: These are starter placeholders. Replace them with your real projects and links.</p>
      </section>

      <section className="section skills" id="skills">
        <div className="section-kicker"><span>03 / THE TOOLKIT</span><span>SKILLS & INTERESTS</span></div>
        <div className="skills-grid"><h2>Always in<br /><em>progress.</em></h2><div><p className="lead">Tools and topics I'm learning and working with.</p><div className="skill-cloud">{skills.map(skill => <span key={skill}>{skill}</span>)}</div><p className="edit-hint">Edit this list to reflect your current skills accurately.</p></div></div>
      </section>

      <section className="contact" id="contact">
        <div className="section-kicker"><span>04 / THE NEXT CHAPTER</span><span>GET IN TOUCH</span></div>
        <p className="contact-overline">HAVE AN IDEA OR WANT TO CONNECT?</p>
        <h2>Let's make<br /><em>something matter.</em></h2>
        <a className="contact-button" href="mailto:your.email@example.com">SAY HELLO <ArrowUpRight /></a>
        <div className="footer">
          <a className="wordmark" href="#home">AC<span>.</span></a>
          <span>DESIGNED & BUILT BY AAYUSH CHAUDHARY</span>
          <div className="socials"><a href="https://github.com/coldexaayush-ice" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:your.email@example.com" aria-label="Email"><Mail /></a></div>
          <span>© 2026</span>
        </div>
      </section>
    </main>
  )
}

export default App