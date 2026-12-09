import { Settings2 } from 'lucide-react';

export default function SiteHeader({ onOpenSettings, brandName = "Hasan'sWeb", caption = 'PERSONAL SPACE / EST. 2026' }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={`${brandName} home`}>
        <span className="wordmark-symbol"><span>H</span><span className="symbol-star">✦</span></span>
        <span className="wordmark-name">{brandName}</span>
      </a>
      <div className="header-caption">
        <span className="status-dot" /> {caption}
      </div>
      <button className="settings-trigger" onClick={onOpenSettings} aria-label="Open site settings" title="Site settings">
        <Settings2 size={17} /><span>Settings</span>
      </button>
    </header>
  );
}
