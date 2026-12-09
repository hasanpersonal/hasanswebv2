import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

export default function SiteNavigation({ items = [], homeLabel = 'HOME / 2026' }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`navigation ${isOpen ? 'navigation-open' : ''}`} aria-label="Main navigation">
      {items.length > 0 && <>
        <button className="mobile-nav-toggle" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-label="Toggle navigation">
          {isOpen ? <X size={18} /> : <Menu size={18} />} <span>Navigate</span><ChevronDown size={14} />
        </button>
        <div className="nav-links">
          {items.map((item, index) => (
            <a key={item.id} href={item.href} onClick={() => setIsOpen(false)}>
              <span className="nav-index">{String(index + 1).padStart(2, '0')}</span>{item.title}
            </a>
          ))}
        </div>
      </>}
      <a className="nav-contact" href="#top">{homeLabel} <ArrowUpRight size={14} /></a>
    </nav>
  );
}
