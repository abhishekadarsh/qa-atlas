import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Code2, Lightbulb, ListChecks } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { playwrightIntro } from "../../content/lessons/playwright-intro";
import { getLanguage, languageNames, supportedLanguages } from "../../lib/i18n";
import { isLessonComplete, markLessonComplete } from "../../lib/progress";

export function LessonPage() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const lesson = playwrightIntro[language];
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(() => isLessonComplete("playwright-intro"));
  const [showResult, setShowResult] = useState(false);

  return <div className="container lesson-layout">
    <aside className="lesson-sidebar"><Link to={`/${language}/learning-paths`} className="back-link"><ArrowLeft size={15} /> Learning paths</Link><span className="sidebar-label">AUTOMATION TESTING</span><h3>Playwright + TypeScript</h3><div className="sidebar-progress"><span style={{ width: completed ? "100%" : "8%" }} /></div><small>{completed ? "1 of 1 lesson completed" : "Start your learning path"}</small><div className="lesson-nav-item active"><span className="lesson-nav-number">01</span><span><b>Meet Playwright</b><small>Introduction · 12 min</small></span><CheckCircle2 size={16} /></div><div className="lesson-coming">More lessons are being prepared.</div></aside>
    <article className="lesson-content">
      <div className="lesson-topline"><span className="breadcrumb">Automation <span>/</span> Getting started</span><div className="lesson-languages">{supportedLanguages.map(item => <Link key={item} to={`/${item}/automation/playwright-intro`} className={item === language ? "active" : ""}>{languageNames[item]}</Link>)}</div></div>
      <div className="lesson-heading"><span className="section-kicker">LESSON 01 · BEGINNER</span><h1>{lesson.title}</h1><p>{lesson.subtitle}</p><span className="lesson-time"><Clock3 size={15} /> {lesson.estimatedTime} read</span></div>
      <div className="learning-outcome"><Lightbulb size={19} /><p><b>In this lesson</b><br />Understand what Playwright is, why teams use it, and how to think about your first end-to-end test.</p></div>
      <div className="lesson-sections">{lesson.sections.map((section, index) => <section key={section.heading}><h2><span>{String(index + 1).padStart(2, "0")}</span>{section.heading}</h2><p>{section.body}</p></section>)}</div>
      <div className="concept-diagram" aria-label="The basic flow of an end-to-end test">
        <span className="diagram-label">THE TESTING LOOP</span><div className="diagram-flow"><div><b>01</b><strong>Arrange</strong><small>Set the starting state</small></div><ArrowRight /><div><b>02</b><strong>Act</strong><small>Perform user action</small></div><ArrowRight /><div><b>03</b><strong>Assert</strong><small>Verify the outcome</small></div></div>
      </div>
      <section className="lesson-code-example" aria-labelledby="code-example-title">
        <div className="lesson-block-heading"><span className="section-kicker"><Code2 size={13} /> CODE WALKTHROUGH</span><span className="code-language">{lesson.codeExample.language}</span></div>
        <h2 id="code-example-title">{lesson.codeExample.title}</h2>
        <pre className="lesson-code"><code>{lesson.codeExample.code}</code></pre>
        <p className="lesson-explanation">{lesson.codeExample.explanation}</p>
      </section>
      <section className="lesson-assignment" aria-labelledby="assignment-title">
        <div className="lesson-block-heading"><span className="section-kicker"><ListChecks size={13} /> PRACTICE</span><span className="code-language">TRY IT YOURSELF</span></div>
        <h2 id="assignment-title">{lesson.assignment.title}</h2>
        <p>{lesson.assignment.scenario}</p>
        <ol>{lesson.assignment.tasks.map((task, index) => <li key={task}><span>{index + 1}</span>{task}</li>)}</ol>
        <div className="expected-outcome"><b>Expected outcome</b><p>{lesson.assignment.expectedOutcome}</p></div>
      </section>
      <section className="quiz-card" aria-labelledby="quiz-title">
        <span className="section-kicker">QUICK KNOWLEDGE CHECK</span><h2 id="quiz-title">{lesson.quiz.question}</h2>
        <div className="quiz-options">{lesson.quiz.options.map((option, index) => <button key={option} type="button" aria-pressed={selected === index} className={`quiz-option ${selected === index ? "selected" : ""} ${showResult && index === lesson.quiz.answer ? "correct" : ""}`} onClick={() => { setSelected(index); setShowResult(false); }}>{String.fromCharCode(65 + index)} <span>{option}</span></button>)}</div>
        <button type="button" className="button button-primary quiz-submit" disabled={selected === null} onClick={() => setShowResult(true)}>Check answer</button>
        {showResult && <p className={`quiz-feedback ${selected === lesson.quiz.answer ? "feedback-correct" : "feedback-wrong"}`} role="status">{selected === lesson.quiz.answer ? "Correct!" : "Not quite."} {lesson.quiz.explanation}</p>}
      </section>
      <div className="lesson-complete-row"><div><b>{completed ? "Lesson completed" : "Finished this lesson?"}</b><p>Your progress is saved on this device.</p></div><button type="button" className={`button ${completed ? "button-secondary" : "button-primary"}`} onClick={() => { markLessonComplete("playwright-intro"); setCompleted(true); }}><CheckCircle2 size={16} /> {completed ? "Completed" : "Mark as complete"}</button></div>
    </article>
  </div>;
}