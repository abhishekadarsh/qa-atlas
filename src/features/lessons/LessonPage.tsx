import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Captions, CheckCircle2, Clock3, Code2, Lightbulb, ListChecks, PauseCircle, PlayCircle, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { lessonRegistry, lessonSchoolBySlug } from "../../content/lessons/playwright-intro";
import { getLanguage, languageNames, supportedLanguages } from "../../lib/i18n";
import { isLessonComplete, markLessonComplete } from "../../lib/progress";
import type { Language, LessonContent } from "../../types/content";
import { NotFoundPage } from "../common/NotFoundPage";

export function LessonPage() {
  const { language: rawLanguage, schoolSlug, lessonSlug } = useParams();
  const language = getLanguage(rawLanguage);
  const lesson = lessonSlug ? lessonRegistry[lessonSlug]?.[language] : undefined;

  if (!lesson || !schoolSlug || !lessonSlug || lessonSchoolBySlug[lessonSlug] !== schoolSlug) return <NotFoundPage />;

  return (
    <LessonExperience
      key={lessonSlug}
      language={language}
      schoolSlug={schoolSlug}
      lessonSlug={lessonSlug}
      lesson={lesson}
    />
  );
}

interface LessonExperienceProps {
  language: Language;
  schoolSlug: string;
  lessonSlug: string;
  lesson: LessonContent;
}

function LessonExperience({ language, schoolSlug, lessonSlug, lesson }: LessonExperienceProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(() => isLessonComplete(lessonSlug));
  const [showResult, setShowResult] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [narrationEnabled, setNarrationEnabled] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isNarrating, setIsNarrating] = useState(false);
  const demoSteps = [
    { title: "Arrange", detail: "Open the application and prepare the starting state.", code: 'await page.goto("/checkout");', output: "Browser is on the checkout page." },
    { title: "Act", detail: "Perform the same action a real user would take.", code: 'await page.getByRole("button", { name: "Pay now" }).click();', output: "The Pay now button was clicked." },
    { title: "Assert", detail: "Verify that the application produced the expected result.", code: 'await expect(page.getByText("Payment successful")).toBeVisible();', output: "Expected confirmation is visible. Test passed." }
  ];
  const currentDemoStep = demoSteps[activeStep];

  const narrateStep = () => {
    if (!("speechSynthesis" in window)) return;
    if (isNarrating) {
      window.speechSynthesis.cancel();
      setIsNarrating(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(`${currentDemoStep.title}. ${currentDemoStep.detail} ${currentDemoStep.output}`);
    utterance.rate = playbackSpeed;
    utterance.onend = () => setIsNarrating(false);
    utterance.onerror = () => setIsNarrating(false);
    setIsNarrating(true);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (activeStep === demoSteps.length - 1) setIsPlaying(false);
      else setActiveStep(step => step + 1);
    }, 1600 / playbackSpeed);
    return () => window.clearTimeout(timer);
  }, [activeStep, isPlaying, demoSteps.length, playbackSpeed]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  return <div className="container lesson-layout">
    <aside className="lesson-sidebar">
      <Link to={`/${language}/learning-paths`} className="back-link"><ArrowLeft size={15} /> {lesson.ui.learningPaths}</Link>
      <span className="sidebar-label">{lesson.ui.schoolLabel}</span>
      <h3>Playwright + TypeScript</h3>
      <div className="sidebar-progress"><span style={{ width: completed ? "100%" : "8%" }} /></div>
      <small>{completed ? lesson.ui.progressDone : lesson.ui.progressStarted}</small>
      {Object.entries(lessonRegistry).map(([slug, translations], index) => {
        const item = translations[language];
        const isActive = slug === lessonSlug;
        return <Link
          key={slug}
          to={`/${language}/automation/${slug}`}
          className={`lesson-nav-item ${isActive ? "active" : ""}`}
          aria-current={isActive ? "page" : undefined}
        >
          <span className="lesson-nav-number">{String(index + 1).padStart(2, "0")}</span>
          <span><b>{item.title}</b><small>{item.ui.beginner} · {item.estimatedTime}</small></span>
          {isActive && <CheckCircle2 size={16} />}
        </Link>;
      })}
      <div className="lesson-coming">More lessons are being prepared.</div>
    </aside>
    <article className="lesson-content">
      <div className="lesson-topline">
        <span className="breadcrumb">{lesson.ui.breadcrumbCategory} <span>/</span> {lesson.ui.breadcrumbSection}</span>
        <div className="lesson-languages">{supportedLanguages.map(item => <Link key={item} to={`/${item}/${schoolSlug}/${lessonSlug}`} className={item === language ? "active" : ""}>{languageNames[item]}</Link>)}</div>
      </div>
      <div className="lesson-heading">
        <span className="section-kicker">{lesson.ui.lessonLabel} 01 · {lesson.ui.beginner}</span>
        <h1>{lesson.title}</h1><p>{lesson.subtitle}</p>
        <span className="lesson-time"><Clock3 size={15} /> {lesson.estimatedTime} {lesson.ui.readSuffix}</span>
      </div>
      <div className="learning-outcome"><Lightbulb size={19} /><p><b>{lesson.ui.learningOutcomeTitle}</b><br />{lesson.ui.learningOutcome}</p></div>
      <section className="interactive-demo" aria-labelledby="demo-title">
        <div className="demo-header"><div><span className="section-kicker">INTERACTIVE CONCEPT</span><h2 id="demo-title">See how a test runs</h2><p>Move through the steps. Watch the code and browser state update together.</p></div><div className="demo-player-tools"><button type="button" className={`demo-tool ${captionsEnabled ? "is-active" : ""}`} aria-pressed={captionsEnabled} onClick={() => setCaptionsEnabled(value => !value)}><Captions size={13}/> Captions</button><button type="button" className={`demo-tool ${narrationEnabled ? "is-active" : ""}`} aria-pressed={narrationEnabled} onClick={() => setNarrationEnabled(value => !value)}><Volume2 size={13}/> Narration {narrationEnabled ? "on" : "off"}</button><label className="demo-speed-control">Speed <select aria-label="Narration and animation speed" value={playbackSpeed} onChange={event => setPlaybackSpeed(Number(event.target.value))}><option value="0.75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label><span className="demo-live-pill"><i /> LIVE DEMO</span></div></div>
        <div className="demo-stage">
          <div className="demo-step-track">{demoSteps.map((step,index)=><button type="button" key={step.title} className={"demo-step "+(index===activeStep?"active ":"")+(index<activeStep?"visited":"")} onClick={()=>setActiveStep(index)} aria-current={index===activeStep?"step":undefined}><span>{index<activeStep?<CheckCircle2 size={14}/>:String(index+1).padStart(2,"0")}</span><b>{step.title}</b></button>)}</div>
          <div className="demo-visual-grid">
            <div className="demo-browser"><div className="demo-browser-bar"><span/><span/><span/><small>shop.example.com / checkout</small></div><div className="demo-browser-content">
              <div className="demo-browser-brand">northstar <span>STORE</span></div>
              <div className="demo-product"><div className="demo-product-art"><div/></div><div><b>Everyday backpack</b><small>Product · Qty 1</small><strong>$49.00</strong></div></div>
              <div className="demo-checkout-row"><span>Total</span><b>$49.00</b></div><div className={"demo-pay-button "+(activeStep>=1?"pay-active":"")}>Pay now {activeStep>=1&&<CheckCircle2 size={13}/>}</div>
              {activeStep===2&&<div className="demo-success"><CheckCircle2 size={15}/> Payment successful</div>}
            </div></div>
            <div className="demo-explainer" key={activeStep}><span className="demo-step-counter">STEP 0{activeStep+1} / 03</span><h3>{currentDemoStep.title}</h3><p>{currentDemoStep.detail}</p><div className="demo-code-line"><span>TS</span><code>{currentDemoStep.code}</code></div><div className="demo-output" aria-live="polite"><CheckCircle2 size={15}/><span><b>Browser state</b>{currentDemoStep.output}</span></div>
              <div className="demo-caption" aria-live="polite" hidden={!captionsEnabled}><span>CAPTION</span>{currentDemoStep.detail}</div><div className="demo-controls"><button type="button" className="demo-reset" onClick={()=>{setIsPlaying(false);setActiveStep(0);}}><RotateCcw size={13}/> Reset</button><div className="demo-control-actions"><button type="button" className="demo-play" onClick={()=>{if(activeStep===demoSteps.length-1&&!isPlaying)setActiveStep(0);setIsPlaying(value=>!value);}}>{isPlaying?<PauseCircle size={14}/>:<PlayCircle size={14}/>} {isPlaying?"Pause":"Guided mode"}</button><button type="button" className="demo-play" disabled={!narrationEnabled || !("speechSynthesis" in window)} onClick={narrateStep}>{isNarrating?<VolumeX size={14}/>:<Volume2 size={14}/>} {isNarrating?"Stop voice":"Narrate step"}</button><button type="button" className="button button-primary demo-next" onClick={()=>{setIsPlaying(false);setActiveStep(step=>(step+1)%demoSteps.length);}}>{activeStep===2?"Replay demo":"Next step"} <ArrowRight size={14}/></button></div></div>
            </div>
          </div>
        </div>
      </section>
      <div className="lesson-sections">{lesson.sections.map((section, index) => <section key={section.heading}><h2><span>{String(index + 1).padStart(2, "0")}</span>{section.heading}</h2><p>{section.body}</p></section>)}</div>
      <div className="concept-diagram" aria-label="The basic flow of an end-to-end test">
        <span className="diagram-label">{lesson.ui.diagramLabel}</span>
        <div className="diagram-flow"><div><b>01</b><strong>{lesson.ui.arrange}</strong><small>{lesson.ui.arrangeDescription}</small></div><ArrowRight /><div><b>02</b><strong>{lesson.ui.act}</strong><small>{lesson.ui.actDescription}</small></div><ArrowRight /><div><b>03</b><strong>{lesson.ui.assert}</strong><small>{lesson.ui.assertDescription}</small></div></div>
      </div>
      <section className="lesson-code-example" aria-labelledby="code-example-title">
        <div className="lesson-block-heading"><span className="section-kicker"><Code2 size={13} /> {lesson.ui.codeWalkthrough}</span><span className="code-language">{lesson.codeExample.language}</span></div>
        <h2 id="code-example-title">{lesson.codeExample.title}</h2>
        <pre className="lesson-code"><code>{lesson.codeExample.code}</code></pre>
        <p className="lesson-explanation">{lesson.codeExample.explanation}</p>
      </section>
      <section className="lesson-assignment" aria-labelledby="assignment-title">
        <div className="lesson-block-heading"><span className="section-kicker"><ListChecks size={13} /> {lesson.ui.practice}</span><span className="code-language">{lesson.ui.tryItYourself}</span></div>
        <h2 id="assignment-title">{lesson.assignment.title}</h2>
        <p>{lesson.assignment.scenario}</p>
        <ol>{lesson.assignment.tasks.map((task, index) => <li key={task}><span>{index + 1}</span>{task}</li>)}</ol>
        <div className="expected-outcome"><b>{lesson.ui.expectedOutcome}</b><p>{lesson.assignment.expectedOutcome}</p></div>
      </section>
      <section className="quiz-card" aria-labelledby="quiz-title">
        <span className="section-kicker">{lesson.ui.quickCheck}</span><h2 id="quiz-title">{lesson.quiz.question}</h2>
        <div className="quiz-options">{lesson.quiz.options.map((option, index) => <button key={option} type="button" aria-pressed={selected === index} className={`quiz-option ${selected === index ? "selected" : ""} ${showResult && index === lesson.quiz.answer ? "correct" : ""}`} onClick={() => { setSelected(index); setShowResult(false); }}>{String.fromCharCode(65 + index)} <span>{option}</span></button>)}</div>
        <button type="button" className="button button-primary quiz-submit" disabled={selected === null} onClick={() => setShowResult(true)}>{lesson.ui.checkAnswer}</button>
        {showResult && <p className={`quiz-feedback ${selected === lesson.quiz.answer ? "feedback-correct" : "feedback-wrong"}`} role="status">{selected === lesson.quiz.answer ? lesson.ui.correct : lesson.ui.incorrect} {lesson.quiz.explanation}</p>}
      </section>
      <div className="lesson-complete-row"><div><b>{completed ? lesson.ui.lessonCompleted : lesson.ui.finished}</b><p>{lesson.ui.progressSaved}</p></div><button type="button" className={`button ${completed ? "button-secondary" : "button-primary"}`} onClick={() => { markLessonComplete(lessonSlug); setCompleted(true); }}><CheckCircle2 size={16} /> {completed ? lesson.ui.completed : lesson.ui.markComplete}</button></div>
    </article>
  </div>;
}
