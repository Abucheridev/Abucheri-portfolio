import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Github, Layers3, Mail, Menu, MessageCircle, Terminal, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { contact, projects, skillGroups } from './content';
import { OrbitArtwork, ProjectArtwork } from './visuals';

const navItems = ['Work', 'About', 'Skills', 'Contact'];

function Navigation() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <header className="site-header"><div className="nav-wrap">
    <a className="wordmark" href="#home" aria-label="Abucheri Amateshe home">AA<span>.</span></a>
    <nav aria-label="Main navigation" className="desktop-nav">{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
    <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
    {ready && <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>}
  </div><nav id="mobile-navigation" aria-label="Mobile navigation" className={`mobile-nav ${open ? 'is-open' : ''}`} hidden={!open}>{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}<ArrowUpRight size={18} /></a>)}</nav></header>;
}

function SectionHeading({ number, label, title, text }: { number: string; label: string; title: string; text?: string }) {
  return <div className="section-heading"><div><div className="eyebrow"><span>{number}</span> {label}</div><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  return <article className={`project-card motif-${project.motif}`}>
    <ProjectArtwork id={project.id} />
    <div className="project-copy"><div className="project-category"><span>0{index + 1} / {project.category}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div>
    <Dialog><DialogTrigger asChild><button className="project-button" aria-label={`Explore ${project.name}`}>Explore project <ArrowUpRight size={18} /></button></DialogTrigger><DialogContent className={`project-dialog motif-${project.motif}`}><span className="eyebrow">PROJECT NOTES / {project.status}</span><DialogTitle className="dialog-title">{project.name}</DialogTitle><DialogDescription className="dialog-description">{project.detail}</DialogDescription><h4>What it brings together</h4><ul className="project-focus">{project.focus.map(focus => <li key={focus}><Check size={16} />{focus}</li>)}</ul><h4>Technologies & direction</h4><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>{project.url ? <a className="button button-primary" href={project.url} target="_blank" rel="noopener noreferrer">View source code <ArrowUpRight size={17} /></a> : <p className="project-link-note">A public project link hasn’t been added yet.</p>}</DialogContent></Dialog>
    </div>
  </article>;
}

function ContactItem({ label, value, displayValue, icon: Icon, kind }: { label: string; value: string; displayValue?: string; icon: typeof Mail; kind: 'email' | 'social' }) {
  const body = <><span className="contact-icon"><Icon size={20} /></span><span><strong>{label}</strong><small>{value ? (displayValue ?? value) : 'Link to be added'}</small></span>{value ? <ArrowUpRight size={20} /> : <span className="contact-soon">NOT ADDED YET</span>}</>;
  return value ? <a className="contact-item" href={kind === 'email' ? `mailto:${value}` : value} {...(kind === 'social' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a> : <div className="contact-item">{body}</div>;
}

export function Portfolio() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.section, .craft-strip, .contact-panel, .project-card, .skill-card');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.body.classList.add('motion-ready');
    targets.forEach((target) => {
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      document.body.classList.remove('motion-ready');
    };
  }, []);

  return <><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main">
    <section className="hero page-wrap" id="home"><div className="hero-copy"><div className="status-chip"><span />Building with purpose</div><p className="hero-intro">HELLO, I’M ABUCHERI AMATESHE <span>↗</span></p><h1>I turn ideas into<br /><span className="headline-accent">digital</span><br /><span className="headline-last">experiences<span className="headline-dot">.</span></span></h1><p className="hero-description">I build thoughtful web applications and digital products — from intuitive interfaces to reliable backend systems.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={19} /></a><a className="button button-outline" href="#contact">Let’s connect <ArrowRight size={18} /></a></div><div className="hero-footnote"><span className="mini-line" />Full-Stack Developer <span className="footnote-dot">·</span> Thoughtful by design</div></div><OrbitArtwork /><a className="scroll-cue" href="#work"><ArrowDown size={15} /> SCROLL TO EXPLORE</a><span className="hero-side-note">DESIGNED WITH INTENTION. BUILT WITH CARE.</span></section>
    <div className="craft-strip"><div className="page-wrap"><span>Ideas with intention.</span><span className="strip-star">✳</span><span>Interfaces with feeling.</span><span className="strip-star">✳</span><span>Systems that make sense.</span><span className="strip-star">✳</span><span>Always evolving.</span></div></div>
    <section className="section page-wrap work-section" id="work"><SectionHeading number="01" label="SELECTED WORK" title="A few ideas, brought to life." text="A selection of projects and products I’ve worked on — each with a different purpose, all built with care." /><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div><p className="work-note"><span className="tiny-dot" /> A mix of developing products, evolving projects and new concepts.</p></section>
    <section className="section about-section" id="about"><div className="page-wrap about-grid"><div><div className="eyebrow"><span>02</span> A LITTLE ABOUT ME</div><h2>Curious mind.<br />Thoughtful builder<span className="coral-text">.</span></h2><div className="about-symbol" aria-hidden="true">&#123;<span>✳</span>&#125;<small>HUMAN FIRST. DEVELOPER SECOND.</small></div></div><div className="about-copy"><p className="about-lead">Good technology starts with<br className="desktop-break" /> understanding people.</p><p>I’m a full-stack developer who enjoys turning practical ideas into useful digital products. My work spans frontend experiences, backend services, databases, application architecture and deployment. I value clean interfaces, dependable functionality and continuous improvement.</p><div className="principles"><div><span className="principle-icon"><Layers3 size={19} /></span><span><h3>Build for people</h3><p>Useful, intuitive experiences come first.</p></span></div><div><span className="principle-icon"><Code2 size={19} /></span><span><h3>Make it reliable</h3><p>Care on the surface. Strength underneath.</p></span></div><div><span className="principle-icon"><Terminal size={19} /></span><span><h3>Keep learning</h3><p>Stay curious. Improve with every iteration.</p></span></div></div></div></div></section>
    <section className="section page-wrap" id="skills"><SectionHeading number="03" label="MY TOOLKIT" title="The right tools. The bigger picture." text="Technologies and tools I’ve worked with, across the journey from an idea to a working product." /><div className="skills-grid">{skillGroups.map(group => <div className="skill-card" key={group.title}><span className="skill-number">/{group.icon}</span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>
    <section className="section page-wrap contact-section" id="contact"><div className="contact-panel"><div className="contact-copy"><div className="eyebrow"><span>04</span> LET’S CONNECT</div><h2>Great things start<br />with a <span>conversation.</span></h2><p>Have an idea, a question, or a collaboration in mind?<br className="desktop-break" /> I’d love to hear what you’re thinking.</p><span className="contact-editor-note">Available for thoughtful collaborations and interesting product ideas.</span></div><div className="contact-links"><ContactItem label="Email" value={contact.email} icon={Mail} kind="email" /><ContactItem label="GitHub" value={contact.github} icon={Github} kind="social" /><ContactItem label="WhatsApp" value={contact.whatsapp} displayValue={contact.whatsappNumber} icon={MessageCircle} kind="social" /></div><span className="contact-spark" aria-hidden="true">✳</span></div></section>
  </main><footer className="page-wrap site-footer"><a className="wordmark" href="#home" aria-label="Back to top">AA<span>.</span></a><span>© {new Date().getFullYear()} Abucheri Amateshe</span><span>Made with intention <span className="lime-text">↗</span></span></footer></>;
}