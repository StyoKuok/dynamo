import {useState,useEffect,lazy,Suspense} from 'react';
import {ArrowDown,ArrowUpRight,FileText,Menu,X,ChevronDown} from 'lucide-react';
import UnifiedMethod from './UnifiedMethod';
import ContinuationEvidence from './ContinuationEvidence';
import AdditionalEvidence from './AdditionalEvidence';
import ModelingStudies from './ModelingStudies';
import MotionStage from './MotionStage';
import {usePageMotion,PipelineExplorer,TimingExplorer} from './PageExperience';
const G1Replay=lazy(()=>import('./G1Replay'));
import './redesign.css';
import './design-refinements.css';
import './robot-experience.css';
import './experiment-hierarchy.css';
import './final-reading.css';
import './story-order.css';
import './motion-stage.css';

const reportDoi = "https://doi.org/10.5281/zenodo.24669406";
const links=[['abstract','Abstract'],['highlights','Highlights'],['method','Method'],['setup','Setup'],['experiments','Experiments'],['results','Results'],['video','Video'],['paper','Paper']];

export default function App(){
 const {section,progress}=usePageMotion();const [menu,setMenu]=useState(false);
 useEffect(()=>{const open=()=>{if(location.hash==='#additional-experiments'){const d=document.querySelector<HTMLDetailsElement>('.supplementary-section>details');if(d)d.open=true;}};open();addEventListener('hashchange',open);return()=>removeEventListener('hashchange',open)},[]);
 return <><a className="skip-link" href="#abstract">Skip to content</a>
 <header className="site-nav"><a className="wordmark" href="#top"><b>Dyna<span>Mo</span></b><span>HUMANOID MOTION</span></a><nav aria-label="Project sections" className={menu?'is-open':''}>{links.map(([id,label])=><a key={id} href={'#'+id} aria-current={section===id?'location':undefined} onClick={()=>setMenu(false)}>{label}</a>)}</nav><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'}>{menu?<X size={21}/>:<Menu size={21}/>}</button><div className="reading-progress" style={{transform:`scaleX(${progress})`}}/></header>
 <main className="research-page">
 <MotionStage reportDoi={reportDoi}/>

 <section id="abstract" className="abstract-section reading-section" data-reveal><div className="section-heading"><span className="section-kicker">DYNAMO</span><h2>Abstract</h2></div><div className="abstract-text"><p>A humanoid motion can pass dynamics checks at the planning knots and still be difficult to execute. DynaMo checks what happens between those knots, whether feedback can realize the requested forces and torques, and how a completed motion scores under a common electrical model.</p><p>On the Unitree G1 model, matched walking and jump trials isolate the effect of support availability and touchdown feedback. A side-flip audit exposes force and foot-gap defects between knots. For supported motions, fixed-duration timing updates lower modeled cost while preserving the task path. These choices agree with the planning score in the two supported tasks, and the execution check rejects costlier changes on turning and lateral walking.</p></div></section>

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
   <p>Eight squat and five torso-turn candidates meet their task gates. Within each family, the matched electrical model gives the same planned and executed rankings. A mean squared torque objective can favor a different timing.</p>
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
   <p>A separate 25-rollout warning study uses the first 0.75 s of each walk. On fifteen held-out runs, early force mismatch identifies one of two adverse outcomes and gives five false alarms. The jump event-clock trials remain outside the offline and execution gates.</p>
   <a className="text-link" href="docs/dynamo-research-paper.pdf">Read the CPU experiment protocol and full comparisons <ArrowUpRight size={15}/></a>
  </details>
 </section>
 <ModelingStudies/>
 <section className="supplementary-section" id="additional-experiments" data-reveal><details><summary><div><span className="section-kicker">ADDITIONAL EXPERIMENTS</span><h3>Supported tasks and initial reference-transfer trials</h3><p>Full recorded controls for reach, torso yaw, squat and choreography, plus the initial locomotion and acrobatic diagnostics.</p></div><ChevronDown size={24}/></summary><AdditionalEvidence/></details></section>

 <section id="results" className="results-section" data-reveal><div className="section-heading"><span className="section-kicker">QUANTITATIVE RESULTS</span><h2>Results</h2><p>Select a measured timing candidate. Each point represents its own contact plan and completed torque-controlled execution of the same 100 mm task.</p></div><TimingExplorer/></section>

 
 <section id="paper" className="paper-section" data-reveal><div><span className="section-kicker">PAPER & PROJECT MATERIALS</span><h2>Paper & Materials</h2><p>The research paper covers plan-to-execution discrepancies, the full experimental protocol, and the task-model derivations. The technical report provides a focused account of the core matched experiments.</p><div className="paper-meta">Zhenghe Guo<br/>Zhejiang University</div></div><div className="paper-resources"><a href="docs/dynamo-research-paper.pdf"><FileText size={23}/><span><b>Research Paper</b><small>Full manuscript, derivations and experimental protocol</small></span><ArrowUpRight size={19}/></a><a href={reportDoi} target="_blank" rel="noreferrer"><FileText size={23}/><span><b>Technical Report</b><small>Zenodo · DOI 10.5281/zenodo.24669406</small></span><ArrowUpRight size={19}/></a><a href="docs/problem-A.pdf"><FileText size={23}/><span><b>Problem statement</b><small>Original APMCM 2025 task specification</small></span><ArrowUpRight size={19}/></a><a href="https://github.com/StyoKuok/dynamo-papers" target="_blank" rel="noreferrer"><span><b>PDF repository</b><small>Paper and task statement</small></span><ArrowUpRight size={19}/></a></div></section>
 <footer className="site-footer"><a href="#top" className="footer-brand">Dyna<strong>Mo</strong></a><span>Zhenghe Guo · Zhejiang University</span><a href="mailto:zhenghe.guo@outlook.com">Contact <ArrowUpRight size={14}/></a><a href="#top">Back to top ↑</a></footer>
 </main></>
}
