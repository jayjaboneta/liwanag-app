import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="nav-logo" style={{ marginBottom: 0 }}>
              <div className="nav-logo-icon">L</div>
              <span className="nav-logo-text" style={{ color: '#fff' }}>Liwanag</span>
            </Link>
            <p className="footer-brand-text">
              Liwanag means &ldquo;light&rdquo; in Filipino. We are a parent-driven resource
              dedicated to bringing evidence-based autism information to Filipino families.
            </p>
          </div>
          <div className="footer-col">
            <h4>Learn</h4>
            <Link href="/understanding-asd">Understanding ASD</Link>
            <Link href="/cfd-fraa">CFD &amp; FRAA</Link>
            <Link href="/supplements">Supplements</Link>
            <Link href="/research">Research Library</Link>
          </div>
          <div className="footer-col">
            <h4>Tools</h4>
            <a href="https://atec-screener.vercel.app" target="_blank" rel="noopener noreferrer">ATEC Screener</a>
            <span style={{ opacity: 0.3 }}>Supplement Tracker</span>
            <span style={{ opacity: 0.3 }}>Evidence Rater</span>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <Link href="/doctors">Doctor Directory</Link>
            <Link href="#">About Us</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Liwanag. All rights reserved.</span>
          <span style={{ opacity: 0.6 }}>Non-commercial &bull; For informational purposes only</span>
        </div>
        <p className="footer-disclaimer">
          Liwanag is not a medical provider. All content is for informational purposes only and
          should not be considered medical advice. Always consult with a qualified healthcare
          professional before starting any treatment or intervention. Content is based on published
          research and personal experience.
        </p>
      </div>
    </footer>
  );
}
