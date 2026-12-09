import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check,
  Compass, FolderKanban, Palette, Sparkles, X,
} from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore/lite';
import { db } from '../firebase';
import '../styles.css';
import SiteLayout from '../layouts/SiteLayout.jsx';

const STORAGE_KEY = 'hasan-homepage-settings';
const SETTINGS_REF = doc(db, 'siteContent', 'homepage');
const DEFAULTS = {
  paragraph: 'A little corner of the internet where I collect the things I’m building, learning, and curious about. Take a look around.',
  accent: '#b8f36b',
  backgroundUrl: '',
  copy: {
    brandName: "Hasan'sWeb",
    headerCaption: 'PERSONAL SPACE / EST. 2026',
    homeLabel: 'HOME / 2026',
    heroEyebrow: 'WELCOME TO MY CORNER OF THE WEB',
    heroTitle: 'Hey, I’m Hasan.',
    heroSecondLine: 'Glad you’re here.',
    photoNote: 'A VIEW, SET BY ME',
    linksEyebrow: 'A FEW PLACES TO START',
    linksTitle: 'Find your way.',
    linksAside: 'GOOD THINGS LIVE HERE',
    footerMark: 'H.',
    footerCredit: 'DEVELOPED BY HASAN',
    footerSubtitle: 'PERSONAL PROJECT 2026',
    footerBackToTop: 'BACK TO TOP',
  },
  sections: {
    explore: {
      label: '01 / A starting point',
      title: 'Explore.',
      description: 'A little bit of everything I’m into right now.',
    },
    about: {
      label: '02 / The person behind it',
      title: 'About me.',
      description: 'A few words about who I am and what I care about.',
    },
    projects: {
      label: '03 / Things in progress',
      title: 'My projects.',
      description: 'Ideas turned into real things, one at a time.',
    },
  },
};

const destinations = [
  { id: 'explore', icon: Compass },
  { id: 'about', icon: Sparkles },
  { id: 'projects', icon: FolderKanban },
];

const COPY_GROUPS = [
  {
    title: 'Logo & navigation',
    fields: [
      ['brandName', 'Logo name'],
      ['headerCaption', 'Top caption'],
      ['homeLabel', 'Home link label'],
    ],
  },
  {
    title: 'Welcome area',
    fields: [
      ['heroEyebrow', 'Small heading'],
      ['heroTitle', 'Main heading'],
      ['heroSecondLine', 'Second heading line'],
      ['paragraph', 'Introduction paragraph'],
      ['photoNote', 'Photo caption'],
    ],
  },
  {
    title: 'Links heading',
    fields: [
      ['linksEyebrow', 'Small heading'],
      ['linksTitle', 'Section heading'],
      ['linksAside', 'Side note'],
    ],
  },
  {
    title: 'Footer',
    fields: [
      ['footerMark', 'Footer mark'],
      ['footerCredit', 'Credit line'],
      ['footerSubtitle', 'Footer subtitle'],
      ['footerBackToTop', 'Back-to-top link'],
    ],
  },
];

function textValue(value, fallback, maxLength = 220) {
  return typeof value === 'string' ? value.slice(0, maxLength) : fallback;
}

function normalizeSettings(value = {}) {
  const sourceCopy = value.copy && typeof value.copy === 'object' ? value.copy : {};
  const sourceSections = value.sections && typeof value.sections === 'object' ? value.sections : {};
  const copy = Object.fromEntries(
    Object.entries(DEFAULTS.copy).map(([key, fallback]) => [key, textValue(sourceCopy[key], fallback)]),
  );
  const sections = Object.fromEntries(
    Object.entries(DEFAULTS.sections).map(([id, defaults]) => {
      const remoteSection = sourceSections[id] && typeof sourceSections[id] === 'object' ? sourceSections[id] : {};
      return [id, Object.fromEntries(
        Object.entries(defaults).map(([key, fallback]) => [key, textValue(remoteSection[key], fallback)]),
      )];
    }),
  );
  const backgroundUrl = textValue(value.backgroundUrl, DEFAULTS.backgroundUrl, 2048);
  const migratedBackgroundUrl = backgroundUrl.endsWith('/default-background.jpg') ? '' : backgroundUrl;

  return {
    paragraph: textValue(value.paragraph, DEFAULTS.paragraph, 420),
    accent: typeof value.accent === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.accent) ? value.accent : DEFAULTS.accent,
    backgroundUrl: migratedBackgroundUrl,
    copy,
    sections,
  };
}

function getBackgroundImage(value) {
  if (!value) return 'none';
  try {
    const url = new URL(value, window.location.href);
    return ['https:', 'http:'].includes(url.protocol) ? `url("${url.href}")` : 'none';
  } catch {
    return 'none';
  }
}

function getSavedSettings() {
  try {
    return normalizeSettings(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
  } catch {
    return normalizeSettings();
  }
}

function CopyField({ id, label, value, onChange, multiline = false }) {
  return (
    <label className={`copy-field ${multiline ? 'copy-field-wide' : ''}`} htmlFor={`copy-${id}`}>
      <span>{label}</span>
      {multiline ? (
        <textarea id={`copy-${id}`} rows="3" maxLength="420" value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input id={`copy-${id}`} type="text" maxLength="160" value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

export default function HomePage() {
  const [settings, setSettings] = useState(getSavedSettings);
  const [draft, setDraft] = useState(settings);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [saveState, setSaveState] = useState('idle');
  const [displayBackgroundUrl, setDisplayBackgroundUrl] = useState(settings.backgroundUrl);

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
        // Local settings remain usable if Firestore is not enabled or allowed.
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    if (!settings.backgroundUrl.trim()) {
      setDisplayBackgroundUrl('');
      return () => { active = false; };
    }

    let candidate;
    try {
      candidate = new URL(settings.backgroundUrl, window.location.href);
      if (!['https:', 'http:'].includes(candidate.protocol)) throw new Error('Unsupported image URL');
    } catch {
      setDisplayBackgroundUrl('');
      return () => { active = false; };
    }

    const probe = new Image();
    probe.onload = () => { if (active) setDisplayBackgroundUrl(candidate.href); };
    probe.onerror = () => { if (active) setDisplayBackgroundUrl(''); };
    probe.src = candidate.href;
    return () => { active = false; probe.onload = null; probe.onerror = null; };
  }, [settings.backgroundUrl]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', settings.accent);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#090b0f');
  }, [settings.accent]);

  const openSettings = () => {
    setDraft(settings);
    setSettingsOpen(true);
  };

  const updateCopy = (key, value) => {
    setDraft((current) => ({ ...current, copy: { ...current.copy, [key]: value } }));
  };

  const updateSection = (id, key, value) => {
    setDraft((current) => ({
      ...current,
      sections: { ...current.sections, [id]: { ...current.sections[id], [key]: value } },
    }));
  };

  const saveSettings = async (event) => {
    event.preventDefault();
    const next = normalizeSettings({ ...draft, paragraph: draft.paragraph.trim(), backgroundUrl: draft.backgroundUrl.trim() });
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

  return (
    <SiteLayout
      backgroundImage={getBackgroundImage(displayBackgroundUrl)}
      brandName={settings.copy.brandName}
      headerCaption={settings.copy.headerCaption}
      navItems={[]}
      homeLabel={settings.copy.homeLabel}
      footerMark={settings.copy.footerMark}
      footerCredit={settings.copy.footerCredit}
      footerSubtitle={settings.copy.footerSubtitle}
      footerBackToTop={settings.copy.footerBackToTop}
      onOpenSettings={openSettings}
    >
      <main id="top">
        <section className="hero" aria-labelledby="intro-title">
          <div className="hero-tint" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line" />{settings.copy.heroEyebrow}</div>
            <h1 id="intro-title">{settings.copy.heroTitle}<br /><span className="heading-light">{settings.copy.heroSecondLine}</span></h1>
            <p className="intro-copy">{settings.paragraph}</p>
          </div>
          <div className="hero-photo-note"><span className="note-dot" />{settings.copy.photoNote}</div>
        </section>

        <section className="quick-links" id="quick-links" aria-labelledby="quick-links-title">
          <div className="section-heading">
            <div><span className="section-kicker">{settings.copy.linksEyebrow}</span><h2 id="quick-links-title">{settings.copy.linksTitle}</h2></div>
            <span className="section-aside">{settings.copy.linksAside} <ArrowDown size={14} /></span>
          </div>
          <div className="link-board">
            <div className="link-grid">
              {destinations.map((item) => {
                const Icon = item.icon;
                const section = settings.sections[item.id];
                return <a className="destination-card" href={`${import.meta.env.BASE_URL}${item.id}.html`} key={item.id}>
                  <div className="card-top"><span>{section.label}</span><ArrowUpRight className="card-arrow" size={17} /></div>
                  <div className="card-bottom"><span className="card-icon"><Icon size={19} strokeWidth={1.7} /></span><div><h3>{section.title}</h3><p>{section.description}</p></div></div>
                </a>;
              })}
            </div>
          </div>
        </section>

      </main>

      {saveState !== 'idle' && <div className="save-toast" role="status"><span className="toast-check"><Check size={14} /></span>{saveState === 'saving' ? 'Saved on this device…' : saveState === 'saved' ? 'Settings saved to Firebase' : 'Saved on this device · Firebase needs setup'}</div>}

      {isSettingsOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
        <section className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <div className="settings-header"><div><span className="section-kicker">MAKE IT YOURS</span><h2 id="settings-title">Site settings<span className="accent-period">.</span></h2></div><button className="close-button" onClick={() => setSettingsOpen(false)} aria-label="Close settings"><X size={19} /></button></div>
          <p className="settings-intro">Edit the words, photo and color used across your homepage.</p>
          <form onSubmit={saveSettings}>
            <details className="copy-editor-group" open>
              <summary>Logo & navigation</summary>
              <div className="copy-fields-grid">
                {COPY_GROUPS[0].fields.map(([key, label]) => <CopyField key={key} id={key} label={label} value={draft.copy[key]} onChange={(value) => updateCopy(key, value)} />)}
              </div>
            </details>

            <details className="copy-editor-group" open>
              <summary>Welcome area</summary>
              <div className="copy-fields-grid">
                {COPY_GROUPS[1].fields.map(([key, label]) => <CopyField key={key} id={key} label={label} multiline={key === 'paragraph'} value={key === 'paragraph' ? draft.paragraph : draft.copy[key]} onChange={(value) => key === 'paragraph' ? setDraft({ ...draft, paragraph: value }) : updateCopy(key, value)} />)}
              </div>
            </details>

            <details className="copy-editor-group" open>
              <summary>Link container</summary>
              <div className="copy-fields-grid">
                {COPY_GROUPS[2].fields.map(([key, label]) => <CopyField key={key} id={key} label={label} value={draft.copy[key]} onChange={(value) => updateCopy(key, value)} />)}
              </div>
            </details>

            <details className="copy-editor-group">
              <summary>Three destination buttons</summary>
              <div className="copy-fields-grid">
                {destinations.map(({ id }) => <div className="section-copy-fields" key={id}>
                  <span className="section-copy-title">{draft.sections[id].title}</span>
                  <CopyField id={`${id}-card-label`} label="Small card label" value={draft.sections[id].label} onChange={(value) => updateSection(id, 'label', value)} />
                  <CopyField id={`${id}-title`} label="Button title" value={draft.sections[id].title} onChange={(value) => updateSection(id, 'title', value)} />
                  <CopyField id={`${id}-card-description`} label="Button description" multiline value={draft.sections[id].description} onChange={(value) => updateSection(id, 'description', value)} />
                </div>)}
              </div>
            </details>

            <details className="copy-editor-group">
              <summary>Footer</summary>
              <div className="copy-fields-grid">
                {COPY_GROUPS[3].fields.map(([key, label]) => <CopyField key={key} id={key} label={label} value={draft.copy[key]} onChange={(value) => updateCopy(key, value)} />)}
              </div>
            </details>

            <details className="copy-editor-group">
              <summary>Background photo</summary>
              <label className="field-label" htmlFor="background-url">Photo URL</label>
              <div className="input-with-icon"><input id="background-url" type="text" inputMode="url" placeholder="https://…" value={draft.backgroundUrl} onChange={(event) => setDraft({ ...draft, backgroundUrl: event.target.value })} /><span>URL</span></div>
              <p className="field-hint">The full image stays in frame, without a zoom or crop.</p>
            </details>

            <details className="copy-editor-group" open>
              <summary>Accent color</summary>
              <p className="field-hint">A single accent is used for the glow around buttons, borders and details.</p>
              <div className="color-control"><input aria-label="Choose accent color" type="color" value={draft.accent} onChange={(event) => setDraft({ ...draft, accent: event.target.value })} /><span className="color-value">{draft.accent.toUpperCase()}</span><Palette size={17} /></div>
            </details>

            <div className="settings-actions"><button type="button" className="cancel-button" onClick={() => setSettingsOpen(false)}>Cancel</button><button type="submit" className="save-button">Save all changes <ArrowRight size={16} /></button></div>
          </form>
          <div className="settings-footnote"><span className="status-dot" /> Settings save on this device and sync to Firebase when Firestore is enabled.</div>
        </section>
      </div>}
    </SiteLayout>
  );
}
