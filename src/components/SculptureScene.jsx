import React, {useRef} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Float,Environment,ContactShadows,Lightformer} from '@react-three/drei';
function Form(){
 const group=useRef();
 useFrame((state,delta)=>{if(group.current){group.current.rotation.y+=Math.min(delta,.05)*.095;group.current.rotation.z=Math.sin(state.clock.elapsedTime*.3)*.065;}});
 return <group ref={group} rotation={[.32,-.4,-.24]}>
  <mesh rotation={[.25,.3,.15]}><torusGeometry args={[1.23,.38,24,64]}/><meshPhysicalMaterial metalness={.86} roughness={.12} color="#c7d7df" envMapIntensity={1.8} clearcoat={1}/></mesh>
  <mesh rotation={[1.16,.12,.5]}><torusGeometry args={[1.03,.15,20,64]}/><meshPhysicalMaterial metalness={.75} roughness={.1} color="#8dc6cf" envMapIntensity={2}/></mesh>
  <mesh rotation={[.2,.23,-.45]}><icosahedronGeometry args={[.92,1]}/><meshPhysicalMaterial color="#d8fbff" transmission={.88} thickness={.85} roughness={.12} ior={1.3} metalness={.05} clearcoat={1}/></mesh>
  <mesh position={[1.42,1.04,.35]}><sphereGeometry args={[.25,20,20]}/><meshPhysicalMaterial color="#cdeef1" metalness={.94} roughness={.1}/></mesh>
  <mesh position={[-1.45,-.7,.25]}><octahedronGeometry args={[.19,0]}/><meshPhysicalMaterial color="#22b8cf" metalness={.62} roughness={.13}/></mesh>
 </group>
}
export default function SculptureScene({active,onFailure}){return <Canvas dpr={1} frameloop={active?'always':'never'} camera={{position:[0,0,5.4],fov:42}} gl={{antialias:true,alpha:true,powerPreference:'low-power'}} onCreated={({gl})=>{gl.domElement.addEventListener('webglcontextlost',onFailure,{once:true})}}><ambientLight intensity={2.2}/><directionalLight position={[3,6,5]} intensity={3.5} color="#fff"/><pointLight position={[-3,1,2]} intensity={30} color="#83e9f0"/><Float speed={1.5} floatIntensity={.32} rotationIntensity={.2}><Form/></Float><ContactShadows position={[0,-2.0,0]} scale={6} opacity={.17} blur={2.5} far={3} resolution={128} frames={1}/><Environment resolution={128}><Lightformer form="rect" intensity={3} color="white" position={[0,4,4]} scale={[7,4,1]}/><Lightformer form="rect" intensity={2} color="#c7f7ff" position={[-4,1,1]} rotation={[0,Math.PI/2,0]} scale={[5,3,1]}/><Lightformer form="rect" intensity={2} color="white" position={[4,0,-2]} rotation={[0,-Math.PI/2,0]} scale={[5,4,1]}/><Lightformer form="rect" intensity={.7} color="#aabdc6" position={[0,-3,0]} rotation={[Math.PI/2,0,0]} scale={6}/></Environment></Canvas>}
