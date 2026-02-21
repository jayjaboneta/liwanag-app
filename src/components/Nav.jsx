'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            <div className="nav-logo-icon">L</div>
            <span className="nav-logo-text">Liwanag</span>
          </Link>
          <ul className="nav-links">
            <li><Link href="/understanding-asd">About ASD</Link></li>
            <li><Link href="/cfd-fraa">CFD &amp; FRAA</Link></li>
            <li><Link href="/supplements">Supplements</Link></li>
            <li><Link href="/doctors">Doctors</Link></li>
            <li><Link href="/research">Research</Link></li>
            <li>
              <a href="https://atec-screener.vercel.app" target="_blank" rel="noopener noreferrer" className="nav-cta">
                ATEC Screener
              </a>
            </li>
          </ul>
          <button className="nav-mobile" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2B4A" strokeWidth="2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2B4A" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <Link href="/understanding-asd" onClick={closeMenu}>About ASD</Link>
        <Link href="/cfd-fraa" onClick={closeMenu}>CFD &amp; FRAA</Link>
        <Link href="/supplements" onClick={closeMenu}>Supplements &amp; Protocols</Link>
        <Link href="/doctors" onClick={closeMenu}>Doctor Directory</Link>
        <Link href="/research" onClick={closeMenu}>Research Library</Link>
        <a href="https://atec-screener.vercel.app" target="_blank" rel="noopener noreferrer" className="nav-cta" onClick={closeMenu}>
          Open ATEC Screener
        </a>
      </div>
    </>
  );
}
