'use client'

import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { RotateCcw, RotateCw } from 'lucide-react'
import * as THREE from 'three'
import type { Avatar } from '@/lib/simulator'

function Character({ avatar, rotation }: { avatar: Avatar; rotation: number }) {
  const hair = avatar.hair === 'Blonde' ? '#d7b073' : avatar.hair === 'Black' ? '#242326' : '#674332'
  const smile = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.19, 2.43, 0.505),
    new THREE.Vector3(-0.12, 2.35, 0.53),
    new THREE.Vector3(0, 2.32, 0.54),
    new THREE.Vector3(0.12, 2.35, 0.53),
    new THREE.Vector3(0.19, 2.43, 0.505),
  ])
  return <group rotation={[0, rotation, 0]}>
    <mesh position={[0, 1.35, 0]}><boxGeometry args={[1.12, 1.18, 0.6]} /><meshStandardMaterial color={avatar.shirt} roughness={0.72} /></mesh>
    {[-1, 1].map(side => <group key={side} position={[side * 0.79, 1.34, 0]} rotation={[0, 0, side * 0.025]}>
      <mesh><boxGeometry args={[0.46, 1.18, 0.6]} /><meshStandardMaterial color={avatar.shirt} roughness={0.72} /></mesh>
      <mesh position={[0, -0.53, 0]}><boxGeometry args={[0.465, 0.17, 0.605]} /><meshStandardMaterial color={avatar.skin} /></mesh>
    </group>)}
    {[-1, 1].map(side => <mesh key={side} position={[side * 0.285, 0.26, 0]}><boxGeometry args={[0.55, 1.02, 0.6]} /><meshStandardMaterial color={avatar.pants} roughness={0.8} /></mesh>)}
    <mesh position={[0, 2.24, 0]}><cylinderGeometry args={[0.43, 0.43, 0.76, 48]} /><meshStandardMaterial color={avatar.skin} roughness={0.58} /></mesh>
    <mesh position={[0, 2.62, 0]}><sphereGeometry args={[0.43, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={avatar.skin} /></mesh>
    {[-1, 1].map(side => <mesh key={side} position={[side * 0.16, 2.3, 0.402]} scale={[0.055, avatar.face === 'Happy' ? 0.035 : 0.085, 0.025]}><sphereGeometry args={[1, 16, 16]} /><meshStandardMaterial color="#222222" /></mesh>)}
    {avatar.face === 'Cool' ? <mesh position={[0, 2.12, 0.43]}><boxGeometry args={[0.25, 0.025, 0.025]} /><meshStandardMaterial color="#222222" /></mesh> : <mesh position={[0, -0.26, -0.09]}><tubeGeometry args={[smile, 24, 0.018, 8, false]} /><meshStandardMaterial color="#222222" /></mesh>}
    <group>
      <mesh position={[0, 2.71, -0.03]} scale={[1, 0.42, 1]}><sphereGeometry args={[0.47, 32, 24]} /><meshStandardMaterial color={hair} roughness={0.85} /></mesh>
      <mesh position={[0, 2.56, -0.31]} scale={[1, 0.8, 0.48]}><sphereGeometry args={[0.46, 32, 24]} /><meshStandardMaterial color={hair} roughness={0.85} /></mesh>
      {[-0.25, -0.08, 0.1, 0.27].map((x, i) => <mesh key={x} position={[x, 2.65 - Math.abs(x) * 0.14, 0.34]} rotation={[0, 0, i % 2 ? -0.23 : 0.23]} scale={[0.14, 0.19, 0.11]}><sphereGeometry args={[1, 16, 16]} /><meshStandardMaterial color={hair} roughness={0.85} /></mesh>)}
    </group>
    {avatar.accessory === 'Cap' && <group><mesh position={[0, 2.79, 0]}><cylinderGeometry args={[0.46, 0.49, 0.16, 32]} /><meshStandardMaterial color="#375a9d" /></mesh><mesh position={[0, 2.73, 0.36]}><boxGeometry args={[0.58, 0.06, 0.48]} /><meshStandardMaterial color="#375a9d" /></mesh></group>}
    {avatar.accessory === 'Glasses' && <group position={[0, 2.3, 0.445]}>{[-1, 1].map(side => <mesh key={side} position={[side * 0.17, 0, 0]}><torusGeometry args={[0.12, 0.025, 8, 24]} /><meshStandardMaterial color="#232323" /></mesh>)}<mesh><boxGeometry args={[0.12, 0.025, 0.02]} /><meshStandardMaterial color="#232323" /></mesh></group>}
    {avatar.accessory === 'Backpack' && <mesh position={[0, 1.36, -0.43]}><boxGeometry args={[0.75, 0.9, 0.34]} /><meshStandardMaterial color="#596b82" /></mesh>}
  </group>
}

export function AvatarPreview({ avatar, label }: { avatar: Avatar; label: string }) {
  const [rotation, setRotation] = useState(-0.25)
  const [supportsWebGL, setSupportsWebGL] = useState<boolean | null>(null)
  useEffect(() => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2')
    setSupportsWebGL(!!context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  }, [])
  return <div className="avatar-3d" role="group" aria-label={label}>
    {supportsWebGL === true ? <Canvas camera={{ position: [3.1, 2.5, 6.4], fov: 32 }} onCreated={({ camera }) => camera.lookAt(0, 1.45, 0)} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.5} /><directionalLight position={[4, 6, 5]} intensity={2.2} /><directionalLight position={[-4, 2, -3]} intensity={0.7} />
      <Character avatar={avatar} rotation={rotation} />
    </Canvas> : supportsWebGL === false ? <div className="avatar-fallback"><div className="avatar-full"><span className="full-hair" style={{background: avatar.hair === 'Blonde' ? '#d6aa63' : avatar.hair === 'Black' ? '#292b31' : '#744f38'}}/><span className={`full-head face-${avatar.face.toLowerCase()}`} style={{background:avatar.skin}}><span className="full-eyes"/><span className="full-mouth"/></span>{avatar.accessory === 'Cap' && <span className="full-cap"/>}{avatar.accessory === 'Glasses' && <span className="full-glasses">▭ ▭</span>}<span className="full-body" style={{background:avatar.shirt}}/><span className="full-arm left" style={{background:avatar.shirt}}/><span className="full-arm right" style={{background:avatar.shirt}}/><span className="full-leg left" style={{background:avatar.pants}}/><span className="full-leg right" style={{background:avatar.pants}}/>{avatar.accessory === 'Backpack' && <span className="full-backpack"/>}</div><span>3D preview unavailable on this device</span></div> : null}
    {supportsWebGL && <div className="avatar-rotation"><button type="button" aria-label="Rotate avatar left" onClick={() => setRotation(value => value - Math.PI / 4)}><RotateCcw size={16}/></button><button type="button" aria-label="Rotate avatar right" onClick={() => setRotation(value => value + Math.PI / 4)}><RotateCw size={16}/></button></div>}
  </div>
}
