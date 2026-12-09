import { ArrowUpRight } from 'lucide-react';

export default function SiteFooter({ mark = 'H.', credit = 'DEVELOPED BY HASAN', subtitle = 'PERSONAL PROJECT 2026', backToTop = 'BACK TO TOP', brandName = "Hasan'sWeb" }) {
  return (
    <footer className="site-footer">
      <a className="footer-mark" href="#top" aria-label={`Back to ${brandName} home`}>{mark}</a>
      <p>{credit}<br /><span>{subtitle}</span></p>
      <a className="back-to-top" href="#top">{backToTop} <ArrowUpRight size={14} /></a>
    </footer>
  );
}
