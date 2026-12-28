import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMenu, FiX } from 'react-icons/fi';
import { profile } from '../../Data/portfolioData';

const navigation = [{ id: 'work', label: 'Work' }, { id: 'about', label: 'About' }, { id: 'expertise', label: 'Toolkit' }, { id: 'contact', label: 'Contact' }];

export function updatePageMetadata(title, description, path = '/') {
  document.title = title;
  const url = `https://s-m-zubayer-portfolio.netlify.app${path}`;
  const values = { 'meta[name="description"]': description, 'meta[property="og:title"]': title, 'meta[property="og:description"]': description, 'meta[property="og:url"]': url, 'meta[name="twitter:title"]': title, 'meta[name="twitter:description"]': description };
  Object.entries(values).forEach(([selector, value]) => document.querySelector(selector)?.setAttribute('content', value));
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
}

export function Reveal({ children, className = '', delay = 0, ...props }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }} {...props}>{children}</motion.div>;
}

export function ExternalLink({ href, children, className = '', ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}</a>;
}

export function SiteNav() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const restoreMenuFocus = useRef(false);
  const previousPath = useRef(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30 });

  useEffect(() => {
    setOpen(false);
    let cancelled = false;
    let frame;
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    // Fonts and fixed image dimensions keep deep links stable on a fresh load.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        const section = location.hash && document.getElementById(location.hash.slice(1));
        if (section) {
          section.scrollIntoView({ behavior: samePage && !reduced ? 'smooth' : 'auto', block: 'start' });
          const heading = section.querySelector('h1, h2') || section;
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    });
    if (location.pathname === '/') {
      updatePageMetadata('S M Zubayer — Full-Stack Developer', 'S M Zubayer, a JavaScript-first full-stack developer building React interfaces, Node.js APIs, warehouse ERP, AI customer support and marketplace applications.');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id === 'personal' ? 'work' : entry.target.id); });
      }, { rootMargin: '-15% 0px -65% 0px' });
      ['home', 'work', 'personal', 'about', 'expertise', 'contact'].forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      });
      return () => { cancelled = true; cancelAnimationFrame(frame); observer.disconnect(); };
    }
    setActive('work');
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [location.pathname, location.hash, location.key, reduced]);

  useEffect(() => {
    if (!open) return undefined;
    const toggleButton = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => menuRef.current?.querySelector('a')?.focus());
    const handleKey = (event) => {
      if (event.key === 'Escape') { restoreMenuFocus.current = true; setOpen(false); return; }
      if (event.key !== 'Tab') return;
      const elements = [toggleRef.current, ...menuRef.current.querySelectorAll('a')].filter(Boolean);
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const handleResize = () => { if (window.innerWidth >= 800) setOpen(false); };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
      if (restoreMenuFocus.current) toggleButton?.focus({ preventScroll: true });
    };
  }, [open]);

  const closeMenu = () => { restoreMenuFocus.current = false; setOpen(false); };
  const links = navigation.map(({ id, label }) => <Link key={id} to={`/#${id}`} className={active === id ? 'nav-link is-active' : 'nav-link'} aria-current={active === id ? 'location' : undefined} onClick={closeMenu}>{label}</Link>);

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="site-container header-inner">
        <Link to="/" className="wordmark" aria-label="S M Zubayer home"><span className="brand-symbol">z<span>.</span></span><span>ZUBAYER<span className="wordmark-note">DEVELOPER / BUILDER</span></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <a className="nav-resume" href="/resume.pdf" download="S M Zubayer - Full Stack Developer - CV.pdf">Résumé <FiDownload aria-hidden="true" /></a>
        <button ref={toggleRef} className="menu-toggle" onClick={() => { restoreMenuFocus.current = true; setOpen(!open); }} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <FiX /> : <FiMenu />}</button>
      </div>
      <motion.div className="reading-progress" style={{ scaleX: reduced ? scrollYProgress : progress }} aria-hidden="true" />
    </header>
    {open && <div className="menu-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
    <nav id="mobile-navigation" ref={menuRef} className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!open}>{links}<a href="/resume.pdf" download="S M Zubayer - Full Stack Developer - CV.pdf" onClick={() => setOpen(false)}>Download résumé <FiDownload aria-hidden="true" /></a><span className="mobile-menu-note">Let’s make something useful.</span></nav>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="site-container footer-inner"><Link to="/" className="footer-signature">Zubayer<span>.</span></Link><p>Thoughtfully built with React. <span>© {new Date().getFullYear()} S M Zubayer</span></p><div className="footer-links"><ExternalLink href={profile.github} aria-label="GitHub profile"><FiGithub /></ExternalLink><ExternalLink href={profile.linkedin} aria-label="LinkedIn profile"><FiLinkedin /></ExternalLink><a href={`mailto:${profile.email}`} aria-label="Email S M Zubayer"><FiArrowUpRight /></a></div></div></footer>;
}
