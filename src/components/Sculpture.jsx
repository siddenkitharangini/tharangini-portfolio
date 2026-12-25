import React, {Suspense,lazy,useEffect,useRef,useState} from 'react';
const Scene=lazy(()=>import('./SculptureScene.jsx'));
function CSSFallback(){return <div className="css-sculpture" aria-hidden="true"><div className="css-glass"/><div className="css-ring ring-a"/><div className="css-ring ring-b"/><div className="css-orb"/></div>}
class SceneBoundary extends React.Component{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<CSSFallback/>:this.props.children}
}
export default function Sculpture(){
 const stage=useRef(null);
 const [canRender,setCanRender]=useState(false);
 const [inView,setInView]=useState(false);
 const [hasEntered,setHasEntered]=useState(false);
 const [pageVisible,setPageVisible]=useState(!document.hidden);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
   const media=window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
   const check=()=>{
     if(!media.matches || navigator.connection?.saveData || (navigator.hardwareConcurrency && navigator.hardwareConcurrency<4)){setCanRender(false);return;}
     try{
       const probe=document.createElement('canvas');
       const gl=probe.getContext('webgl2');
       const available=!!gl;
       gl?.getExtension('WEBGL_lose_context')?.loseContext();
       setCanRender(available);
     }catch{setCanRender(false)}
   };
   check();media.addEventListener?.('change',check);return()=>media.removeEventListener?.('change',check);
 },[]);
 useEffect(()=>{
   const el=stage.current;
   if(!el)return;
   if(!('IntersectionObserver' in window)){setInView(true);setHasEntered(true);return;}
   const observer=new IntersectionObserver(([entry])=>{setInView(entry.isIntersecting);if(entry.isIntersecting)setHasEntered(true)},{threshold:0.05});
   observer.observe(el);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
   const change=()=>setPageVisible(!document.hidden);
   document.addEventListener('visibilitychange',change);
   return()=>document.removeEventListener('visibilitychange',change);
 },[]);
 const active=inView&&pageVisible;
 return <div ref={stage} className={`sculpture-stage ${active?'':'sculpture-paused'}`} role="img" aria-label="Floating abstract glass and chrome sculpture"><div className="sculpture-halo"/>{canRender&&!failed&&hasEntered?<SceneBoundary><Suspense fallback={<CSSFallback/>}><Scene active={active} onFailure={()=>setFailed(true)}/></Suspense></SceneBoundary>:<CSSFallback/>}<div className="orbit-label orbit-one">DESIGN + CODE <span>✳</span></div><div className="orbit-label orbit-two"><span className="live-dot"/> ALWAYS EXPLORING</div></div>;
}
