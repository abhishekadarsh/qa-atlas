import { ArrowRight, ArrowUpRight, BookOpen, Bot, Braces, CheckCircle2, Code2, Compass, Layers3, Play, Sparkles, Workflow } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { schools } from "../../content/schools";
import { copy, getLanguage } from "../../lib/i18n";

const learningModes = [
  { icon: Workflow, title: "See it work", text: "Animated concepts and visual walkthroughs make complex flows easier to understand." },
  { icon: Braces, title: "Explore real code", text: "Follow practical examples and understand what each important line does." },
  { icon: Layers3, title: "Practice the skill", text: "Check your understanding with short challenges, quizzes and assignments." },
];

export function HomePage() {
  const { language: rawLanguage } = useParams();
  const language = getLanguage(rawLanguage);
  const text = copy[language];

  return (
    <>
      <section className="atlas-hero">
        <div className="atlas-hero-noise" aria-hidden="true" />
        <div className="container atlas-hero-grid">
          <div className="atlas-hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> THE LEARNING PLATFORM FOR QUALITY ENGINEERS</div>
            <h1>Don't just test software.<br /><span>Engineer quality.</span></h1>
            <p className="atlas-hero-description">Build the skills to test smarter, automate confidently and bring AI into modern quality engineering.</p>
            <div className="atlas-hero-actions">
              <Link to={`/${language}/learning-paths`} className="button button-primary">Explore learning paths <ArrowRight size={17} /></Link>
              <Link to={`/${language}/automation/playwright-intro`} className="atlas-text-cta"><span className="atlas-play-icon"><Play size={13} fill="currentColor" /></span> Preview a lesson</Link>
            </div>
            <div className="atlas-hero-meta"><span><CheckCircle2 size={15} /> Practical, project-led learning</span><span><Sparkles size={15} /> Built for the AI era</span></div>
          </div>
          <div className="atlas-hero-stage" aria-label="Illustration of a visual software testing lesson">
            <div className="stage-orbit stage-orbit-one" /><div className="stage-orbit stage-orbit-two" />
            <div className="stage-topline"><span><span className="stage-live-dot" /> INTERACTIVE LEARNING</span><span>01 / 03</span></div>
            <div className="stage-window">
              <div className="stage-window-head"><span className="stage-window-icon"><Workflow size={15} /></span><div><b>How an automated test works</b><small>Follow the journey, one step at a time</small></div><span className="stage-window-menu">•••</span></div>
              <div className="stage-journey">
                <div className="journey-node node-one"><span className="journey-icon"><Compass size={17} /></span><b>Arrange</b><small>Open the page</small></div>
                <div className="journey-connector"><i /></div>
                <div className="journey-node node-two"><span className="journey-icon"><Play size={16} /></span><b>Act</b><small>Click a button</small></div>
                <div className="journey-connector"><i /></div>
                <div className="journey-node node-three"><span className="journey-icon"><CheckCircle2 size={17} /></span><b>Assert</b><small>Verify the result</small></div>
              </div>
              <div className="stage-code"><div><span>test</span>("checkout flow", <em>async</em> ({'{'} page {'}'}) =&gt; {'{'}</div><div className="stage-code-active">  <strong>await</strong> page.goto("/checkout");</div><div>  <strong>await</strong> page.getByRole("button").click();</div><div>{'}'});</div></div>
              <div className="stage-footer"><span><span className="stage-live-dot" /> Concept preview</span><span>Visual + code + practice</span></div>
            </div>
            <div className="stage-float stage-float-top"><Sparkles size={14} /> Learn visually</div>
            <div className="stage-float stage-float-bottom"><Code2 size={14} /> Real-world examples</div>
          </div>
        </div>
        <div className="atlas-hero-bottom"><div className="container"><span>FROM FOUNDATIONS TO ADVANCED ENGINEERING</span><div><b>MANUAL QA</b><i /><b>AUTOMATION</b><i /><b>SDET</b><i /><b>AI FOR QA</b></div></div></div>
      </section>

      <section className="atlas-section container">
        <div className="atlas-section-heading"><div><span className="section-kicker">LEARN WITH CLARITY</span><h2>Understand the why.<br /><span>Practice the how.</span></h2></div><p>Not another wall of documentation. Learn through visual explanations, hands-on examples and practical challenges that build real engineering skills.</p></div>
        <div className="learning-mode-grid">{learningModes.map(({icon: Icon,title, text},index)=><article className="learning-mode-card" key={title}><span className="mode-index">0{index+1}</span><span className="mode-icon"><Icon size={21}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="atlas-path-section">
        <div className="container">
          <div className="atlas-section-heading"><div><span className="section-kicker">YOUR SKILL JOURNEY</span><h2>Choose your <span>learning path.</span></h2></div><Link to={`/${language}/learning-paths`} className="atlas-inline-link">View all paths <ArrowUpRight size={16}/></Link></div>
          <div className="atlas-path-grid">{schools.map((school,index)=><Link to={`/${language}/learning-paths`} className={`atlas-path-card path-card-${index+1}`} key={school.slug}><div className="path-card-top"><span className="path-card-symbol">{school.icon}</span><span className={school.status==="available"?"path-status path-status-live":"path-status"}>{school.status==="available"?"START LEARNING":"COMING SOON"}</span></div><h3>{school.title[language]}</h3><p>{school.description[language]}</p><div className="path-card-bottom"><span>{school.lessons} lessons planned</span><ArrowUpRight size={17}/></div></Link>)}</div>
        </div>
      </section>

      <section className="atlas-feature-band"><div className="container atlas-feature-inner"><div><span className="section-kicker">START BUILDING TODAY</span><h2>Your next QA skill starts<br/><span>with one lesson.</span></h2><p>Begin with Playwright, understand the fundamentals and build toward a production-ready automation framework.</p><Link to={`/${language}/automation/playwright-intro`} className="button button-primary">Start the Playwright path <ArrowRight size={17}/></Link></div><div className="feature-stack"><div><BookOpen size={18}/><span><b>Structured lessons</b><small>One clear concept at a time</small></span><CheckCircle2 size={16}/></div><div><Code2 size={18}/><span><b>Practical code</b><small>Examples you can apply at work</small></span><CheckCircle2 size={16}/></div><div><Bot size={18}/><span><b>AI-ready mindset</b><small>Quality engineering for what's next</small></span><Sparkles size={16}/></div></div></div></section>
    </>
  );
}
