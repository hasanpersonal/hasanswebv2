import { Settings2 } from 'lucide-react';

export default function SiteHeader({ onOpenSettings }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Hasan'sWeb home">
        Hasan's<span className="wordmark-highlight">Web</span>
      </a>
      <div className="header-caption">
        <span className="status-dot" /> PERSONAL SPACE <span className="caption-divider">/</span> EST. 2026
      </div>
      <button className="settings-trigger" onClick={onOpenSettings} aria-label="Open site settings" title="Site settings">
        <Settings2 size={17} /><span>Settings</span>
      </button>
    </header>
  );
}
