import {useState,useEffect,lazy,Suspense} from 'react';
import {ArrowDown,ArrowUpRight,FileText,Film,Menu,X,Pause,Play,ChevronDown} from 'lucide-react';
import UnifiedMethod from './UnifiedMethod';
import ContinuationEvidence from './ContinuationEvidence';
import AdditionalEvidence from './AdditionalEvidence';
import ModelingStudies from './ModelingStudies';
import HumanoidBackdrop from './HumanoidBackdrop';
import {usePageMotion,PipelineExplorer,TimingExplorer,ProjectFilm} from './PageExperience';
const G1Replay=lazy(()=>import('./G1Replay'));
import './redesign.css';
import './design-refinements.css';
import './robot-experience.css';
import './humanoid-background.css';
import './dark-project.css';
import './experiment-hierarchy.css';
import './final-reading.css';
import './story-order.css';

const reportDoi = "https://doi.org/10.5281/zenodo.24669406";
const links=[['abstract','Abstract'],['highlights','Highlights'],['method','Method'],['setup','Setup'],['experiments','Experiments'],['results','Results'],['video','Video'],['paper','Paper']];

export default function App(){
 const {section,progress}=usePageMotion();const [menu,setMenu]=useState(false),[paused,setPaused]=useState(false);
 useEffect(()=>{const open=()=>{if(location.hash==='#additional-experiments'){const d=document.querySelector<HTMLDetailsElement>('.supplementary-section>details');if(d)d.open=true;}};open();addEventListener('hashchange',open);return()=>removeEventListener('hashchange',open)},[]);
 return <><a className="skip-link" href="#abstract">Skip to content</a><HumanoidBackdrop paused={paused}/>
 <header className="site-nav"><a className="wordmark" href="#top"><b>Dyna<span>Mo</span></b><span>HUMANOID MOTION</span></a><nav aria-label="Project sections" className={menu?'is-open':''}>{links.map(([id,label])=><a key={id} href={'#'+id} aria-current={section===id?'location':undefined} onClick={()=>setMenu(false)}>{label}</a>)}</nav><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'}>{menu?<X size={21}/>:<Menu size={21}/>}</button><div className="reading-progress" style={{transform:`scaleX(${progress})`}}/></header>
 <main className="research-page">
 <section id="top" className="project-hero">
 <h1 className="paper-title"><span className="title-prefix"><b>Dyna</b><strong>Mo</strong>:</span> Contact-Implicit Dynamic Motion Optimization and Energy-Aware Control for Humanoid Choreography</h1>
 <div className="hero-author"><a href="https://styokuok.github.io/main" target="_blank" rel="noreferrer">Zhenghe Guo <ArrowUpRight size={14}/></a><span>Zhejiang University</span><a className="hero-email" href="mailto:zhenghe.guo@outlook.com">zhenghe.guo@outlook.com</a></div>
 <p className="hero-award"><strong>National First Prize</strong><span>(Top 2%) in the Asian and Pacific Mathematical Contest in Modeling 2025</span></p>
 <div className="resource-links"><a className="primary-link" href="docs/dynamo-research-paper.pdf"><FileText size={17}/>Paper<ArrowUpRight size={15}/></a><a href={reportDoi} target="_blank" rel="noreferrer">Technical Report<ArrowUpRight size={15}/></a><a href="#video"><Film size={17}/>Project video</a><a href="docs/problem-A.pdf">Problem statement<ArrowUpRight size={15}/></a></div>
 <p className="hero-tldr">Given a humanoid motion reference, DynaMo solves for contact forces and joint motion, tracks them with MPC and whole-body torque control, and selects task-preserving timing using the cost of execution.</p>
 <div className="hero-process" aria-label="Project workflow"><span>Task &amp; motion reference</span><b>→</b><span>Optimize motion &amp; contact forces</span><b>→</b><span>Torque execution &amp; measured cost</span></div>
 <a className="explore-cue" href="#abstract">Explore the method and experiments <ArrowDown size={15}/></a></section>

 <ProjectFilm/>

 <section id="abstract" className="abstract-section reading-section" data-reveal><div className="section-heading"><span className="section-kicker">DYNAMO</span><h2>Abstract</h2></div><div className="abstract-text"><p>Humanoid motion must reconcile changing foot contact, whole-body balance, actuator limits and electrical energy use. <b>DYNAMO couples these requirements through shared motion, force and torque variables.</b> Contact-implicit trajectory optimization refines a task-preserving motion family; centroidal model-predictive control updates contact forces from measured state; whole-body inverse dynamics realizes bounded actuator torques; and an outer search selects timing parameters using completed executions.</p><p>The project combines mathematical studies of reachability, hybrid locomotion, coordinated upper-body motion and actuator energy with native Unitree G1 closed-loop experiments. The added suite evaluates long-distance walking, command transfer, contact-event feedback and matched energy controls. <b>No task-specific policy training is required.</b> Analytic profiles, retargeted recordings and public-policy rollouts provide explicitly identified references.</p></div></section>

 <section id="highlights" className="highlights-section" data-reveal><div className="section-heading"><span className="section-kicker">HIGHLIGHTS</span><h2>Highlights</h2></div><div className="task-highlights">
 <article><img loading="lazy" src="figures/g1_coordinated_motion.gif" alt="G1 whole-body arm and torso coordination"/><div><h3>Whole-body task tracking</h3><p>Reach, torso yaw, squat and bilateral choreography connect explicit task geometry to bounded joint-torque execution.</p><p>Hand-position RMS reaches 1.05 mm in the reach task; coordinated waist-yaw RMS is 0.00558°.</p><a href="#additional-experiments">Task settings and controls ↗</a></div></article>
 <article><img loading="lazy" src="validation/walk29_physical_support_24s_v1/paired-poster.jpg" alt="Reference and full G1 walking execution"/><div><h3>Locomotion and reference transfer</h3><p>The native 29-actuator robot executes a public-policy walking reference over 10.99 m, with 11.50 mm position RMS.</p><p>Turning, lateral and backward trials examine the same control interfaces under additional commands.</p><a href="#validation-walking">Walking comparisons ↗</a></div></article>
 <article><img loading="lazy" src="figures/continuation/film_outer.png" alt="Executed task depth and electrical-model score for two timings"/><div><h3>Task-preserving energy tuning</h3><p>Full contact planning, closed-loop execution and cost feedback select the timing of a preserved 100 mm squat.</p><p>Matched timing-only and same-force controls identify where the observed cost benefit comes from.</p><a href="#validation-outer">Optimization and matched controls ↗</a></div></article>
 </div></section>

 <section id="method" className="overview-section" data-reveal><div className="section-heading"><span className="section-kicker">FRAMEWORK OVERVIEW</span><h2>Method</h2><p>Select a stage to inspect its role, inputs and outputs. Measured state drives feedback; completed task performance drives the outer decision.</p></div><PipelineExplorer/></section>

 <div className="method-chapter"><UnifiedMethod/></div>

 <section id="setup" className="setup-section" data-reveal><div className="section-heading"><span className="section-kicker">EXPERIMENTAL SETUP</span><h2>Experimental Setup</h2></div><div className="setup-layout"><figure className="robot-portrait"><img loading="lazy" src="figures/g1_29dof_neutral.png" alt="Native Unitree G1 articulated robot model"/><figcaption>Unitree G1 · native articulation, inertias and collision geometry</figcaption></figure><div><p>Closed-loop experiments use the upstream 29-actuator G1 model with its source joint bounds and effort limits. The source-policy model is evaluated separately before transferring root and leg references by joint name.</p><dl className="setup-specs"><div><dt>Articulated model</dt><dd>29 actuators · 35 velocity coordinates</dd></div><div><dt>Robot mass</dt><dd>35.112 kg</dd></div><div><dt>Contact geometry</dt><dd>8 native foot contact points · μ = 0.7</dd></div><div><dt>Simulation step</dt><dd>2 ms · torque-controlled MuJoCo</dd></div><div><dt>Centroidal preview</dt><dd>20 intervals × 50 ms · 1 s horizon</dd></div><div><dt>Task-tracking gates</dt><dd>Position RMS &lt; 30 mm · CoM RMS &lt; 25 mm</dd></div></dl><p className="setup-note">Joint bounds, force feasibility and completion are checked alongside task-specific motion and landing objectives. Original modeling studies retain their own stated abstractions and settings.</p><a className="text-link" href="https://github.com/isri-aist/g1_description" target="_blank" rel="noreferrer">Robot model source <ArrowUpRight size={15}/></a></div></div></section>

 <Suspense fallback={<div className="replay-loading-shell">Loading interactive G1 replay…</div>}><G1Replay/></Suspense>

 <section id="experiments" className="experiment-intro" data-reveal><div className="section-heading"><span className="section-kicker">EXPERIMENTS</span><h2>Experiments</h2><p>The native G1 experiments test torque execution, walking transfer, contact feedback and timing-cost selection. The mathematical modeling experiments then develop the task geometry, gait constraints, balance prediction and actuator energy calculations.</p></div><nav className="experiment-jumps" aria-label="Experiment categories"><a href="#validation-outer">Squat timing & energy <ArrowDown size={14}/></a><a href="#validation-walking">Walking execution <ArrowDown size={14}/></a><a href="#validation-flight">Jump & landing <ArrowDown size={14}/></a><a href="#modeling-studies">Mathematical modeling <ArrowDown size={14}/></a></nav></section>
 <ContinuationEvidence/>
 <section id="execution-study" className="results-section" data-reveal>
  <div className="section-heading">
   <h2>From planned motion to executed cost</h2>
   <p>On the 29-actuator G1 model, thirteen CPU-planned squat and torso-turn candidates preserve the task path. Within each task, the same electrical score ranks planned and executed motions in the same order, even when the mean squared torque gives a different preference.</p>
  </div>
  <div className="evidence-table">
   <table>
    <caption>Fixed-duration phase update. Both runs preserve the task path and total time. Cost is scored during motion.</caption>
    <thead><tr><th scope="col">Task</th><th scope="col">Nominal</th><th scope="col">Selected</th><th scope="col">Change</th></tr></thead>
    <tbody>
     <tr><th scope="row">100 mm squat</th><td>31.707 kJ</td><td>31.220 kJ</td><td>−1.54%</td></tr>
     <tr><th scope="row">45° torso turn</th><td>7.312 kJ</td><td>7.236 kJ</td><td>−1.05%</td></tr>
    </tbody>
   </table>
  </div>
  <details className="original-results">
   <summary>Controls and transfer <ChevronDown size={18}/></summary>
   <p>The update slows the half with greater task error in the preceding rollout and solves a new motion at the same total duration. Offline energy selects the same candidate in both supported tasks. On turning and lateral walking, the proposed changes raise cost and error, so the selector retains the nominal timing.</p>
   <p>At the fast squat timing, optimizing force targets while holding the kinematics and nominal support mask fixed scores 27.032 kJ against 27.064 kJ for direct tracking. Joint motion and force refinement at the same timing scores 28.507 kJ.</p>
   <p>A separate 25-rollout warning study uses the first 0.75 s of each walk. On held-out commands, early force mismatch identifies one of two adverse outcomes and gives five false alarms.</p>
   <a className="text-link" href="docs/dynamo-research-paper.pdf">Read the CPU experiment protocol and full comparisons <ArrowUpRight size={15}/></a>
  </details>
 </section>
 <ModelingStudies/>
 <section className="supplementary-section" id="additional-experiments" data-reveal><details><summary><div><span className="section-kicker">ADDITIONAL EXPERIMENTS</span><h3>Supported tasks and initial reference-transfer trials</h3><p>Full recorded controls for reach, torso yaw, squat and choreography, plus the initial locomotion and acrobatic diagnostics.</p></div><ChevronDown size={24}/></summary><AdditionalEvidence/></details></section>

 <section id="results" className="results-section" data-reveal><div className="section-heading"><span className="section-kicker">QUANTITATIVE RESULTS</span><h2>Results</h2><p>Select a measured timing candidate. Each point represents its own contact plan and completed torque-controlled execution of the same 100 mm task.</p></div><TimingExplorer/></section>

 
 <section id="paper" className="paper-section" data-reveal><div><span className="section-kicker">PAPER & PROJECT MATERIALS</span><h2>Paper & Materials</h2><p>The research paper develops the task models, control interface, and matched G1 experiments. The technical report gives a focused account of the method and main results.</p><div className="paper-meta">Zhenghe Guo<br/>Zhejiang University</div></div><div className="paper-resources"><a href="docs/dynamo-research-paper.pdf"><FileText size={23}/><span><b>Research Paper</b><small>Full manuscript, derivations and experimental protocol</small></span><ArrowUpRight size={19}/></a><a href={reportDoi} target="_blank" rel="noreferrer"><FileText size={23}/><span><b>Technical Report</b><small>Zenodo · DOI 10.5281/zenodo.24669406</small></span><ArrowUpRight size={19}/></a><a href="docs/problem-A.pdf"><FileText size={23}/><span><b>Problem statement</b><small>Original APMCM 2025 task specification</small></span><ArrowUpRight size={19}/></a><a href="https://github.com/StyoKuok/dynamo-papers" target="_blank" rel="noreferrer"><span><b>PDF repository</b><small>Paper and task statement</small></span><ArrowUpRight size={19}/></a></div></section>
 <footer className="site-footer"><a href="#top" className="footer-brand">Dyna<strong>Mo</strong></a><span>Zhenghe Guo · Zhejiang University</span><a href="mailto:zhenghe.guo@outlook.com">Contact <ArrowUpRight size={14}/></a><a href="#top">Back to top ↑</a></footer>
 </main><button className="ambient-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'Enable background motion':'Pause background motion'} title={paused?'Enable background motion':'Pause background motion'}>{paused?<Play size={14}/>:<Pause size={14}/>}<span>Background</span></button></>
}
