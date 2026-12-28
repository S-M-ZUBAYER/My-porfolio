import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiBookOpen, FiCheck, FiCheckCircle, FiCode, FiCopy, FiDownload, FiGithub, FiLayers, FiLinkedin, FiMail, FiMapPin, FiPause, FiPlay, FiSend, FiServer } from 'react-icons/fi';
import { personalProject, profile, skillGroups, workProjects } from '../../Data/portfolioData';
import { ExternalLink, Reveal } from './Layout';
import portrait from '../../assets/selected-work/zubayer-portrait.png';
import javascript from '../../assets/javascript.png';
import reactLogo from '../../assets/react.png';
import nodeLogo from '../../assets/node.png';
import mysql from '../../assets/Mysql.jpeg';
import typescript from '../../assets/Typescript.png';
import tailwind from '../../assets/tailwind.png';

const technologies = [{ label: 'JavaScript', image: javascript }, { label: 'React', image: reactLogo }, { label: 'Node.js', image: nodeLogo }, { label: 'MySQL', image: mysql }, { label: 'TypeScript', image: typescript }, { label: 'Tailwind CSS', image: tailwind }];
const categories = ['All work', 'ERP & operations', 'AI & APIs', 'HR & support', 'Commerce & printing'];

function SectionHeading({ number, label, title, children }) {
  return <Reveal className="section-heading"><div><p className="eyebrow"><span>{number}</span> {label}</p><h2>{title}</h2></div>{children && <div className="section-intro">{children}</div>}</Reveal>;
}

function Hero() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const animatePreview = !reduced && !paused;
  return <section id="home" className="hero section-anchor">
    <div className="site-container hero-grid">
      <Reveal className="hero-copy"><p className="eyebrow hero-availability"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p><h1>Hi, I’m Zubayer.<br />I make complex<br /><em>work feel simple.</em></h1><p className="hero-description">A JavaScript-first <strong>full-stack developer</strong> building useful interfaces, reliable APIs and software that helps people get things done.</p><div className="hero-actions"><Link className="button button-primary" to="/#work">Explore my work <FiArrowDown aria-hidden="true" /></Link><a className="button button-outline" href="/resume.pdf" download="S M Zubayer - Full Stack Developer - CV.pdf">Download CV <FiDownload aria-hidden="true" /></a></div><div className="hero-footnote"><span className="tiny-portrait"><img src={portrait} alt="" /></span><span>Full-stack developer at<br /><strong>THT-Space Electrical Company Ltd.</strong></span><span className="hero-experience"><strong>3+</strong> years of experience</span></div></Reveal>
      <Reveal className="hero-visual" delay={0.15}>
        <div className="hero-grid-pattern" aria-hidden="true" /><span className="hero-annotation">A little preview of what I build <FiArrowDown aria-hidden="true" /></span>
        <motion.div className="hero-browser" animate={animatePreview ? { y: [0, -8, 0], rotate: [-2, -1, -2] } : { y: 0, rotate: reduced ? 0 : -2 }} transition={animatePreview ? { duration: 7, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
          <div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span><span>warehouse / overview</span><FiLayers aria-hidden="true" /></div>
          <Link to="/projects/warehouse-erp" aria-label="Explore Warehouse Management ERP"><img src={workProjects[0].image} alt="Warehouse ERP dashboard with inventory and order analytics" className="hero-dashboard" fetchPriority="high" width="1920" height="911" /></Link>
          <div className="hero-browser-footer"><span><span className="status-dot" /> FULL-STACK ERP</span><Link to="/projects/warehouse-erp" aria-label="View warehouse ERP project"><FiArrowUpRight /></Link></div>
        </motion.div>
        <motion.div className="floating-note note-api" animate={animatePreview ? { y: [0, 7, 0] } : { y: 0 }} transition={animatePreview ? { duration: 6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}><span className="note-icon"><FiServer /></span><div><strong>Interface ↔ API ↔ Data</strong><span>Built to work together.</span></div><FiCheckCircle aria-hidden="true" /></motion.div>
        <div className="floating-note note-code"><FiCode aria-hidden="true" /><span>JavaScript is my home base.<br /><strong>TypeScript is in the toolkit, too.</strong></span></div>
        <span className="hero-orbit orbit-one" aria-hidden="true" /><span className="hero-orbit orbit-two" aria-hidden="true" />
        {!reduced && <button type="button" className="motion-control" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}{paused ? 'Resume motion' : 'Pause motion'}</button>}
      </Reveal>
    </div>
    <div className="site-container technology-strip"><span>GOOD IDEAS.<br /><strong>FAMILIAR TOOLS.</strong></span><div className="technology-logos">{technologies.map((technology) => <span key={technology.label}><img src={technology.image} alt="" width="26" height="26" /><span>{technology.label}</span></span>)}</div><Link to="/#expertise" className="strip-more" aria-label="See my complete toolkit"><FiArrowDown /></Link></div>
  </section>;
}

function ProjectCard({ project, index }) {
  const reduced = useReducedMotion();
  return <motion.article initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : Math.min(index * 0.035, 0.15) }} className={`project-card ${index === 0 ? 'project-card-wide' : ''}`}>
    <Link to={`/projects/${project.slug}`} className={`project-preview tone-${project.tone}`} tabIndex={-1} aria-hidden="true"><span className="project-preview-label">{project.category}</span><img src={project.image} alt="" loading="lazy" width="1440" height="810" /><span className="preview-arrow"><FiArrowUpRight /></span></Link>
    <div className="project-card-body"><p className="project-kicker"><span>{project.number}</span>{project.subtitle}</p><h3><Link to={`/projects/${project.slug}`}>{project.title}<FiArrowUpRight aria-hidden="true" /></Link></h3><p>{project.summary}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
  </motion.article>;
}

function SelectedWork() {
  const [filter, setFilter] = useState('All work');
  const [expanded, setExpanded] = useState(false);
  const matching = filter === 'All work' ? workProjects : workProjects.filter((project) => project.category === filter);
  const visible = filter === 'All work' && !expanded ? matching.slice(0, 5) : matching;
  return <section id="work" className="section section-anchor work-section"><div className="site-container">
    <SectionHeading number="01" label="SELECTED WORK" title={<>Good software starts<br />with a real problem<span className="accent-period">.</span></>}><p>Warehouse operations, customer support, shipping labels and the workflows in between. Here’s what I’ve been building at THT-Space.</p><ExternalLink className="text-link" href={`${profile.github}?tab=repositories`}>Explore GitHub <FiArrowUpRight /></ExternalLink></SectionHeading>
    <Reveal className="project-filters"><div className="filter-buttons" role="group" aria-label="Filter work by category">{categories.map((category) => <button key={category} aria-pressed={filter === category} className={filter === category ? 'is-selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div><span className="project-count" role="status" aria-live="polite">{visible.length} projects</span></Reveal>
    <div className="projects-grid">{visible.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    {filter === 'All work' && <div className="work-more"><button className="button button-outline" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? 'Show selected work' : 'More from my workbench'}<FiArrowDown className={expanded ? 'rotate-up' : ''} aria-hidden="true" /></button><span>{expanded ? 'A closer look at the work behind the résumé.' : 'Customer support, task management, commerce & app APIs.'}</span></div>}
  </div></section>;
}

function PersonalProject() {
  return <section id="personal" className="section-anchor personal-section"><div className="site-container"><Reveal className="personal-panel"><div className="personal-copy"><p className="eyebrow"><span className="little-star">✳</span> BUILT ON MY OWN TIME</p><span className="personal-status"><span className="status-dot" /> Personal project · In development</span><h2>A shared space.<br /><em>A closer family.</em></h2><p>{personalProject.summary}</p><div className="personal-features"><span><FiCheck /> Family trees & member records</span><span><FiCheck /> Events, messages & shared plans</span><span><FiCheck /> Qurbani, finance & welfare</span></div><div className="tag-list">{personalProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link to="/projects/family-management" className="button button-lime">Meet the Family Management System <FiArrowUpRight /></Link><p className="personal-disclaimer">My personal project, separate from my work at THT-Space.</p></div><div className="personal-visual"><div className="personal-window-bar"><span className="browser-dots"><i /><i /><i /></span><span>family / overview</span><span>বাংলা / EN</span></div><Link to="/projects/family-management" aria-label="Explore the personal Family Management System project"><img src={personalProject.image} alt="Family Management System dashboard with member records and Qurbani planning" loading="lazy" width="1920" height="911" /></Link><div className="personal-caption"><FiLayers /><span>Many families. Their own workspace.</span><span>REACT + TYPESCRIPT</span></div></div></Reveal></div></section>;
}

function About() {
  return <section id="about" className="section section-anchor about-section"><div className="site-container about-grid"><Reveal className="about-portrait"><div className="portrait-paper"><span className="portrait-label">THE PERSON BEHIND THE CODE</span><img src={portrait} alt="S M Zubayer in a suit and tie" loading="lazy" width="254" height="254" /><div className="portrait-signature">Zubayer<span>.</span></div><span className="portrait-location"><FiMapPin /> Saidpur, Bangladesh</span></div><span className="portrait-sticker"><FiCode /> Always building.<br />Always learning.</span></Reveal><Reveal className="about-copy" delay={0.1}><p className="eyebrow"><span>02</span> A LITTLE ABOUT ME</p><h2>I like the whole picture.<br /><em>And the small details.</em></h2><p>I’m S M Zubayer, a full-stack developer with 3+ years of professional experience. JavaScript is my main language, and I enjoy connecting a clear React interface to the APIs and data that make it useful.</p><p>At THT-Space Electrical Company Ltd., I develop business applications, lead the web development team and deploy frontend and backend services on Windows Server. My work spans warehouse ERP, marketplace printing, company operations and AI customer support.</p><p>Outside work, I’m building the Family Management System. I’m also deepening my existing skills and starting to learn <strong>Retrieval-Augmented Generation (RAG)</strong>.</p><div className="about-values"><span><FiLayers /> Frontend to backend</span><span><FiCheckCircle /> Care for everyday users</span><span><FiBookOpen /> Curious by default</span></div><ExternalLink href={profile.linkedin} className="text-link">A little more on LinkedIn <FiArrowUpRight /></ExternalLink></Reveal></div></section>;
}

function Toolkit() {
  return <section id="expertise" className="section section-anchor toolkit-section"><div className="site-container"><SectionHeading number="03" label="MY TOOLKIT" title={<>The right tools.<br /><em>The willingness to learn.</em></>}><p>JavaScript comes first. These are the technologies I use, have worked with and am exploring next.</p></SectionHeading><div className="skill-grid">{skillGroups.map((group, index) => <Reveal key={group.title} className={`skill-group skill-group-${index}`} delay={index * 0.08}><span className="skill-icon">{index === 0 ? <FiCode /> : index === 1 ? <FiLayers /> : <FiServer />}</span><p className="eyebrow">{group.label}</p><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item} className={item === 'JavaScript (ES6+)' ? 'primary-skill' : ''}>{item}</span>)}</div></Reveal>)}</div><Reveal className="learning-note"><span className="learning-icon"><FiBookOpen /></span><div><span className="eyebrow">CURRENTLY LEARNING</span><h3>Retrieval-Augmented Generation <span>(RAG)</span></h3><p>Starting to explore how retrieval can give language models more relevant context, while continuing to improve my existing stack.</p></div><span className="learning-scribble" aria-hidden="true">stay curious ↗</span></Reveal></div></section>;
}

function Experience() {
  return <section className="section experience-section"><div className="site-container experience-grid"><Reveal><p className="eyebrow"><span>04</span> THE JOURNEY SO FAR</p><h2>Learning by doing.<br /><em>Growing through work.</em></h2><p className="experience-intro">Software engineering, real business workflows and a steady appetite for learning.</p><a className="text-link" href="/resume-ats.pdf" download="S M Zubayer - Full Stack Developer - ATS CV.pdf">Download ATS résumé <FiDownload /></a></Reveal><div className="timeline"><Reveal className="timeline-item"><div className="timeline-date">FEB 2023 — PRESENT<span className="timeline-current">Current role</span></div><h3>Full Stack Web Developer</h3><p className="timeline-company">THT-Space Electrical Company Ltd.</p><p>React interfaces, Node.js APIs and business services. Web team leadership, delivery coordination and Windows Server deployment.</p></Reveal><Reveal className="timeline-item"><div className="timeline-date">SEP — DEC 2022</div><h3>Full Stack Web Developer <span>· Contract</span></h3><p className="timeline-company">Ashte IT Foundation · Remote</p><p>Developed React websites and Node.js APIs for the company’s applications.</p></Reveal><Reveal className="timeline-item"><div className="timeline-date">2019 — 2022</div><h3>Software Engineering</h3><p className="timeline-company">Hubei University of Technology · Wuhan, China</p><p>CGPA 3.80 / 4.00. Received the International Outstanding Student Scholarship twice.</p></Reveal></div></div></section>;
}

function Contact() {
  const [copyState, setCopyState] = useState('');
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopyState('Email copied'); }
    catch { setCopyState('Please select and copy the email address.'); }
  };
  return <section id="contact" className="section section-anchor contact-section"><div className="site-container contact-grid"><Reveal className="contact-copy"><p className="eyebrow"><span>05</span> LET’S CONNECT</p><h2>Have a project in mind?<br /><em>Let’s build it well.</em></h2><p>I’m open to full-stack, backend and product engineering opportunities. If the work needs a thoughtful interface and solid APIs, I’d love to hear about it.</p><div className="email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button onClick={copyEmail} aria-label="Copy email address">{copyState === 'Email copied' ? <FiCheck /> : <FiCopy />}</button></div><span className="copy-status" role="status" aria-live="polite">{copyState}</span><div className="contact-socials"><ExternalLink href={profile.github}><FiGithub /> GitHub <FiArrowUpRight /></ExternalLink><ExternalLink href={profile.linkedin}><FiLinkedin /> LinkedIn <FiArrowUpRight /></ExternalLink><a href={`mailto:${profile.email}`}><FiMail /> Email <FiArrowUpRight /></a></div><p className="contact-location"><FiMapPin /> Based in Saidpur, Bangladesh.</p></Reveal><Reveal className="contact-form-panel" delay={0.12}><div className="form-heading"><span className="note-icon"><FiSend /></span><div><h3>Start a conversation</h3><p>A few details are a good place to begin.</p></div></div><form action="https://getform.io/f/ba6860d9-ca53-4bd8-95fc-308a5735f439" method="POST"><div className="form-row"><div><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="What should I call you?" required maxLength={120} /></div><div><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></div></div><label htmlFor="contact-message">What are you working on?</label><textarea id="contact-message" name="message" rows={5} placeholder="Tell me a little about the project or opportunity…" required minLength={10} maxLength={5000} /><button type="submit" className="button button-primary">Send message <FiArrowUpRight /></button><p className="form-note">Prefer your own email app? <a href={`mailto:${profile.email}`}>Email me directly.</a></p></form></Reveal></div></section>;
}

export default function PortfolioHome() {
  return <><Hero /><SelectedWork /><PersonalProject /><About /><Toolkit /><Experience /><Contact /></>;
}
