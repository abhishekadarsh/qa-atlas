import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { schools } from "../../content/schools";
import { copy, getLanguage } from "../../lib/i18n";

export function SchoolsPage() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const text = copy[language];
  return <section className="section container page-section">
    <span className="section-kicker">QA ATLAS CURRICULUM</span>
    <h1 className="page-title">{text.schoolsTitle}</h1>
    <p className="page-intro">{text.schoolsText}</p>
    <div className="school-grid school-grid-page">
      {schools.map((school, index) => <article className={`school-card school-card-${index + 1}`} key={school.slug}>
        <div className="school-card-top"><span className="school-icon">{school.icon}</span><span className={school.status === "available" ? "status-tag status-live" : "status-tag"}>{school.status === "available" ? text.available : text.soon}</span></div>
        <h2>{school.title[language]}</h2><p>{school.description[language]}</p>
        <div className="school-card-bottom"><span>{school.lessons} lessons planned</span>{school.slug === "automation" ? <Link to={`/${language}/automation/playwright-intro`} aria-label="Open Playwright introduction"><ArrowRight size={18} /></Link> : <ArrowRight size={17} />}</div>
      </article>)}
    </div>
  </section>;
}