import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, FileText, Pause, Play} from 'lucide-react';

const cases = [
  {id:'walk', name:'Forward', note:'10.99 m in the full trial', evidence:'#validation-walking'},
  {id:'turn', name:'Turning', note:'0.30 rad/s yaw command', evidence:'#validation-walking'},
  {id:'lateral', name:'Lateral', note:'0.20 m/s sideways command', evidence:'#validation-walking'},
  {id:'backward', name:'Backward', note:'0.25 m/s backward command · revised tracking weight', evidence:'#validation-walking'},
  {id:'choreography', name:'Choreography', note:'120 mm palm circles with torso motion', evidence:'#additional-experiments'},
  {id:'jump', name:'Jump & landing', note:'90 ms clear flight · landing recovered · target height unmet', evidence:'#validation-flight'},
  {id:'retiming', name:'Squat retiming', note:'100 mm squat · 13.0% lower modeled cost within the refined family', evidence:'#validation-outer'},
];

const media = (id: string, ext: string) => `${import.meta.env.BASE_URL}figures/motion-stage/${id}.${ext}`;

export default function MotionStage({reportDoi}: {reportDoi: string}) {
  const [mode, setMode] = useState<'title'|'demo'>('title');
  const [index, setIndex] = useState(0);
  const [wantsMotion, setWantsMotion] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [failed, setFailed] = useState(false);
  const stage = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const demo = cases[index];
  const clip = mode === 'title' ? 'field' : demo.id;
  const retiming = demo.id === 'retiming';
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const followHash = () => {
      if (window.location.hash === '#video') setMode('demo');
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    const root = stage.current;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: .06});
    if (root) observer.observe(root);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changeMotion = (event: MediaQueryListEvent) => setWantsMotion(!event.matches);
    preference.addEventListener('change', changeMotion);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', followHash);
      preference.removeEventListener('change', changeMotion);
    };
  }, []);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    if (wantsMotion && visible) {
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    } else video.pause();
  }, [clip, wantsMotion, visible]);

  function switchMode(next: 'title'|'demo') {
    setFailed(false);
    setMode(next);
    if (next === 'title' && window.location.hash === '#video') {
      history.replaceState(history.state, '', '#top');
    }
  }

  function selectMotion(next: number) {
    setFailed(false);
    setIndex((next + cases.length) % cases.length);
  }

  function togglePlayback() {
    const video = player.current;
    if (!video) return;
    const paused = video.paused;
    setWantsMotion(paused);
    if (paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return <section id="top" ref={stage} className={`motion-stage motion-stage--${mode}`} aria-label="DynaMo project and motion demos">
    <span id="video" className="stage-anchor" aria-hidden="true"/>
    <div className="stage-media" key={clip}>
      <video
        ref={player}
        src={media(clip, 'mp4')}
        poster={media(clip, 'jpg')}
        muted playsInline loop autoPlay={wantsMotion && visible}
        preload={wantsMotion ? 'auto' : 'none'}
        aria-hidden={mode === 'title'}
        aria-label={mode === 'demo' ? `${demo.name} synchronized motion comparison` : undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {setPlaying(false); setFailed(true);}}
      />
    </div>
    {mode === 'title' ? <div className="stage-title">
      <h1><strong>DynaMo:</strong> Contact-Implicit Dynamic Motion Optimization and Energy-Aware Control for Humanoid Choreography</h1>
      <div className="stage-byline">
        <a href="https://styokuok.github.io/main" target="_blank" rel="noreferrer">Zhenghe Guo <ArrowUpRight size={13}/></a>
        <span>Zhejiang University</span>
        <a href="mailto:zhenghe.guo@outlook.com">zhenghe.guo@outlook.com</a>
      </div>
      <p className="stage-award"><strong>National First Prize</strong> (Top 2%) in the Asian and Pacific Mathematical Contest in Modeling 2025</p>
      <nav className="stage-publications" aria-label="Project documents">
        <a className="stage-paper" href={base + 'docs/dynamo-research-paper.pdf'}><FileText size={16}/>Paper<ArrowUpRight size={13}/></a>
        <a href={reportDoi} target="_blank" rel="noreferrer">Technical Report<ArrowUpRight size={13}/></a>
        <a href={base + 'docs/problem-A.pdf'}>Problem statement<ArrowUpRight size={13}/></a>
      </nav>
    </div> : <div className="stage-demo">
      <div className="stage-cases" aria-label="Choose a motion">
        <button type="button" className="stage-case-step" onClick={() => selectMotion(index - 1)} aria-label="Previous motion"><ChevronLeft size={19}/></button>
        <div className="stage-case-list">
          {cases.map((motion,i) => <button type="button" key={motion.id} aria-pressed={i===index} onClick={() => selectMotion(i)}>{motion.name}</button>)}
        </div>
        <button type="button" className="stage-case-step" onClick={() => selectMotion(index + 1)} aria-label="Next motion"><ChevronRight size={19}/></button>
      </div>
      <div className="stage-pair" aria-hidden="true">
        <span>{retiming ? <>Nominal timing <small>3.50 s · 32.79 kJ</small></> : 'Controller reference'}</span>
        <span>{retiming ? <>Selected timing <small>2.90 s · 28.53 kJ</small></> : 'Torque-controlled execution'}</span>
      </div>
      <div className="stage-demo-caption" aria-live="polite">
        <p>{demo.note}</p>
        <a href={demo.evidence}>Experiment <ArrowUpRight size={14}/></a>
      </div>
      {failed && <p className="stage-error"><a href={media(demo.id, 'mp4')}>Open this motion clip <ArrowUpRight size={14}/></a></p>}
    </div>}
    <div className="stage-controls">
      <a className="stage-read" href="#abstract">Read more <ArrowDown size={16}/></a>
      <div className="stage-mode" aria-label="Stage view">
        <button type="button" aria-label={playing ? 'Pause motion' : 'Play motion'} title={playing ? 'Pause motion' : 'Play motion'} className="stage-play" onClick={togglePlayback}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
        <button type="button" aria-pressed={mode === 'title'} onClick={() => switchMode('title')}>Title</button>
        <button type="button" aria-pressed={mode === 'demo'} onClick={() => switchMode('demo')}>Demo</button>
      </div>
    </div>
  </section>;
}
