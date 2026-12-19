import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useParams } from "react-router-dom";
import { Menu, Sparkles, X } from "lucide-react";
import { getLanguage, languageNames, supportedLanguages, copy } from "../../lib/i18n";

export function SiteLayout() {
  const { language: rawLanguage } = useParams();
  const { pathname } = useLocation();
  const language = getLanguage(rawLanguage);
  const text = copy[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const localizedPath = (nextLanguage: string) =>
    pathname.replace(/^\/(en|hi|hing)(?=\/|$)/, `/${nextLanguage}`);

  return (
    <div className="app-shell">
      <header className="site-header site-header-reference">
        <div className="container header-inner">
          <Link to={`/${language}`} className="brand" aria-label="QA Atlas home" onClick={() => setMobileMenuOpen(false)}>
            <span className="brand-mark"><span>Q</span><i /></span>
            <span>QA <b>ATLAS</b></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to={`/${language}/learning-paths`}>{text.navPaths}</NavLink>
            <a href="#about">{text.navAbout}</a>
          </nav>
          <div className="header-actions">
            <div className="language-switcher" aria-label="Choose language">
              {supportedLanguages.map((item) => (
                <Link key={item} to={localizedPath(item)} onClick={() => setMobileMenuOpen(false)} className={item === language ? "active" : ""} aria-current={item === language ? "page" : undefined}>{languageNames[item]}</Link>
              ))}
            </div>
            <Link className="button button-small button-primary header-cta" to={`/${language}/learning-paths`}>{text.start}</Link>
            <button
              className="mobile-menu"
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className={`mobile-nav ${mobileMenuOpen ? "is-open" : ""}`} aria-label="Mobile navigation" hidden={!mobileMenuOpen}>
          <Link to={`/${language}/learning-paths`} onClick={() => setMobileMenuOpen(false)}>{text.navPaths}</Link>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>{text.navAbout}</a>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer" id="about">
        <div className="container footer-inner">
          <div className="brand footer-brand"><span className="brand-mark"><span>Q</span><i /></span><span>QA <b>ATLAS</b></span></div>
          <p>{text.footer}</p>
          <span className="footer-note"><Sparkles size={14} /> Learn QA. Evolve with AI.</span>
        </div>
      </footer>
    </div>
  );
}