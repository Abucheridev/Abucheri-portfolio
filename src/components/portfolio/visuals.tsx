import { ArrowUpRight, BookOpen, Headphones, Play, Sparkles } from 'lucide-react';

export function OrbitArtwork() {
  return <div className="orbit-art" aria-hidden="true">
    <div className="art-grid" />
    <div className="orbital orbital-one" /><div className="orbital orbital-two" />
    <div className="orbit-core"><div className="core-inner" /><span className="core-cross">✳</span></div>
    <div className="orbit-label label-code"><span className="code-brackets">&lt;/&gt;</span><span>Ideas into<br /><strong>real things.</strong></span></div>
    <div className="orbit-label label-stack"><span className="tiny-dot" /> FULL-STACK MINDSET</div>
    <span className="art-star star-one">✳</span><span className="art-star star-two">+</span>
    <span className="orbit-caption">CREATIVITY MEETS LOGIC</span>
  </div>;
}

export function ProjectArtwork({ id }: { id: string }) {
  if (id === 'darasani-enterprise') return <div className="project-art darasani-art" aria-hidden="true">
    <span className="art-corner">LEARN. PRACTICE. GROW.</span>
    <div className="learning-window"><div className="window-bar"><span /><span /><span /></div><div className="learning-content"><span className="mini-eyebrow">A LITTLE CURIOSITY GOES A LONG WAY</span><strong>A brighter way<br />to learn<span>✳</span></strong><div className="learning-bottom"><span><BookOpen size={14} /> Explore your world</span><ArrowUpRight size={20} /></div></div></div>
    <div className="floating-book"><BookOpen size={29} strokeWidth={1.6} /></div><span className="learning-star">✳</span>
  </div>;
  if (id === 'psalmist') return <div className="project-art psalmist-art" aria-hidden="true">
    <span className="art-corner">STORIES WORTH SPENDING TIME WITH</span>
    <div className="publication"><span className="publication-top">WORDS · FAITH · CULTURE</span><strong>The Daily<br /><em>Psalmist.</em></strong><div className="publication-rule" /><div className="publication-bottom"><span>A space for stories.<br />A place for perspective.</span><span className="publication-flower">✳</span></div></div>
    <span className="publication-mark">Aa</span>
  </div>;
  return <div className="project-art lyrical-art" aria-hidden="true"><span className="art-corner">GOOD THINGS. NO SIGNAL REQUIRED.</span><div className="music-disc"><div className="disc-center" /></div><div className="music-player"><Headphones size={21} /><span>LYRICAL<small>YOUR WORLD, OFFLINE.</small></span><div className="play-circle"><Play size={15} fill="currentColor" /></div></div><div className="sound-bars">{[14, 27, 41, 23, 52, 34, 20, 44, 31, 17, 36, 49, 24, 39, 19].map((height, i) => <i key={i} style={{ height }} />)}</div><Sparkles className="music-spark" size={30} /></div>;
}