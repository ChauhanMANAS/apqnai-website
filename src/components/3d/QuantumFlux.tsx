import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface QuantumFluxProps {
  count?: number;
}

export function QuantumFlux({ count = 100 }: QuantumFluxProps) {
  const linesRef = useRef<THREE.Group>(null);
  
  const lines = useMemo(() => {
    const lineData: { start: THREE.Vector3; end: THREE.Vector3; speed: number }[] = [];
    
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 15;
      const y = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 8;
      
      const length = Math.random() * 2 + 0.5;
      const angle = Math.random() * Math.PI * 2;
      
      lineData.push({
        start: new THREE.Vector3(x, y, z),
        end: new THREE.Vector3(
          x + Math.cos(angle) * length,
          y + Math.sin(angle) * length,
          z
        ),
        speed: Math.random() * 0.5 + 0.2
      });
    }
    
    return lineData;
  }, [count]);

  useFrame((state) => {
    if (!linesRef.current) return;
    
    const time = state.clock.elapsedTime;
    
    linesRef.current.children.forEach((child, i) => {
      const line = child as THREE.Line;
      const data = lines[i];
      
      // Pulse opacity
      const material = line.material as THREE.LineBasicMaterial;
      material.opacity = 0.2 + Math.sin(time * data.speed + i) * 0.3;
      
      // Slight position oscillation
      line.position.x = Math.sin(time * data.speed * 0.5 + i) * 0.1;
      line.position.y = Math.cos(time * data.speed * 0.3 + i) * 0.1;
    });
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                line.start.x, line.start.y, line.start.z,
                line.end.x, line.end.y, line.end.z
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#666666"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </line>
      ))}
    </group>
  );
}
