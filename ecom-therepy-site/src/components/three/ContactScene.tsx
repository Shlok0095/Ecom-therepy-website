import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerspectiveCamera } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import type { Mesh } from 'three'

function Satellite() {
  const mesh = useRef<Mesh>(null)
  useFrame((_, dt) => {
    if (mesh.current) mesh.current.rotation.x += dt * 0.35
  })
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.4}>
      <mesh ref={mesh} rotation={[0.4, 0.7, 0]}>
        <boxGeometry args={[1.1, 0.35, 0.75]} />
        <meshStandardMaterial color="#fafafa" metalness={0.6} roughness={0.22} emissive="#171717" emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0.55, 0.25, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 12]} />
        <meshStandardMaterial color="#a3a3a3" metalness={0.5} roughness={0.28} />
      </mesh>
    </Float>
  )
}

export function ContactScene() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-90">
      <Canvas dpr={[1, 1.5]} gl={{ alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={42} />
        <ambientLight intensity={0.35} />
        <pointLight position={[4, 3, 6]} intensity={0.75} color="#ffffff" />
        <Suspense fallback={null}>
          <Satellite />
        </Suspense>
      </Canvas>
    </div>
  )
}
