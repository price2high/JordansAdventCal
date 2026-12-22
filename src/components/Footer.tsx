import { SITE_CONFIG } from '../config/siteConfig';

interface FooterProps {
  previewDate: string | null;
  effectiveNowMs: number;
  unwrappedCount: number;
  onSelectPreviewDate: (isoDate: string | null) => void;
  onResetUnwrapped: () => void;
}

export function Footer(_: FooterProps) {
  // Footer rebranded to House of JNB (Tip, Dec 21, 2026): all Advent
  // calendar info removed — Fireside Advent name, hero line/badge, calendar
  // clock, door-unlock line, and the editorial Date Preview / Re-wrap
  // controls. Props kept in the interface because App still passes them;
  // the preview is still reachable via the ?preview= URL parameter.
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">House of JNB</div>
            <div style={{ marginTop: '0.2rem' }}>
              Body Ready, Soul Ready — The Pre-Ramadan Challenge
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div className="eyebrow" style={{ fontSize: '0.64rem' }}>
              Instagram
            </div>
            <div style={{ marginTop: '0.2rem' }}>@thehouseofjnb</div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {SITE_CONFIG.seasonYear} House of JNB.</div>
          <div>#BodyReadySoulReady</div>
        </div>
      </div>
    </footer>
  );
}
