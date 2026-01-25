import { useScroll } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"

export default function PhotonicChipScene() {
  const scroll = useScroll()

  const substrate = useRef<THREE.Mesh>(null!)
  const waveguides = useRef<THREE.Mesh>(null!)
  const modulators = useRef<THREE.Mesh>(null!)
  const detectors = useRef<THREE.Mesh>(null!)

  const layers = [substrate, waveguides, modulators, detectors]

  useFrame(() => {
    const t = scroll.offset // 0 → 1
    layers.forEach((layer, i) => {
      if (!layer.current) return
      layer.current.position.z = i * 0.5 * t * 4
    })
  })

  return (
    <group>
      {/* Substrate */}
      <mesh ref={substrate}>
        <boxGeometry args={[3.2, 0.25, 3.2]} />
        <meshStandardMaterial color="#0d0d0d" />
      </mesh>

      {/* Waveguides */}
      <mesh ref={waveguides}>
        <boxGeometry args={[3.0, 0.08, 3.0]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Modulators */}
      <mesh ref={modulators}>
        <boxGeometry args={[2.6, 0.08, 2.6]} />
        <meshStandardMaterial color="#222" />
      </mesh>

      {/* Detectors */}
      <mesh ref={detectors}>
        <boxGeometry args={[2.2, 0.08, 2.2]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Photonic signal */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[2.4, 0.02, 0.02]} />
        <meshStandardMaterial
          emissive="#00ffff"
          emissiveIntensity={2}
          color="#003333"
        />
      </mesh>
    </group>
  )
}
