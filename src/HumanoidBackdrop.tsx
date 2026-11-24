import {useEffect,useRef} from 'react';

export default function HumanoidBackdrop({paused}:{paused:boolean}){
 const video=useRef<HTMLVideoElement>(null);
 useEffect(()=>{const v=video.current;if(!v)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(paused||reduced)v.pause();else v.play().catch(()=>{});},[paused]);
 return <div className={`ambient-field humanoid-backdrop ${paused?'is-paused':''}`} aria-hidden="true"><video ref={video} muted loop playsInline preload="auto" poster="figures/humanoid-walking-background.jpg" src="figures/humanoid-walking-background.mp4"/><div className="motion-field-wash"/></div>
}
