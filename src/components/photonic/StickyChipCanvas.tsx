import { Canvas } from "@react-three/fiber"
import { ScrollControls } from "@react-three/drei"
import PhotonicChipScene from "./PhotonicChipScene"

export default function StickyChipCanvas() {
  return (
    <div className="sticky top-0 h-screen w-full">
      <Canvas
        camera={{ position: [0, 2.5, 6], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#000"]} />

        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 6, 4]} intensity={1.2} />

        <ScrollControls pages={3} damping={0.25}>
          <PhotonicChipScene />
        </ScrollControls>
      </Canvas>
    </div>
  )
}
