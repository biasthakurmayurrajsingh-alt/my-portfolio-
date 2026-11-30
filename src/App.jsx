import { useState } from 'react'
import ArchitectureWalkthrough from './ArchitectureWalkthrough'
import { Activity, Binary, BrainCircuit, ChevronDown, Cloud, Code2, Database, Github, GraduationCap, Linkedin, Mail, Menu, Network, ScanSearch, ShieldCheck, X } from 'lucide-react'
import { experience, profile, projects, skills } from './portfolio'

const surnameStart = profile.name.lastIndexOf(' ')
const givenNames = profile.name.slice(0, surnameStart)
const surname = profile.name.slice(surnameStart + 1)

const navigation = [['projects', 'Work'], ['architecture', 'Architecture'], ['experience', 'Experience'], ['skills', 'Skills'], ['about', 'About']]
const projectIcons = [Network, ScanSearch, Activity]
const skillIcons = [BrainCircuit, Database, Code2, Binary, Cloud, ShieldCheck]

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="wrap nav-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)}><span>MR</span> Mayur Raj</a>
        <button className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main navigation" data-open={open}>
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  )
}

function IntelligenceEngine() {
  return (
    <aside className="intelligence-engine" aria-labelledby="intelligence-engine-title">
      <h2 id="intelligence-engine-title" className="eyebrow">Intelligence engine</h2>
      <div className="orbit" aria-hidden="true">
        <div className="orb" />
        <span className="planet cyan" />
        <span className="planet violet" />
        <span className="planet silver" />
      </div>
      <p>Agents · Retrieval · Machine learning</p>
      <label className="orbit-control"><input type="checkbox" /> Pause animation</label>
    </aside>
  )
}

function SectionHeading({ label, children }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{children}</h2></div>
}

function ProjectCard({ project, Icon }) {
  return (
    <article className="project-card">
      <div className="project-art" aria-hidden="true"><div className="art-shape" /><Icon size={46} strokeWidth={1.35} /></div>
      <div className="project-body">
        <p className="eyebrow project-sector">{project.sector} / {project.client}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <details>
          <summary aria-label={`Case study: ${project.title}`}>Case study <ChevronDown size={17} aria-hidden="true" /></summary>
          <div className="case-details">
            <h4>Engineering contribution</h4><p>{project.contribution}</p>
            <h4>Outcome</h4><p>{project.outcome}</p>
          </div>
        </details>
      </div>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home">
          <div className="wrap hero-inner grid items-center">
            <div className="hero-copy">
              <p className="eyebrow hero-role"><span className="signal" /> {profile.title}</p>
              <h1>{givenNames}<span className="hero-surname"> {surname}</span></h1>
              <p className="hero-summary">I build enterprise AI systems that help teams find reliable information, coordinate work across agents, and operate those services in production.</p>
              <div className="flex flex-wrap gap-3">
                <a className="button button-primary" href="#architecture">Enter architecture explorer</a>
                <a className="button button-secondary" href="#projects">View case studies</a>
                <a className="button button-secondary" href="#contact">Get in touch</a>
              </div>
            </div>
            <IntelligenceEngine />
            <a className="hero-tile" href="#projects"><BrainCircuit aria-hidden="true" /><span><strong>Core expertise</strong><small>Agentic AI · Retrieval · Applied machine learning</small></span></a>
            <a className="hero-tile hero-tile-ml" href="#skills"><Activity aria-hidden="true" /><span><strong>Technology ecosystem</strong><small>Python · LangGraph · GraphRAG · FastAPI · Vertex AI · Azure ML</small></span></a>
          </div>
        </section>

        <section id="projects" className="section wrap">
          <SectionHeading label="Selected work">AI systems in practice</SectionHeading>
          <div className="project-grid grid gap-5">
            {projects.map((project, index) => <ProjectCard key={project.title} project={project} Icon={projectIcons[index]} />)}
          </div>
        </section>

        <ArchitectureWalkthrough />

        <section id="experience" className="section section-tint">
          <div className="wrap split-layout grid">
            <SectionHeading label="Client engagements">Experience</SectionHeading>
            <ol className="timeline">
              {experience.map(({ client, role, period, location, highlights }) => (
                <li key={client}>
                  <p className="eyebrow date">{period}</p>
                  <h3>{role}</h3>
                  <p className="client">{client}{location && ` · ${location}`}</p>
                  <ul className="highlights">{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="section wrap">
          <SectionHeading label="Technical skills">Tools and methods</SectionHeading>
          <div className="skill-grid grid gap-4">
            {skills.map(([name, stack], index) => {
              const Icon = skillIcons[index]
              return <article className="skill-card" key={name}><Icon size={23} aria-hidden="true" /><h3>{name}</h3><p>{stack}</p></article>
            })}
          </div>
        </section>

        <section id="about" className="section section-tint">
          <div className="wrap split-layout grid">
            <SectionHeading label="Background">About me</SectionHeading>
            <div className="about-copy">
              <p>I’m a Senior AI ML Engineer with a background in Python backend development, data engineering, and applied machine learning. My client work spans healthcare, financial services, government, and industrial analytics.</p>
              <p>I focus on how these systems behave in production. For language models, that means designing for evidence-grounded responses, human review, and traceability. For predictive models, it means validating inputs and monitoring how performance changes over time.</p>
              <div id="education" className="education"><GraduationCap aria-hidden="true" /><div><h3>Education</h3><p>Parul University</p><p>Bachelor of Technology in Information Technology</p></div></div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact section">
          <div className="wrap">
            <SectionHeading label="Contact">Let’s connect</SectionHeading>
            <p>For AI engineering roles or conversations about enterprise AI and machine learning.</p>
            <div className="contact-links flex flex-wrap gap-3">
              <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={19} aria-hidden="true" /> Email me</a>
              <a className="button button-secondary" href={profile.linkedin}><Linkedin size={19} aria-hidden="true" /> LinkedIn</a>
              <a className="button button-secondary" href={profile.github}><Github size={19} aria-hidden="true" /> GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="wrap"><span>{profile.name}</span><a href="#home">Back to top</a></div></footer>
    </>
  )
}
