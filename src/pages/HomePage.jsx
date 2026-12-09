import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Compass, FolderKanban, Menu, Palette, Settings2, Sparkles, X,
} from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore/lite';
import { db } from '../firebase';
import '../styles.css';

const STORAGE_KEY = 'hasan-homepage-settings';
const SETTINGS_REF = doc(db, 'siteContent', 'homepage');
const DEFAULTS = {
  paragraph: 'A little corner of the internet where I collect the things I’m building, learning, and curious about. Take a look around.',
  accent: '#c6f36a',
  backgroundUrl: '',
};

const destinations = [
  { id: 'explore', title: 'Explore', label: '01 / A starting point', description: 'A little bit of everything I’m into right now.', icon: Compass },
  { id: 'about', title: 'About me', label: '02 / The person behind it', description: 'A few words about who I am and what I care about.', icon: Sparkles },
  { id: 'projects', title: 'My projects', label: '03 / Things in progress', description: 'Ideas turned into real things, one at a time.', icon: FolderKanban },
];

function normalizeSettings(value = {}) {
  return {
    paragraph: typeof value.paragraph === 'string' ? value.paragraph.slice(0, 240) : DEFAULTS.paragraph,
    accent: typeof value.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.accent) ? value.accent : DEFAULTS.accent,
    backgroundUrl: typeof value.backgroundUrl === 'string' ? value.backgroundUrl : DEFAULTS.backgroundUrl,
  };
}

function getBackgroundImage(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? `url("${url.href}")` : 'none';
  } catch {
    return 'none';
  }
}

function getSavedSettings() {
  try {
    return normalizeSettings(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
  } catch {
    return DEFAULTS;
  }
}

export default function HomePage() {
  const [settings, setSettings] = useState(getSavedSettings);
  const [draft, setDraft] = useState(settings);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [saveState, setSaveState] = useState('idle');

  useEffect(() => {
    let active = true;
    getDoc(SETTINGS_REF)
      .then((snapshot) => {
        if (!active || !snapshot.exists()) return;
        const remote = normalizeSettings(snapshot.data());
        setSettings(remote);
        setDraft(remote);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
      })
      .catch(() => {
        // Firebase can be unavailable until Firestore is enabled/configured.
        // Local settings remain usable and are always saved on this device.
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', settings.accent);
  }, [settings.accent]);

  const openSettings = () => {
    setDraft(settings);
    setSettingsOpen(true);
  };

  const saveSettings = async (event) => {
    event.preventDefault();
    const next = {
      paragraph: draft.paragraph.trim() || DEFAULTS.paragraph,
      accent: /^#[0-9a-fA-F]{6}$/.test(draft.accent) ? draft.accent : DEFAULTS.accent,
      backgroundUrl: draft.backgroundUrl.trim(),
    };
    setSettings(next);
    setDraft(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaveState('saving');
    setSettingsOpen(false);
    try {
      await setDoc(SETTINGS_REF, { ...next, updatedAt: new Date().toISOString() }, { merge: true });
      setSaveState('saved');
    } catch {
      setSaveState('local');
    }
    window.setTimeout(() => setSaveState('idle'), 3600);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="site-shell" style={{ '--hero-image': getBackgroundImage(settings.backgroundUrl) }}>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Hasan home">HASAN<span className="wordmark-dot">.</span></a>
        <div className="header-caption"><span className="status-dot" /> PERSONAL SPACE <span className="caption-divider">/</span> EST. 2026</div>
        <button className="settings-trigger" onClick={openSettings} aria-label="Open site settings" title="Site settings"><Settings2 size={17} /><span>Settings</span></button>
      </header>

      <nav className={`navigation ${mobileMenuOpen ? 'navigation-open' : ''}`} aria-label="Main navigation">
        <button className="mobile-nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-expanded={mobileMenuOpen} aria-label="Toggle navigation">
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />} <span>Navigate</span><ChevronDown size={14} />
        </button>
        <div className="nav-links">
          {destinations.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}><span className="nav-index">0{index + 1}</span>{item.title}</a>
          ))}
        </div>
        <a className="nav-contact" href="#top">HOME / 2026 <ArrowUpRight size={14} /></a>
      </nav>

      <main id="top">
        <section className="hero" aria-labelledby="intro-title">
          <div className="hero-tint" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> WELCOME TO MY CORNER OF THE WEB</div>
            <h1 id="intro-title">Hey, I’m Hasan<span className="accent-period">.</span><br /><span className="heading-light">Glad you’re here.</span></h1>
            <p className="intro-copy">{settings.paragraph}</p>
            <a className="scroll-cue" href="#quick-links"><span className="scroll-icon"><ArrowDown size={15} /></span> TAKE A LOOK AROUND</a>
            <div className="hero-count"><span>01</span><span className="count-rule" /><span>03</span></div>
          </div>
          <div className="hero-photo-note"><span className="note-dot" /> A VIEW, SET BY ME</div>
        </section>

        <section className="quick-links" id="quick-links" aria-labelledby="quick-links-title">
          <div className="section-heading">
            <div><span className="section-kicker">A FEW PLACES TO START</span><h2 id="quick-links-title">Find your way<span className="accent-period">.</span></h2></div>
            <span className="section-aside">GOOD THINGS LIVE HERE <ArrowDown size={14} /></span>
          </div>
          <div className="link-grid">
            {destinations.map((item, index) => {
              const Icon = item.icon;
              return <a className="destination-card" href={`#${item.id}`} key={item.id}>
                <div className="card-top"><span>{item.label}</span><ArrowUpRight className="card-arrow" size={17} /></div>
                <div className="card-bottom"><span className="card-icon"><Icon size={19} strokeWidth={1.7} /></span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="card-number">0{index + 1}</span></div>
              </a>;
            })}
          </div>
        </section>

        <section className="details-section" aria-label="More about this site">
          <article id="explore" className="detail-row"><div className="detail-number">01</div><div><p className="section-kicker">A STARTING POINT</p><h2>Explore<span className="accent-period">.</span></h2><p>Curiosity tends to lead somewhere interesting. This is the place to follow it.</p></div><a href="#quick-links" aria-label="Back to the links"><ArrowLeft size={18} /></a></article>
          <article id="about" className="detail-row"><div className="detail-number">02</div><div><p className="section-kicker">THE PERSON BEHIND IT</p><h2>About me<span className="accent-period">.</span></h2><p>I’m Hasan. This little site is my space to share what I’m learning and making.</p></div><a href="#quick-links" aria-label="Back to the links"><ArrowLeft size={18} /></a></article>
          <article id="projects" className="detail-row"><div className="detail-number">03</div><div><p className="section-kicker">THINGS IN PROGRESS</p><h2>My projects<span className="accent-period">.</span></h2><p>Small experiments, bigger ideas, and the work that happens in between.</p></div><a href="#quick-links" aria-label="Back to the links"><ArrowLeft size={18} /></a></article>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-mark" href="#top">H<span>.</span></a><p>DEVELOPED BY HASAN<br /><span>PERSONAL PROJECT 2026</span></p><a className="back-to-top" href="#top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>

      {saveState !== 'idle' && <div className="save-toast" role="status"><span className="toast-check"><Check size={14} /></span>{saveState === 'saving' ? 'Saved on this device…' : saveState === 'saved' ? 'Settings saved to Firebase' : 'Saved on this device · Firebase needs setup'}</div>}

      {isSettingsOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
        <section className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <div className="settings-header"><div><span className="section-kicker">MAKE IT YOURS</span><h2 id="settings-title">Site settings<span className="accent-period">.</span></h2></div><button className="close-button" onClick={() => setSettingsOpen(false)} aria-label="Close settings"><X size={19} /></button></div>
          <p className="settings-intro">Your choices shape the look and feel of this page.</p>
          <form onSubmit={saveSettings}>
            <label className="field-label" htmlFor="background-url">Background image URL</label>
            <div className="input-with-icon"><input id="background-url" type="url" inputMode="url" placeholder="https://…" value={draft.backgroundUrl} onChange={(event) => setDraft({ ...draft, backgroundUrl: event.target.value })} /><span>URL</span></div>
            <p className="field-hint">A photo link works best. We’ll tone it down to match the dark theme.</p>
            <label className="field-label" htmlFor="intro-paragraph">Your introduction</label>
            <textarea id="intro-paragraph" rows="4" maxLength="240" value={draft.paragraph} onChange={(event) => setDraft({ ...draft, paragraph: event.target.value })} placeholder="Write a short introduction…" />
            <div className="char-count">{draft.paragraph.length} / 240</div>
            <label className="field-label color-field-label" htmlFor="accent-color">Accent color <span>ONE COLOR, YOUR WAY</span></label>
            <div className="color-control"><input id="accent-color" type="color" value={draft.accent} onChange={(event) => setDraft({ ...draft, accent: event.target.value })} /><span className="color-value">{draft.accent.toUpperCase()}</span><Palette size={17} /></div>
            <div className="settings-actions"><button type="button" className="cancel-button" onClick={() => setSettingsOpen(false)}>Cancel</button><button type="submit" className="save-button">Save changes <ArrowRight size={16} /></button></div>
          </form>
          <div className="settings-footnote"><span className="status-dot" /> Settings save on this device and sync to Firebase when Firestore is enabled.</div>
        </section>
      </div>}
    </div>
  );
}

