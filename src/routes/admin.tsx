import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Github, ShieldCheck, TriangleAlert } from 'lucide-react';

export const Route = createFileRoute('/admin')({
  head: () => ({ meta: [{ title: 'Owner workspace — Abucheri Amateshe' }, { name: 'robots', content: 'noindex,nofollow' }] }),
  component: AdminWorkspace,
});

function AdminWorkspace() {
  return <main className="admin-shell">
    <div className="admin-card">
      <span className="admin-kicker"><ShieldCheck size={15} /> OWNER WORKSPACE / FOUNDATION</span>
      <h1>Admin dashboard</h1>
      <p className="admin-lead">The management workspace is being prepared. Before private controls or visitor data are added, this route must be protected with a Cloudflare Access policy.</p>
      <div className="admin-warning"><TriangleAlert size={18} /><span><strong>Security setup required</strong><br />This page currently contains no private data or editing controls. Do not use it to manage sensitive information until Cloudflare Access is configured to restrict <code>/admin</code> to your account.</span></div>
      <div className="admin-links">
        <a href="https://dash.cloudflare.com/" target="_blank" rel="noopener noreferrer"><span>Cloudflare Access</span><ArrowUpRight size={17}/></a>
        <a href="https://github.com/Abucheridev/Abucheri-portfolio" target="_blank" rel="noopener noreferrer"><span><Github size={16}/> Portfolio repository</span><ArrowUpRight size={17}/></a>
      </div>
      <Link to="/" className="admin-back">← Return to portfolio</Link>
    </div>
  </main>;
}
