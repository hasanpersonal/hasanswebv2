import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteNavigation from '../components/SiteNavigation.jsx';
import { SITE_NAV_ITEMS } from '../data/navigation.js';

export default function SiteLayout({ children, onOpenSettings, backgroundImage = 'none' }) {
  return (
    <div className="site-shell" style={{ '--hero-image': backgroundImage }}>
      <SiteHeader onOpenSettings={onOpenSettings} />
      <SiteNavigation items={SITE_NAV_ITEMS} />
      {children}
      <SiteFooter />
    </div>
  );
}
