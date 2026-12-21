import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Github, Layers3, Mail, Menu, MessageCircle, Terminal, X, BriefcaseBusiness, BookOpen, FlaskConical, Bot, Activity, ExternalLink, Send, FileDown, ShieldCheck, RefreshCw } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { contact, projects, skillGroups } from './content';
import { OrbitArtwork, ProjectArtwork } from './visuals';

const navItems = ['Work', 'Lab', 'Insights', 'Services', 'About', 'Contact'];
const githubUser = 'Abucheridev';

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
    <a className="brand-lockup" href="#home" aria-label="Abucheri by Lyryk Technologies home"><span className="brand-name">ABUCHERI<span>.</span></span><span className="brand-byline">BY LYRYK TECHNOLOGIES</span></a>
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

type GithubData = { public_repos: number; followers: number; following: number; html_url: string; name?: string | null };
type RepoData = { name: string; html_url: string; description: string | null; language: string | null; updated_at: string; stargazers_count: number };

function DeveloperDashboard() {
  const [profile, setProfile] = useState<GithubData | null>(null);
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = async () => {
    setLoading(true); setError('');
    try {
      const [p, r] = await Promise.all([
        fetch(`https://api.github.com/users/${githubUser}`),
        fetch(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=4`),
      ]);
      if (!p.ok || !r.ok) throw new Error('GitHub is temporarily limiting or unavailable for this request.');
      setProfile(await p.json());
      setRepos(await r.json());
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not load GitHub activity.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);
  return <section className="section page-wrap" id="activity"><SectionHeading number="05" label="LIVE DEVELOPER DASHBOARD" title="A window into the work." text="Public GitHub profile and repository activity, loaded directly from GitHub. Values update when the dashboard refreshes." />
    <div className="dev-dashboard">
      <div className="dev-stats">
        <div className="dev-stat"><small>PUBLIC REPOSITORIES</small><strong>{loading ? '—' : profile?.public_repos ?? '—'}</strong></div>
        <div className="dev-stat"><small>FOLLOWERS</small><strong>{loading ? '—' : profile?.followers ?? '—'}</strong></div>
        <div className="dev-stat"><small>FOLLOWING</small><strong>{loading ? '—' : profile?.following ?? '—'}</strong></div>
        <button className="refresh-button" onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? 'spin-icon' : ''}/>{loading ? 'Loading' : 'Refresh'}</button>
      </div>
      <div className="repo-panel"><div className="repo-panel-heading"><span><Github size={17}/> RECENT PUBLIC REPOSITORIES</span><a href="https://github.com/Abucheridev?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories <ArrowUpRight size={14}/></a></div>
        {error && <p className="repo-message">{error}</p>}
        {!error && loading && <p className="repo-message">Loading public GitHub activity…</p>}
        {!error && !loading && repos.map(repo => <a className="repo-row" key={repo.name} href={repo.html_url} target="_blank" rel="noopener noreferrer"><span><strong>{repo.name}</strong><small>{repo.description || 'No description provided.'}</small></span><span className="repo-meta">{repo.language || 'Repository'} <span>★ {repo.stargazers_count}</span><ArrowUpRight size={15}/></span></a>)}
      </div>
      <p className="dashboard-footnote"><Activity size={13}/> Live public data from GitHub’s API. Rate limits may occasionally delay updates.</p>
    </div>
  </section>;
}

const labItems = [
  { title: 'Interface experiments', type: 'DESIGN SYSTEMS', description: 'Exploring responsive layouts, interaction patterns, motion and accessible interface details.', tags: ['UI engineering', 'Motion', 'Accessibility'] },
  { title: 'AI-assisted workflows', type: 'APPLIED AI', description: 'Prototyping practical AI features that help people navigate information and complete useful tasks.', tags: ['AI integration', 'Product thinking', 'Automation'] },
  { title: 'Progressive web apps', type: 'WEB CAPABILITIES', description: 'Testing installable web experiences, offline-friendly patterns and app-like navigation.', tags: ['PWA', 'Mobile-first', 'Offline UX'] },
];

const articles = [
  { category: 'BUILDING IN PUBLIC', title: 'Turning a practical idea into a learning platform', summary: 'How curriculum structure, learner workflows and teacher support shape the Darasani product direction.', date: 'PROJECT JOURNAL', read: '5 MIN READ', body: ['A learning platform is not simply a collection of pages and questions. It needs to reflect how learners encounter a topic, practise a skill, receive feedback and return to difficult concepts. That product thinking is central to Darasani CBC, the separate learner-focused CBC platform for individual learners, families and institutions.', 'The work starts with curriculum structure. Learning areas, topics, notes and practice questions need consistent relationships so learners can find relevant material without navigating a confusing content hierarchy. Content accuracy matters as much as interface quality: educational material should be reviewed against the intended curriculum and presented in language learners can understand.', 'The platform also has to serve different roles. Students need a focused learning experience, while teachers need workflows for preparing learning material, creating assessments and reviewing outcomes. Those needs influence data modelling, permissions and the way information moves through the application.', 'The broader lesson is to design the system around the real workflow rather than adding features in isolation. Darasani CBC remains a product in development, and its architecture and experience continue to evolve through implementation and testing. Darasani Enterprise is a separate school-focused product with its own institutional administration and school operations scope.'] },
  { category: 'PRODUCT ENGINEERING', title: 'Why the interface is only half the product', summary: 'A useful product also depends on data design, security, reliability and a dependable release process.', date: 'ENGINEERING NOTES', read: '4 MIN READ', body: ['A polished interface can make a product feel complete, but the experience is only one layer of a working application. Behind every useful screen are decisions about data, identity, permissions, failure handling and deployment.', 'Data modelling determines whether information can be represented clearly and retrieved efficiently. Authentication establishes who is using the system, while authorisation determines what each person is allowed to do. These are related concerns, but they are not interchangeable. A hidden button is not a security boundary; permissions must be enforced by the backend.', 'Reliability also includes the less visible details: validation, useful error states, loading feedback, backups where appropriate and a release process that can be checked. A successful local build does not automatically prove that a production deployment is healthy.', 'The strongest products bring these layers together. Interface design helps people understand what to do, while sound engineering makes those actions dependable. Both deserve attention from the beginning.'] },
  { category: 'DEVELOPMENT', title: 'Learning through iteration', summary: 'A practical cycle for building, testing, observing and improving software without guessing.', date: 'FIELD NOTES', read: '3 MIN READ', body: ['Software development is a sequence of decisions made with incomplete information. A first implementation is a hypothesis about what will work, not proof that the problem has been solved.', 'A useful iteration begins with a clear change and an observable result. Build the smallest coherent improvement, run the relevant checks, and inspect the actual experience. Automated linting, tests and production builds catch different classes of problems; a quick manual pass still matters for navigation, mobile layouts and real user flows.', 'Feedback should be specific. “The page looks unchanged” is a valuable signal that calls for checking the deployed commit, build output, caching and the live route—not simply assuming the deployment worked. Likewise, a form should be tested from the visitor’s perspective, including what happens after submission.', 'Small verified improvements create a more dependable product than a long list of untested features. The goal is not to ship quickly at any cost; it is to shorten the distance between an idea, evidence and a better next version.'] },
];

const services = [
  { title: 'Websites & landing pages', description: 'Responsive websites with clear structure, thoughtful visual design and strong performance.' },
  { title: 'Full-stack applications', description: 'Frontend experiences connected to backend services, databases and application workflows.' },
  { title: 'PWA & mobile web', description: 'Installable, mobile-first experiences designed to feel at home on smaller screens.' },
  { title: 'Backend & integrations', description: 'Database setup, authentication workflows, API connections and practical automation.' },
];

function ServicesInquiry() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const type = String(data.get('project') || '');
    const details = String(data.get('details') || '');
    const budget = String(data.get('budget') || 'Not specified');
    const timeline = String(data.get('timeline') || 'Not specified');
    const meeting = String(data.get('meeting') || 'Not specified');
    const subject = encodeURIComponent(`Project enquiry — ${type}`);
    const body = encodeURIComponent(`Hello Abucheri,\n\nMy name is ${name}.\nEmail: ${email}\nProject: ${type}\nIndicative budget: ${budget}\nDesired timeline: ${timeline}\nPreferred conversation: ${meeting}\n\nProject details:\n${details}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return <form className="inquiry-form" onSubmit={submit}>
    <div className="form-row"><label>Your name<input name="name" required placeholder="Name"/></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label></div>
    <label>What are you looking to build?<select name="project" required defaultValue=""><option value="" disabled>Select a project type</option><option>Website or landing page</option><option>Full-stack web application</option><option>Progressive web app</option><option>Backend or API integration</option><option>Other collaboration</option></select></label>
    <div className="form-row"><label>Indicative budget<select name="budget" defaultValue="Not specified"><option>Not specified</option><option>Below KSh 20,000</option><option>KSh 20,000–50,000</option><option>KSh 50,000–100,000</option><option>KSh 100,000+</option><option>Let’s discuss</option></select></label><label>Desired timeline<select name="timeline" defaultValue="Flexible"><option>Flexible</option><option>As soon as possible</option><option>Within 2–4 weeks</option><option>Within 1–3 months</option><option>Planning / exploring</option></select></label></div>
    <label>Preferred first conversation<select name="meeting" defaultValue="Email is fine"><option>Email is fine</option><option>WhatsApp conversation</option><option>Online consultation</option><option>Phone call</option></select></label>
    <label>Tell me a little about the project<textarea name="details" rows={4} required placeholder="What are you trying to achieve, and what would success look like?"/></label>
    <button className="button button-primary" type="submit">Prepare project enquiry <Send size={16}/></button>
    {sent && <p className="form-note">Your email app should open with a structured enquiry ready to send. The form does not book a meeting or store submissions; a time can be agreed directly by email.</p>}
    <p className="form-privacy-note">Your details are placed into an email draft on your device. They are not submitted to or stored by this website.</p>
  </form>;
}

function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<{ role: 'assistant' | 'user'; text: string }[]>([{ role: 'assistant', text: 'Hello. I can help you explore Abucheri’s projects, technologies and ways to collaborate. What would you like to know?' }]);
  const [busy, setBusy] = useState(false);
  const ask = async (value = question) => {
    const q = value.trim(); if (!q || busy) return;
    setMessages(current => [...current, { role: 'user', text: q }]); setQuestion(''); setBusy(true);
    try {
      const endpoint = import.meta.env.VITE_PORTFOLIO_ASSISTANT_ENDPOINT as string | undefined;
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q }) });
        if (!response.ok) throw new Error('Assistant service unavailable');
        const data = await response.json();
        setMessages(current => [...current, { role: 'assistant', text: String(data.reply || 'I could not find an answer to that just yet.') }]);
      } else {
        const lower = q.toLowerCase();
        let reply = 'For a project enquiry, use the contact form or reach Abucheri by email or WhatsApp. The project pages also link to their public source repositories.';
        if (lower.includes('darasani cbc') || lower.includes('cbc platform')) reply = 'Darasani CBC is a separate learner-focused CBC learning platform for individual learners, families and institutions, currently focused on Grades 6–9. It covers learning resources, lesson notes, practice questions, quizzes and AI-assisted learning.';\n        else if (lower.includes('darasani enterprise') || lower.includes('enterprise')) reply = 'Darasani Enterprise is a separate school-focused platform for institutions serving Grades 4–12. Its scope includes school administration, staff and learner management, classes, teaching workflows, assessments, attendance, academic reports, parent engagement and institutional billing.';\n        else if (lower.includes('darasani')) reply = 'There are two distinct Darasani projects: Darasani CBC, a learner-focused CBC learning platform, and Darasani Enterprise, a separate school-management and learning platform for institutions.';
        else if (lower.includes('psalmist')) reply = 'The Daily Psalmist is a digital publishing project exploring stories, multimedia, reader accounts and publishing workflows. It is an evolving project, not presented as a fully launched product.';
        else if (lower.includes('skill') || lower.includes('technology') || lower.includes('stack')) reply = 'The portfolio highlights HTML, CSS, JavaScript, React, TypeScript, Supabase, PostgreSQL, Node.js, Git, GitHub, Vercel, Netlify, PWA workflows and API integration.';
        else if (lower.includes('hire') || lower.includes('contact') || lower.includes('work together')) reply = 'You can discuss a project through the enquiry form, email abucheriamateshe@gmail.com, or WhatsApp using the contact link on this page.';
        else if (lower.includes('github') || lower.includes('code')) reply = 'Visit github.com/Abucheridev to explore public repositories. The project cards link directly to the Darasani CBC, Darasani Enterprise and The Daily Psalmist source repositories.';
        setMessages(current => [...current, { role: 'assistant', text: reply + (endpoint ? '' : ' (Portfolio knowledge preview — connect an AI endpoint to enable generative answers.)') }]);
      }
    } catch { setMessages(current => [...current, { role: 'assistant', text: 'The assistant service is temporarily unavailable. You can still explore the project pages or contact Abucheri directly.' }]); }
    finally { setBusy(false); }
  };
  return <><button className="assistant-launcher" onClick={() => setOpen(!open)} aria-expanded={open}><Bot size={19}/><span>Ask the portfolio assistant</span></button>{open && <aside className="assistant-panel" aria-label="Portfolio assistant"><div className="assistant-head"><span><Bot size={17}/> PORTFOLIO ASSISTANT</span><button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18}/></button></div><div className="assistant-messages">{messages.map((message, index) => <p key={index} className={`assistant-message ${message.role}`}>{message.text}</p>)}{busy && <p className="assistant-message assistant">Thinking…</p>}</div><div className="assistant-prompts"><button onClick={() => void ask('Tell me about Darasani Enterprise')}>Darasani</button><button onClick={() => void ask('What technologies does Abucheri use?')}>Tech stack</button><button onClick={() => void ask('How can I hire Abucheri?')}>Hire</button></div><form className="assistant-input" onSubmit={event => { event.preventDefault(); void ask(); }}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask a question…" aria-label="Ask a question"/><button type="submit" disabled={busy || !question.trim()} aria-label="Send question"><Send size={17}/></button></form></aside>}</>;
}

function ContactItem({ label, value, displayValue, icon: Icon, kind }: { label: string; value: string; displayValue?: string; icon: typeof Mail; kind: 'email' | 'social' }) {
  const body = <><span className="contact-icon"><Icon size={20} /></span><span><strong>{label}</strong><small>{value ? (displayValue ?? value) : 'Link to be added'}</small></span>{value ? <ArrowUpRight size={20} /> : <span className="contact-soon">NOT ADDED YET</span>}</>;
  return value ? <a className="contact-item" href={kind === 'email' ? `mailto:${value}` : value} {...(kind === 'social' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a> : <div className="contact-item">{body}</div>;
}

export function Portfolio() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.section, .craft-strip, .contact-panel, .project-card, .skill-card, .feature-card, .dev-dashboard');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.body.classList.add('motion-ready');
    targets.forEach((target) => { target.classList.add('reveal-on-scroll'); observer.observe(target); });
    return () => { observer.disconnect(); document.body.classList.remove('motion-ready'); };
  }, []);

  return <><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main">
    <section className="hero page-wrap" id="home"><div className="hero-copy"><div className="status-chip"><span />Building with purpose</div><p className="hero-intro">ABUCHERI <span>↗</span></p><p className="hero-brandline">BY LYRYK TECHNOLOGIES <span>·</span> PERSONAL BRAND & DIGITAL PRODUCT STUDIO</p><h1>I turn ideas into<br /><span className="headline-accent">digital</span><br /><span className="headline-last">experiences<span className="headline-dot">.</span></span></h1><p className="hero-description">I build thoughtful web applications and digital products — from intuitive interfaces to reliable backend systems.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={19} /></a><a className="button button-outline" href="#contact">Let’s connect <ArrowRight size={18} /></a></div><div className="hero-footnote"><span className="mini-line" />Full-Stack Developer <span className="footnote-dot">·</span> Thoughtful by design</div></div><OrbitArtwork /><a className="scroll-cue" href="#work"><ArrowDown size={15} /> SCROLL TO EXPLORE</a><span className="hero-side-note">DESIGNED WITH INTENTION. BUILT WITH CARE.</span></section>
    <div className="craft-strip"><div className="page-wrap"><span>Ideas with intention.</span><span className="strip-star">✳</span><span>Interfaces with feeling.</span><span className="strip-star">✳</span><span>Systems that make sense.</span><span className="strip-star">✳</span><span>Always evolving.</span></div></div>
    <section className="section page-wrap work-section" id="work"><SectionHeading number="01" label="SELECTED WORK" title="Products with a purpose." text="Explore the products I’m building, the problems they address and the technology behind them." /><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div><p className="work-note"><span className="tiny-dot" /> Project links currently open public source-code repositories, not live product demonstrations.</p></section>
    <section className="section page-wrap" id="lab"><SectionHeading number="02" label="THE LAB" title="Ideas in exploration." text="A space for experiments, prototypes and technical directions. These are areas of exploration, not claims of finished products."/><div className="feature-grid">{labItems.map((item, index) => <article className="feature-card lab-card" key={item.title}><span className="feature-index">LAB / 0{index+1}</span><FlaskConical size={22}/><small>{item.type}</small><h3>{item.title}</h3><p>{item.description}</p><div className="project-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div></section>
    <section className="section page-wrap" id="insights"><SectionHeading number="03" label="INSIGHTS & JOURNAL" title="Thinking out loud." text="Notes on building useful software, learning through iteration and turning ideas into working products."/><div className="insight-grid">{articles.map((article,index)=><article className="insight-card" key={article.title}><span className="insight-category">{article.category}</span><span className="insight-number">0{index+1}</span><h3>{article.title}</h3><p>{article.summary}</p><small>{article.date} · {article.read}</small><Dialog><DialogTrigger asChild><button className="insight-read-button">Read article <ArrowUpRight size={15}/></button></DialogTrigger><DialogContent className="insight-dialog"><span className="eyebrow">{article.category} / {article.read}</span><DialogTitle className="dialog-title">{article.title}</DialogTitle><DialogDescription className="dialog-description">{article.summary}</DialogDescription><div className="article-body">{article.body.map((paragraph, paragraphIndex)=><p key={paragraphIndex}>{paragraph}</p>)}</div><span className="article-byline">BY ABUCHERI AMATESHE · {article.date}</span></DialogContent></Dialog></article>)}</div><p className="section-footnote">Developer journal · Practical notes from product development, engineering and continuous learning.</p></section>
    <section className="section page-wrap" id="services"><SectionHeading number="04" label="SERVICES & COLLABORATION" title="Let’s build something useful." text="Practical development support for ideas that need thoughtful design, dependable engineering and a clear path to launch."/><div className="services-layout"><div className="services-list">{services.map((service,index)=><article className="service-row" key={service.title}><span>0{index+1}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><ArrowUpRight size={18}/></article>)}</div><div className="inquiry-card"><h3>Tell me about your project.</h3><p>Share the essentials and your email app will prepare a message to send directly.</p><ServicesInquiry/></div></div></section>
    <section className="section about-section" id="about"><div className="page-wrap about-grid"><div><div className="eyebrow"><span>05</span> A LITTLE ABOUT ME</div><h2>Curious mind.<br />Thoughtful builder<span className="coral-text">.</span></h2><div className="about-symbol" aria-hidden="true">&#123;<span>✳</span>&#125;<small>HUMAN FIRST. DEVELOPER SECOND.</small></div></div><div className="about-copy"><p className="about-lead">Good technology starts with<br className="desktop-break" /> understanding people.</p><p>I’m a full-stack developer who enjoys turning practical ideas into useful digital products. My work spans frontend experiences, backend services, databases, application architecture and deployment. I value clean interfaces, dependable functionality and continuous improvement.</p><div className="principles"><div><span className="principle-icon"><Layers3 size={19} /></span><span><h3>Build for people</h3><p>Useful, intuitive experiences come first.</p></span></div><div><span className="principle-icon"><Code2 size={19} /></span><span><h3>Make it reliable</h3><p>Care on the surface. Strength underneath.</p></span></div><div><span className="principle-icon"><Terminal size={19} /></span><span><h3>Keep learning</h3><p>Stay curious. Improve with every iteration.</p></span></div></div></div></div></section>
    <section className="section page-wrap" id="skills"><SectionHeading number="06" label="MY TOOLKIT" title="The right tools. The bigger picture." text="Technologies and tools I’ve worked with, across the journey from an idea to a working product."/><div className="skills-grid">{skillGroups.map(group=><div className="skill-card" key={group.title}><span className="skill-number">/{group.icon}</span><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>)}</div></section>
    <DeveloperDashboard/>
    <section className="section page-wrap" id="resume"><div className="resume-panel"><div><span className="eyebrow"><span>07</span> PROFESSIONAL PROFILE</span><h2>A clearer picture of my work.</h2><p>Use your browser’s print dialog to save this portfolio as a PDF. A dedicated, reviewed CV document can be added once the final career details are confirmed.</p></div><button className="button button-outline" onClick={()=>window.print()}><FileDown size={17}/> Save portfolio as PDF</button></div></section>
    <section className="section page-wrap" id="contact"><div className="contact-panel"><div className="contact-copy"><div className="eyebrow"><span>08</span> LET’S CONNECT</div><h2>Great things start<br />with a <span>conversation.</span></h2><p>Have an idea, a question, or a collaboration in mind?<br className="desktop-break"/> I’d love to hear what you’re thinking.</p><span className="contact-editor-note">Available for thoughtful collaborations and interesting product ideas.</span></div><div className="contact-links"><ContactItem label="Email" value={contact.email} icon={Mail} kind="email"/><ContactItem label="GitHub" value={contact.github} icon={Github} kind="social"/><ContactItem label="WhatsApp" value={contact.whatsapp} displayValue={contact.whatsappNumber} icon={MessageCircle} kind="social"/></div><span className="contact-spark" aria-hidden="true">✳</span></div></section>
  </main><footer className="page-wrap site-footer"><a className="brand-lockup footer-brand" href="#home" aria-label="Back to top — Abucheri by Lyryk Technologies"><span className="brand-name">ABUCHERI<span>.</span></span><span className="brand-byline">BY LYRYK TECHNOLOGIES</span></a><span>© {new Date().getFullYear()} Abucheri · Lyryk Technologies</span><span>Made with intention <span className="lime-text">↗</span></span><a href="/admin" className="admin-footer-link"><ShieldCheck size={13}/> Owner workspace</a></footer><AssistantWidget/></>;
}
