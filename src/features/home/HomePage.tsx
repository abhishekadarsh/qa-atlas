import { ArrowRight, Award, BookOpen, CheckCircle2, Flame, GraduationCap, Play, Sparkles, Target } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { schools } from "../../content/schools";
import { getCompletedLessons } from "../../lib/progress";
import { copy, getLanguage } from "../../lib/i18n";
import "./dashboard.css";

const dashboardCopy = {
  en: {
    welcome: "Welcome to QA Atlas", welcomeText: "Build your next quality engineering skill, one lesson at a time.",
    continue: "Continue learning", browse: "Browse lessons", completed: "Lessons completed",
    schools: "Learning schools", focus: "Your current path", streak: "Learning streak",
    available: "lessons available", schoolsText: "learning areas", active: "Start your first lesson",
    streakText: "A small step today starts your streak.", universe: "YOUR LEARNING UNIVERSE",
    universeTitle: "Your QA journey starts here", universeText: "Every concept you master is another step toward becoming a stronger quality engineer.",
    explore: "Explore your learning universe", activity: "Your learning activity", activityText: "Your completed lessons will appear here as you make progress.",
    next: "Continue where you left off", first: "Start with the foundations", lesson: "Meet Playwright",
    lessonText: "Understand browser automation and the testing loop.", path: "AUTOMATION TESTING",
    progress: "Your progress is saved on this device.", catalogue: "Explore learning schools", viewAll: "View all learning paths",
    planned: "lessons planned", start: "Explore school"
  },
  hi: {
    welcome: "QA Atlas में आपका स्वागत है", welcomeText: "हर लेसन के साथ क्वालिटी इंजीनियरिंग की नई स्किल सीखें।",
    continue: "सीखना जारी रखें", browse: "लेसन देखें", completed: "पूरे किए गए लेसन",
    schools: "लर्निंग स्कूल", focus: "आपका मौजूदा पाथ", streak: "लर्निंग स्ट्रीक",
    available: "लेसन उपलब्ध", schoolsText: "सीखने के क्षेत्र", active: "पहला लेसन शुरू करें",
    streakText: "आज का छोटा कदम आपकी स्ट्रीक शुरू करेगा।", universe: "आपकी लर्निंग यूनिवर्स",
    universeTitle: "आपकी QA यात्रा यहाँ से शुरू होती है", universeText: "हर नया कॉन्सेप्ट आपको एक बेहतर क्वालिटी इंजीनियर बनने के करीब ले जाता है।",
    explore: "लर्निंग यूनिवर्स देखें", activity: "आपकी लर्निंग एक्टिविटी", activityText: "प्रगति के साथ पूरे किए गए लेसन यहाँ दिखेंगे।",
    next: "जहाँ छोड़ा था वहाँ से शुरू करें", first: "बुनियादी बातों से शुरू करें", lesson: "Playwright से परिचय",
    lessonText: "ब्राउज़र ऑटोमेशन और टेस्टिंग लूप को समझें।", path: "ऑटोमेशन टेस्टिंग",
    progress: "आपकी प्रगति इसी डिवाइस पर सेव होती है।", catalogue: "लर्निंग स्कूल एक्सप्लोर करें", viewAll: "सभी लर्निंग पाथ देखें",
    planned: "लेसन की योजना", start: "स्कूल देखें"
  },
  hing: {
    welcome: "QA Atlas mein aapka swagat hai", welcomeText: "Har lesson ke saath quality engineering ki nayi skill build karein.",
    continue: "Learning continue karein", browse: "Lessons dekhein", completed: "Lessons completed",
    schools: "Learning schools", focus: "Aapka current path", streak: "Learning streak",
    available: "lessons available", schoolsText: "learning areas", active: "Apna first lesson shuru karein",
    streakText: "Aaj ka chhota step aapki streak shuru karega.", universe: "YOUR LEARNING UNIVERSE",
    universeTitle: "Aapki QA journey yahan se shuru hoti hai", universeText: "Har concept aapko ek stronger quality engineer banne ke kareeb le jaata hai.",
    explore: "Learning universe explore karein", activity: "Aapki learning activity", activityText: "Progress ke saath completed lessons yahan dikhenge.",
    next: "Jahan chhoda tha wahan se continue karein", first: "Fundamentals se shuru karein", lesson: "Meet Playwright",
    lessonText: "Browser automation aur testing loop samjhein.", path: "AUTOMATION TESTING",
    progress: "Aapki progress isi device par save hoti hai.", catalogue: "Learning schools explore karein", viewAll: "Saare learning paths dekhein",
    planned: "lessons planned", start: "Explore school"
  }
} as const;

export function HomePage() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const text = copy[language];
  const labels = dashboardCopy[language];
  const completed = getCompletedLessons();
  const completedCount = completed.filter((slug) => ["playwright-intro", "typescript-fundamentals"].includes(slug)).length;
  const nextLesson = completed.includes("playwright-intro") ? "typescript-fundamentals" : "playwright-intro";
  const nextTitle = nextLesson === "typescript-fundamentals" ? "TypeScript essentials for test automation" : labels.lesson;
  const nextDescription = nextLesson === "typescript-fundamentals"
    ? "Learn the TypeScript essentials used in maintainable test automation."
    : labels.lessonText;
  const lessonUrl = `/${language}/automation/${nextLesson}`;
  const progress = Math.round((completedCount / 2) * 100);

  return (
    <div className="learner-dashboard">
      <div className="dashboard-container">
        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-eyebrow">LEARN QA. EVOLVE WITH AI.</span>
            <h1>{labels.welcome}</h1>
            <p>{labels.welcomeText}</p>
          </div>
          <div className="dashboard-welcome-actions">
            <Link className="dashboard-primary-button" to={lessonUrl}><Play size={16} /> {labels.continue}</Link>
            <Link className="dashboard-secondary-button" to={`/${language}/learning-paths`}>{labels.browse}</Link>
          </div>
        </section>

        <section className="dashboard-stats" aria-label="Learning overview">
          <article className="dashboard-stat">
            <span className="dashboard-stat-icon stat-blue"><BookOpen size={19}/></span>
            <span className="dashboard-stat-label">{labels.completed}</span>
            <strong>{completedCount}<small> / 2</small></strong>
            <div className="dashboard-progress"><span style={{width:`${progress}%`}}/></div>
            <small className="dashboard-stat-foot">{progress}% of available lessons completed</small>
          </article>
          <article className="dashboard-stat">
            <span className="dashboard-stat-icon stat-green"><GraduationCap size={19}/></span>
            <span className="dashboard-stat-label">{labels.schools}</span>
            <strong>{schools.length}</strong>
            <small className="dashboard-stat-foot">{labels.schoolsText}</small>
          </article>
          <article className="dashboard-stat">
            <span className="dashboard-stat-icon stat-violet"><Target size={19}/></span>
            <span className="dashboard-stat-label">{labels.focus}</span>
            <strong className="dashboard-stat-word">Playwright</strong>
            <small className="dashboard-stat-foot">TypeScript · Automation</small>
          </article>
          <article className="dashboard-stat">
            <span className="dashboard-stat-icon stat-orange"><Flame size={19}/></span>
            <span className="dashboard-stat-label">{labels.streak}</span>
            <strong className="dashboard-stat-word">{labels.active}</strong>
            <small className="dashboard-stat-foot">{labels.streakText}</small>
          </article>
        </section>

        <section className="dashboard-universe">
          <div className="dashboard-universe-stars" aria-hidden="true"/>
          <div className="dashboard-universe-copy">
            <span>{labels.universe}</span>
            <h2>{labels.universeTitle}</h2>
            <p>{labels.universeText}</p>
          </div>
          <Link to={`/${language}/learning-paths`} className="dashboard-universe-link">{labels.explore} <ArrowRight size={16}/></Link>
        </section>

        <section className="dashboard-lower-grid">
          <article className="dashboard-panel dashboard-activity">
            <div className="dashboard-panel-heading"><h2>{labels.activity}</h2><span>LOCAL PROGRESS</span></div>
            <div className="dashboard-activity-empty">
              <span className="dashboard-activity-icon"><Sparkles size={22}/></span>
              <strong>{completedCount ? `${completedCount} lessons completed` : "Your learning journey is ready"}</strong>
              <p>{labels.activityText}</p>
              <div className="dashboard-week-bars" aria-hidden="true">{["M","T","W","T","F","S","S"].map((day,index)=><div key={index}><i className={index < completedCount ? "is-active" : ""}/><small>{day}</small></div>)}</div>
            </div>
          </article>
          <article className="dashboard-panel dashboard-continue">
            <div className="dashboard-panel-heading"><h2>{labels.next}</h2><span>{completedCount}/2 COMPLETE</span></div>
            <Link className="dashboard-lesson-card" to={lessonUrl}>
              <div className="dashboard-lesson-main">
                <span>{labels.path}</span>
                <h3>{nextTitle}</h3>
                <p>{nextDescription}</p>
                <div className="dashboard-progress"><span style={{width:`${progress}%`}}/></div>
                <small>{completedCount} of 2 lessons completed · {labels.progress}</small>
              </div>
              <span className="dashboard-lesson-play"><Play size={17}/></span>
            </Link>
          </article>
        </section>

        <section className="dashboard-catalogue">
          <div className="dashboard-catalogue-heading">
            <div><span className="dashboard-eyebrow">BUILD YOUR SKILLS</span><h2>{labels.catalogue}</h2></div>
            <Link to={`/${language}/learning-paths`}>{labels.viewAll} <ArrowRight size={15}/></Link>
          </div>
          <div className="dashboard-school-grid">
            {schools.map((school,index)=><Link to={`/${language}/learning-paths`} className="dashboard-school-card" key={school.slug}>
              <span className={`dashboard-school-icon school-tone-${index%4}`}>{school.icon}</span>
              <span className="dashboard-school-copy"><strong>{school.title[language]}</strong><small>{school.lessons} {labels.planned}</small></span>
              <ArrowRight size={16}/>
            </Link>)}
          </div>
        </section>
      </div>
    </div>
  );
}
