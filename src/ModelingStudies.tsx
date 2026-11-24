import {useEffect,useState} from 'react';
import {ArrowUpRight,ChevronDown} from 'lucide-react';
import {experiments} from './modeling-studies';

export default function ModelingStudies(){
 const [active,setActive]=useState(0);
 useEffect(()=>{const update=()=>{const i=experiments.findIndex(e=>'#experiment-'+e.id===location.hash);if(i>=0){setActive(i);document.getElementById('modeling-studies')?.scrollIntoView({behavior:'smooth'})}};update();addEventListener('hashchange',update);return()=>removeEventListener('hashchange',update)},[]);
 const exp=experiments[active];
 const labels=['Hand-target calculation','Gait planning','Torso–hand coordination','Actuator energy'];
 const titles=['Arm reachability and joint loading','Contact-constrained planning for a 10 m gait','Torso and hand tracking with balance constraints','Motor losses and regenerative energy comparison'];
 return <section id="modeling-studies" className="modeling-studies" data-reveal>
 <div className="section-heading"><span className="section-kicker">MODELING STUDIES</span><h3 className="experiment-group-title">Mathematical Modeling Experiments</h3><p>Four task-derived studies calculate the requested hand target, formulate a non-uniform gait, coordinate torso and hand motion under balance constraints, and compare actuator energy. Select a study for its complete settings, equations and result figures.</p></div>
 <div className="study-tabs" role="tablist" aria-label="Mathematical modeling experiments">{experiments.map((e,i)=><button role="tab" aria-selected={i===active} aria-controls="study-panel" id={'study-tab-'+i} key={e.id} onClick={()=>setActive(i)}>{labels[i]}</button>)}</div>
 <article id="study-panel" role="tabpanel" aria-labelledby={'study-tab-'+active} className="study-panel">
 <div className="study-overview"><div><h4 className="study-title">{titles[active]}</h4><p>{exp.summary}</p><div className="study-setting"><span>SETTING</span><p>{exp.source}</p></div><h4>Model and solution</h4><p>{exp.route}</p></div><figure><a href={exp.model} target="_blank" rel="noreferrer"><img src={exp.model} alt={`${exp.title}: task configuration and source parameters`}/></a><figcaption>Task configuration. Open the figure for full resolution.</figcaption></figure></div>
 <figure className="study-result"><a href={exp.src} target="_blank" rel="noreferrer"><img loading="lazy" src={exp.src} alt={exp.alt}/></a><figcaption>{exp.srcnote}</figcaption></figure>
 <details className="study-protocol"><summary>Complete formulation, parameters and interpretation <ChevronDown size={17}/></summary><div className="study-protocol-grid"><div><h4>Scientific objective</h4><p>{exp.question}</p><p>{exp.claim}</p><h4>Robot abstraction</h4><p>{exp.robot}</p><h4>Decision variables</h4><p>{exp.variables}</p><h4>Task calculations</h4><pre>{exp.math}</pre><h4>Results and interpretation</h4><p>{exp.measure}</p></div><aside><h4>Experimental parameters</h4><dl>{exp.parameters.map(([key,val])=><div key={key}><dt>{key}</dt><dd>{val}</dd></div>)}</dl><a href="docs/problem-A.pdf">Task statement <ArrowUpRight size={14}/></a><a href="docs/dynamo-research-paper.pdf">Complete derivations <ArrowUpRight size={14}/></a></aside></div></details>
 </article></section>
}
