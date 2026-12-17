import { ArrowRight, Bot, Braces, CheckCircle2, Code2, Compass, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { schools } from "../../content/schools";
import { copy, getLanguage } from "../../lib/i18n";

export function HomePage() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const text = copy[language];

  return (
    <>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> {text.eyebrow}</div>
          <h1>{text.heroTitle}</h1>
          <p className="hero-copy">{text.heroText}</p>
          <div className="hero-actions">
            <Link to={`/${language}/learning-paths`} className="button button-primary">{text.explore}<ArrowRight size={17} /></Link>
            <Link to={`/${language}/automation/playwright-intro`} className="button button-ghost"><BookOpenIcon /> {text.openLesson}</Link>
          </div>
          <div className="hero-proof"><span><CheckCircle2 size={15} /> Practical lessons</span><span><Code2 size={15} /> Real-world projects</span><span><Sparkles size={15} /> AI for QA</span></div>
        </div>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-code-card" aria-hidden="true"><div className="code-card-top"><span /><span /><span /><small>first-test.spec.ts</small></div><pre><code><span className="code-purple">test</span>(<span className="code-green">'homepage loads'</span>, <span className="code-purple">async</span> ({'{'} page {'}'}) =&gt; {'{'}{"\n"}  <span className="code-purple">await</span> page.goto(<span className="code-green">'/'</span>);{"\n"}  <span className="code-purple">await</span> expect(page).toHaveTitle(/QA Atlas/);{"\n"}{'}'});</code></pre><div className="code-card-status"><span className="status-pulse" /> Test passed <b>✓</b></div></div>
      </section>

      <section className="section container">
        <div className="section-heading"><div><span className="section-kicker">EXPLORE QA ATLAS</span><h2>{text.schoolsTitle}</h2><p>{text.schoolsText}</p></div><Link to={`/${language}/learning-paths`} className="text-link">{text.explore} <ArrowRight size={16} /></Link></div>
        <div className="school-grid">
          {schools.map((school, index) => (
            <article className={`school-card school-card-${index + 1}`} key={school.slug}>
              <div className="school-card-top"><span className="school-icon">{school.icon}</span><span className={school.status === "available" ? "status-tag status-live" : "status-tag"}>{school.status === "available" ? text.available : text.soon}</span></div>
              <h3>{school.title[language]}</h3><p>{school.description[language]}</p>
              <div className="school-card-bottom"><span>{school.lessons} lessons planned</span><ArrowRight size={17} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="container featured-wrap">
          <div className="featured-copy"><span className="section-kicker">{text.featured}</span><h2>{text.featuredTitle}</h2><p>{text.featuredText}</p><Link to={`/${language}/automation/playwright-intro`} className="button button-primary">{text.openLesson}<ArrowRight size={17} /></Link></div>
          <div className="featured-visual"><div className="visual-glow" /><div className="visual-panel"><div className="visual-panel-header"><span><Braces size={16} /> playwright.config.ts</span><span className="live-dot" /></div><div className="visual-lines"><i /><i /><i /><i /><i /><i /></div><div className="visual-bottom"><span><Bot size={16} /> Browser automation</span><span>TypeScript</span></div></div><div className="floating-chip chip-top"><Compass size={15} /> Learn by doing</div><div className="floating-chip chip-bottom"><Sparkles size={15} /> AI-ready skills</div></div>
        </div>
      </section>
    </>
  );
}

function BookOpenIcon() { return <Code2 size={17} />; }