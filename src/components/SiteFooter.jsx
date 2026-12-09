import { ArrowUpRight } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-mark" href="#top" aria-label="Back to Hasan'sWeb home">H<span>.</span></a>
      <p>DEVELOPED BY HASAN<br /><span>PERSONAL PROJECT 2026</span></p>
      <a className="back-to-top" href="#top">BACK TO TOP <ArrowUpRight size={14} /></a>
    </footer>
  );
}
