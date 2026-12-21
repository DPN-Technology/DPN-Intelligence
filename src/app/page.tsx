"use client";

import { useState } from "react";
import {
  ArrowRight, AudioLines, BrainCircuit, Braces, Compass, Globe2, Image as ImageIcon,
  LayoutGrid, Mic, Newspaper, Search, ShieldCheck, Sparkles, Video, X
} from "lucide-react";

const modes = [
  { label: "Universal", icon: Globe2 },
  { label: "Web", icon: Search },
  { label: "Images", icon: ImageIcon },
  { label: "Videos", icon: Video },
  { label: "News", icon: Newspaper },
  { label: "Code", icon: Braces },
  { label: "DPN Search", icon: ShieldCheck },
];

const shortcuts = [
  { title: "Web Search", detail: "Explore the internet", icon: Globe2, mode: "Web" },
  { title: "AI Search", detail: "Ask. Learn. Discover.", icon: BrainCircuit, mode: "Universal" },
  { title: "DPN Search", detail: "Find within DPN", icon: ShieldCheck, mode: "DPN Search" },
  { title: "Image Search", detail: "Discover visually", icon: ImageIcon, mode: "Images" },
  { title: "Video Search", detail: "Watch & learn", icon: Video, mode: "Videos" },
  { title: "Code Search", detail: "Find code & docs", icon: Braces, mode: "Code" },
];

export default function Home() {
  const [mode, setMode] = useState("Universal");
  const [query, setQuery] = useState("");
  const [showNotice, setShowNotice] = useState(true);

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;
    const params = new URLSearchParams({ q: query.trim(), mode });
    window.location.href = `/search?${params.toString()}`;
  }

  return (
    <main className="app-shell">
      <div className="browser-chrome" aria-label="Browser frame preview">
        <div className="tab-strip">
          <div className="browser-tab"><span className="tab-mark">◉</span><span>DPN Intelligence</span><X size={13} /></div>
          <span className="new-tab">+</span>
          <div className="window-actions"><span>−</span><span>▢</span><span>×</span></div>
        </div>
        <div className="address-row">
          <div className="browser-arrows"><span>‹</span><span>›</span><span>↻</span></div>
          <div className="address-field"><span className="site-lock">◉</span>https://dpn-intelligence.com</div>
          <span className="address-star">☆</span><span className="profile-dot">D</span><span className="browser-menu">⋮</span>
        </div>
      </div>

      <header className="topbar">
        <a className="brand" href="/" aria-label="DPN Intelligence home">
          <span className="brand-orbit"><Globe2 size={42} strokeWidth={1.3} /></span>
          <span className="brand-words"><strong>DPN</strong><b>INTELLIGENCE</b></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-active" href="/"><Compass size={17} />Home</a>
          <a href="#search"><Search size={17} />Search</a>
          <a href="#discover"><Sparkles size={17} />Discover</a>
          <a href="#astra"><BrainCircuit size={17} />AI</a>
          <a href="#tools"><LayoutGrid size={17} />Tools⌄</a>
          <a href="#ecosystem"><AudioLines size={17} />DPN Ecosystem</a>
        </nav>
        <div className="system-status"><span className="online-dot" />System Online <i /> <span className="clearance">⬟ L4</span><span className="user-icon">D</span></div>
      </header>

      <section className="hero">
        <div className="hero-backdrop" />
        <div className="hero-copy">
          <p className="eyebrow">DEVELOP PIONEER NAVIGATE</p>
          <h1>DPN<br /><span>INTELLIGENCE</span></h1>
          <p className="tagline">DISCOVER. UNDERSTAND. <em>NAVIGATE.</em></p>
        </div>
        <div className="astra-hero" id="astra">
          <div className="astra-halo" />
          <div className="astra-portrait-placeholder" role="img" aria-label="ASTRA portrait placeholder; add the approved ASTRA reference image at public/astra-portrait.png" />
          <div className="astra-label"><span>ASTRA</span><small>DPN AI ASSISTANT</small><small>ALWAYS HERE.</small></div>
        </div>

        <form className="search-form" id="search" onSubmit={submitSearch}>
          <Search className="search-leading" size={23} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the internet and DPN resources..." aria-label="Search the internet and DPN resources" />
          <button className="icon-action" type="button" aria-label="Voice search"><Mic size={20} /></button>
          <button className="search-submit" type="submit">Search <ArrowRight size={18} /></button>
        </form>

        <div className="mode-tabs" role="tablist" aria-label="Search type">
          {modes.map(({ label, icon: Icon }) => (
            <button key={label} role="tab" aria-selected={mode === label} className={mode === label ? "mode-tab selected" : "mode-tab"} onClick={() => setMode(label)}>
              <Icon size={17} />{label}
            </button>
          ))}
        </div>
      </section>

      <section className="shortcut-grid" id="tools" aria-label="Search shortcuts">
        {shortcuts.map(({ title, detail, icon: Icon, mode: targetMode }) => (
          <button className="shortcut-card" key={title} onClick={() => { setMode(targetMode); document.getElementById("search")?.scrollIntoView({ behavior: "smooth" }); }}>
            <Icon size={27} strokeWidth={1.8} /><strong>{title}</strong><span>{detail}</span>
          </button>
        ))}
      </section>

      <section className="dashboard-grid" id="discover">
        <article className="info-panel trending-panel">
          <div className="panel-heading"><h2><span className="red-bolt">ϟ</span> Trending Now</h2><a href="#discover">View more <ArrowRight size={14} /></a></div>
          <ol className="trend-list">
            <li><b>1</b>Zero Trust Architecture</li>
            <li><b>2</b>DPN AI Capabilities</li>
            <li><b>3</b>Space Exploration</li>
            <li><b>4</b>Cybersecurity Trends</li>
            <li><b>5</b>Next-Gen Computing</li>
          </ol>
        </article>

        <article className="info-panel news-panel">
          <div className="panel-heading"><h2><Newspaper size={17} /> DPN News</h2><a href="#discover">View all <ArrowRight size={14} /></a></div>
          <div className="news-item"><span className="news-thumb thumb-one"><Globe2 size={25} /></span><div><strong>DPN Intelligence</strong><small>Updates and announcements will appear here.</small></div></div>
          <div className="news-item"><span className="news-thumb thumb-two"><BrainCircuit size={25} /></span><div><strong>Research & Development</strong><small>Explore the latest DPN projects and discoveries.</small></div></div>
        </article>

        <article className="astra-panel">
          <div className="astra-panel-top"><span className="astra-star"><Sparkles size={19} /></span><div><h2>Ask ASTRA</h2><p>Your DPN AI assistant. Ask anything.</p></div><span className="assistant-online"><i />Online</span></div>
          <form className="astra-input" onSubmit={(event) => { event.preventDefault(); window.location.href = "/ai"; }}>
            <input aria-label="Ask ASTRA" placeholder="Type your question..." />
            <button type="submit" aria-label="Send question"><ArrowRight size={20} /></button>
          </form>
        </article>
      </section>

      {showNotice && <div className="prototype-note"><span>UI FOUNDATION</span><p>Search provider and ASTRA connections are not enabled yet.</p><button onClick={() => setShowNotice(false)} aria-label="Dismiss notice"><X size={14} /></button></div>}

      <footer className="footer">
        <div><ShieldCheck size={17} />Secure Connection <i /> DPN Intelligence v0.1.0 <i /> Develop Pioneer Navigate</div>
        <div className="levels"><b>L1</b><b>L2</b><b>L3</b><b>L4</b><i />Settings · Help · Privacy</div>
      </footer>
    </main>
  );
}
