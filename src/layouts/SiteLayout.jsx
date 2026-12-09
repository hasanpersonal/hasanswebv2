import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteNavigation from '../components/SiteNavigation.jsx';
import { SITE_NAV_ITEMS } from '../data/navigation.js';

export default function SiteLayout({
  children,
  onOpenSettings,
  backgroundImage = 'none',
  brandName,
  headerCaption,
  navItems = SITE_NAV_ITEMS,
  homeLabel,
  footerMark,
  footerCredit,
  footerSubtitle,
  footerBackToTop,
}) {
  return (
    <div className="site-shell" style={{ '--hero-image': backgroundImage }}>
      <SiteHeader onOpenSettings={onOpenSettings} brandName={brandName} caption={headerCaption} />
      <SiteNavigation items={navItems} homeLabel={homeLabel} />
      {children}
      <SiteFooter mark={footerMark} credit={footerCredit} subtitle={footerSubtitle} backToTop={footerBackToTop} brandName={brandName} />
    </div>
  );
}
