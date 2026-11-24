import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Play,Pause,ChevronRight,Maximize2,RotateCcw} from 'lucide-react';
import evidence from './continuation-evidence.json';

export function AmbientField({paused}:{paused:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const c=canvas.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame=0,raf=0,w=0,h=0;const resize=()=>{w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,1.5);c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0)};
  resize();window.addEventListener('resize',resize);
  const draw=()=>{ctx.clearRect(0,0,w,h);const t=frame*.002;
   for(let j=0;j<4;j++){ctx.beginPath();for(let x=0;x<=w;x+=12){const y=h*(.22+j*.23)+Math.sin(x/w*5+t+j)*48+Math.cos(x/w*9-t*.6)*20;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.strokeStyle=j%2?'rgba(181,112,73,.07)':'rgba(23,115,115,.08)';ctx.lineWidth=1;ctx.stroke();}
   for(let j=0;j<15;j++){const x=(j*137.5+Math.sin(t+j)*28)%w,y=(j*193+Math.cos(t*.7+j)*30)%h;ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fillStyle='rgba(32,118,121,.13)';ctx.fill();}
   if(!paused&&!reduced){frame++;raf=requestAnimationFrame(draw)}
  };draw();return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)};
 },[paused]);
 return <div className={`ambient-field ${paused?'is-paused':''}`} aria-hidden="true"><div className="ambient-orb orb-mint"/><div className="ambient-orb orb-peach"/><div className="ambient-orb orb-blue"/><canvas ref={canvas}/><div className="ambient-grid"/></div>
}

export function usePageMotion(){
 const [section,setSection]=useState('top');const [progress,setProgress]=useState(0);
 useEffect(()=>{
  const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');reveal.unobserve(e.target)}}),{threshold:.06});
  document.querySelectorAll('[data-reveal]').forEach(x=>reveal.observe(x));
 const ids=['top','abstract','highlights','method','setup','experiments','results','video','paper'];
  let raf=0;const onScroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{setProgress(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));let current='top',nearest=-Infinity;ids.forEach(id=>{const el=document.getElementById(id);if(el){const top=el.getBoundingClientRect().top;if(top<innerHeight*.35&&top>nearest){current=id;nearest=top}}});setSection(current)})};
  addEventListener('scroll',onScroll,{passive:true});onScroll();return()=>{reveal.disconnect();removeEventListener('scroll',onScroll);cancelAnimationFrame(raf)};
 },[]);return {section,progress};
}

const motions=[
 {id:'walk29_physical_support_24s_v1',label:'Walking',title:'Whole-body locomotion',setting:'Public Unitree policy reference → native 29-actuator G1',value:'10.99 m',metric:'distance in 23.98 s',detail:'11.50 mm position RMS · zero sampled joint-limit excursion',link:'#validation-walking'},
 {id:'g1_command_turn_mpc_v1',label:'Turning',title:'Turning with the same controller',setting:'0.40 m/s forward + 0.30 rad/s yaw reference',value:'14.7 mm',metric:'position RMS',detail:'6 s reference · fixed transfer and control settings',link:'#validation-walking'},
 {id:'g1_command_lateral_mpc_v1',label:'Lateral',title:'Lateral reference transfer',setting:'0.20 m/s lateral command · native collision geometry',value:'16.0 mm',metric:'position RMS',detail:'Shared MPC and whole-body QP · bounded joint torques',link:'#validation-walking'},
 {id:'g1_command_reverse_joint20_v2',label:'Backward',title:'Backward tracking after a matched weight change',setting:'Same reference and contact rule · joint objective weight 5 → 20',value:'20.0 mm',metric:'position RMS',detail:'Joint excursion 175.9 → 0 mrad · 5.98 s execution',link:'#validation-walking'},
 {id:'squat_execution_outer_v1_candidate2',label:'Energy tuning',title:'Execution-aware timing selection',setting:'100 mm squat · offline contact plan → MPC → torque QP',value:'13.0%',metric:'lower cost within refined family',detail:'Timing-only control is evaluated separately in the experiment',link:'#validation-outer'},
];

export function MotionShowcase(){
 const [active,setActive]=useState(0),[playing,setPlaying]=useState(true);const v=useRef<HTMLVideoElement>(null);const row=motions[active];
 useEffect(()=>{const video=v.current;if(!video)return;video.muted=true;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduced)video.play().catch(()=>setPlaying(false));else setPlaying(false)},[active]);
 const toggle=()=>{const video=v.current;if(video){if(video.paused)video.play().catch(()=>{});else video.pause()}};
 return <div className="motion-showcase" id="motion-showcase">
 <div className="motion-tabs" role="tablist" aria-label="Recorded humanoid motions">{motions.map((m,i)=><button role="tab" aria-selected={i===active} aria-controls="motion-panel" id={'motion-tab-'+i} key={m.id} onClick={()=>setActive(i)}>{m.label}</button>)}</div>
 <div className="showcase-stage" id="motion-panel" role="tabpanel" aria-labelledby={'motion-tab-'+active}>
 <div className="showcase-header"><span><i/>NATIVE G1 · RECORDED CLOSED-LOOP EXECUTION</span><button onClick={()=>v.current?.requestFullscreen()} aria-label="View motion full screen"><Maximize2 size={16}/></button></div>
 <video ref={v} key={row.id} muted loop playsInline preload="metadata" poster={`validation/${row.id}/paired-poster.jpg`} src={`validation/${row.id}/paired-rollout.mp4`} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} aria-label={`${row.label}: synchronized controller reference and recorded torque execution`}/>
 <div className="showcase-bottom"><div><h3>{row.title}</h3><p>{row.setting}</p></div><button className="play-toggle" onClick={toggle} aria-label={playing?'Pause motion':'Play motion'}>{playing?<Pause size={17}/>:<Play size={17}/>}<span>{playing?'Pause':'Play'}</span></button></div>
 </div>
 <div className="showcase-result" aria-live="polite"><div><strong>{row.value}</strong><span>{row.metric}</span></div><p>{row.detail}</p><a href={row.link}>Experiment details <ArrowUpRight size={15}/></a></div>
 </div>
}

const stages=[
 {id:'reference',title:'Task & reference',tag:'ACTION IDENTITY',symbol:'qʳᵉᶠ(t; θ)',body:'A task defines the target, event order and tolerances. Analytic curves, retargeted recordings and public-policy rollouts specify an action family.',input:'Goal, reference motion, environment',output:'Task-preserving timing and pose corridor',anchor:'#method-task',equation:'Preserve the task excursion and ordered contact events.'},
 {id:'contact',title:'Contact optimization',tag:'OFFLINE PLANNING',symbol:'q, v, a, τ, f',body:'Optimize motion, contact forces and bounded actuator effort together. Floating-base dynamics, friction, gaps, integration and motion corridors constrain the same decision.',input:'Reference family + native robot model',output:'Coupled motion, contact and force plan',anchor:'#method-contact',equation:'M(q)a + h(q, v) = Bτ + Σ Jᵢ(q)ᵀfᵢ'},
 {id:'mpc',title:'Centroidal MPC',tag:'MEASURED-STATE PREVIEW',symbol:'c, ċ, L → f',body:'A one-second momentum preview starts from the measured state. Receding-horizon force updates follow the plan while respecting available contacts and friction.',input:'Measured centroidal state + nominal plan',output:'Current contact-force targets',anchor:'#method-preview',equation:'m c̈ = Σfᵢ + mg;  L̇ = Σ(rᵢ − c) × fᵢ'},
 {id:'wbc',title:'Whole-body QP',tag:'TORQUE REALIZATION',symbol:'a, f → τ',body:'Full articulated inverse dynamics realizes task accelerations and preview forces under source joint and effort limits. Actual support geometry enters force availability.',input:'Motion targets, measured state, MPC forces',output:'29 bounded actuator torques',anchor:'#method-torque',equation:'Task tracking + force tracking, subject to full-body dynamics.'},
 {id:'feedback',title:'Execute & evaluate',tag:'OUTER PARAMETER UPDATE',symbol:'τₑₓₑc, ωₑₓₑc → E',body:'Torque execution supplies tracking, contact events and electrical-model cost. Only candidates that complete the preserved task can replace the incumbent timing.',input:'Completed execution + task/physical gates',output:'Selected timing within the tested family',anchor:'#method-cost',equation:'θ* = arg min Eexecuted(θ), over task-passing candidates.'},
];

export function PipelineExplorer(){
 const [selected,setSelected]=useState(1);const stage=stages[selected];
 return <div className="pipeline-explorer">
 <div className="pipeline-track" role="tablist" aria-label="DYNAMO method stages">{stages.map((x,i)=><button role="tab" aria-selected={i===selected} aria-controls="pipeline-detail" id={'pipeline-tab-'+i} key={x.id} onClick={()=>setSelected(i)}><span className="pipeline-mark">{x.symbol}</span><b>{x.title}</b>{i<4&&<ChevronRight className="pipeline-arrow" size={18}/>}</button>)}</div>
 <div className="pipeline-detail" role="tabpanel" id="pipeline-detail" aria-labelledby={'pipeline-tab-'+selected}>
 <div><span className="section-kicker">{stage.tag}</span><h3>{stage.title}</h3><p>{stage.body}</p><div className="pipeline-equation">{stage.equation}</div><a href={stage.anchor}>Read the mathematical formulation <ArrowUpRight size={15}/></a></div>
 <div className="pipeline-io"><div><span>INPUT</span><p>{stage.input}</p></div><div className="io-line"><span/></div><div><span>OUTPUT</span><p>{stage.output}</p></div></div>
 </div><div className="pipeline-loop"><RotateCcw size={15}/><span>Measured execution closes the control loop; task gates and cost close the outer timing loop.</span></div>
 </div>
}

export function TimingExplorer(){
 const [selected,setSelected]=useState(2);const r=evidence.outer[selected];const baseline=evidence.comparisons.find(x=>x.id==='squat_timing_only_08_matched_v1')!;
 const points=evidence.outer.map((x,i)=>({x:90+i*155,y:210-(x.energy_kj-25)*15}));
 return <div className="timing-explorer"><div className="timing-chart"><div className="chart-heading"><span>100 mm squat · executed electrical-model score</span><b>Lower is better</b></div>
 <svg viewBox="0 0 520 270" role="img" aria-label="Three measured timing candidates: 32.79, 29.82 and 28.53 kilojoules, with timing-only control at 27.06 kilojoules">
 {[26,28,30,32,34].map(v=><g key={v}><line x1="55" x2="480" y1={210-(v-25)*15} y2={210-(v-25)*15} stroke="#d8e1de" strokeDasharray="3 5"/><text x="18" y={215-(v-25)*15}>{v}</text></g>)}
 <text x="18" y="28">kJ</text><polyline points={points.map(p=>`${p.x},${p.y}`).join(' ')} fill="none" stroke="#16817c" strokeWidth="3"/>
 <line x1="55" x2="480" y1={210-(baseline.energy_kj-25)*15} y2={210-(baseline.energy_kj-25)*15} stroke="#be764c" strokeDasharray="6 5"/>
 {points.map((p,i)=><g key={i} role="button" tabIndex={0} aria-label={`Select ${evidence.outer[i].scale.toFixed(1)} times timing`} aria-pressed={selected===i} onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelected(i)}}}><circle cx={p.x} cy={p.y} r="22" fill="transparent"/><circle cx={p.x} cy={p.y} r={selected===i?10:6} fill={selected===i?'#116b69':'#fff'} stroke="#16817c" strokeWidth="3"/><text x={p.x} y="242" textAnchor="middle">{evidence.outer[i].scale.toFixed(1)}×</text></g>)}
 <text x="480" y={201-(baseline.energy_kj-25)*15} textAnchor="end" fill="#a05d36">Timing-only: {baseline.energy_kj.toFixed(2)} kJ</text>
 </svg><div className="candidate-buttons" role="group" aria-label="Select measured timing candidate">{evidence.outer.map((x,i)=><button key={x.id} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{x.scale.toFixed(1)}× timing</button>)}</div></div>
 <div className="timing-readout" aria-live="polite"><span className="section-kicker">SELECTED MEASURED CANDIDATE</span><strong>{r.energy_kj.toFixed(2)} <small>kJ</small></strong><dl><div><dt>Execution duration</dt><dd>{r.duration.toFixed(1)} s</dd></div><div><dt>Realized squat depth</dt><dd>{r.depth_mm.toFixed(2)} mm</dd></div><div><dt>Position RMS</dt><dd>{r.task_mm.toFixed(2)} mm</dd></div><div><dt>Peak actuator effort</dt><dd>{r.torque_pct.toFixed(1)}%</dd></div></dl><p>The refined family improves by 13.0%. The timing-only control has a lower cost, attributing the main benefit here to retiming.</p><a href="#validation-outer">Settings and matched controls <ArrowUpRight size={15}/></a></div></div>
}

export function ProjectFilm(){
 const video=useRef<HTMLVideoElement>(null);const [active,setActive]=useState(0);
 const chapters=[['Framework',0],['Task tracking',13],['Walking',24.5],['Timing & cost',66.5],['Flight & landing',79.9]] as const;
 return <section id="video" className="project-film" data-reveal><div className="section-heading"><span className="section-kicker">PROJECT VIDEO</span><h2>Project Video</h2><p>A complete visual walkthrough of the framework and its measured comparisons.</p></div><figure><video ref={video} controls playsInline preload="metadata" poster="figures/dynamo-dark-poster-f7bc7d1e436e.jpg" onTimeUpdate={()=>{const t=video.current?.currentTime||0;setActive(chapters.reduce((a,c,i)=>t>=c[1]?i:a,0))}} src="figures/dynamo-dark-video-94263f44ac97.mp4"/><figcaption>Recorded native G1 simulations · reference and executed motion · silent video</figcaption></figure><div className="film-chapters" aria-label="Project video chapters">{chapters.map(([label,t],i)=><button key={label} aria-pressed={active===i} onClick={()=>{if(video.current){video.current.currentTime=t;video.current.play().catch(()=>{});setActive(i)}}}><span>{Math.floor(t/60)}:{String(Math.floor(t%60)).padStart(2,'0')}</span>{label}</button>)}</div></section>
}
