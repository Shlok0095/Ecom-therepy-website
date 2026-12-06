import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerspectiveCamera, Stars } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import type { Group } from 'three'

function TechCluster() {
  const g = useRef<Group>(null)
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.12
  })
  return (
    <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.55}>
      <group ref={g}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#e5e5e5"
            wireframe
            metalness={0.85}
            roughness={0.12}
            emissive="#404040"
            emissiveIntensity={0.12}
          />
        </mesh>
        <mesh rotation={[Math.PI / 3.2, 0.4, 0]}>
          <torusKnotGeometry args={[0.52, 0.16, 120, 18]} />
          <meshStandardMaterial color="#a3a3a3" metalness={0.75} roughness={0.15} emissive="#262626" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[1.1, -0.35, -0.6]} rotation={[0.5, 0.8, 0]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#fafafa" metalness={0.8} roughness={0.18} />
        </mesh>
      </group>
    </Float>
  )
}

function Particles() {
  return <Stars radius={90} depth={55} count={2000} factor={2.2} saturation={0} fade speed={0.35} />
}

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 md:left-[38%]">
      <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
        <PerspectiveCamera makeDefault position={[0, 0.15, 5.8]} fov={42} />
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 4, 8]} intensity={0.85} color="#ffffff" />
        <pointLight position={[-6, -3, 5]} intensity={0.45} color="#d4d4d4" />
        <Particles />
        <Suspense fallback={null}>
          <TechCluster />
        </Suspense>
      </Canvas>
    </div>
  )
}
