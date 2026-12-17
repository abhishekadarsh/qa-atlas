import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import { BookOpen, Menu, Sparkles } from "lucide-react";
import { getLanguage, languageNames, supportedLanguages, copy } from "../../lib/i18n";

export function SiteLayout() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const text = copy[language];

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link to={`/${language}`} className="brand" aria-label="QA Atlas home">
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
                <Link key={item} to={location.pathname.replace(/^\/(en|hi|hing)(?=\/|$)/, `/${item}`)} className={item === language ? "active" : ""} aria-current={item === language ? "page" : undefined}>{languageNames[item]}</Link>
              ))}
            </div>
            <Link className="button button-small button-primary header-cta" to={`/${language}/learning-paths`}>{text.start}</Link>
            <button className="mobile-menu" aria-label="Open navigation menu" onClick={() => document.querySelector(".mobile-nav")?.classList.toggle("is-open")}><Menu size={20} /></button>
          </div>
        </div>
        <div className="mobile-nav"><Link to={`/${language}/learning-paths`}>{text.navPaths}</Link></div>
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