import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

interface NeuronTransferProps {
  nodeCount?: number;
}

export function NeuronTransfer({ nodeCount = 30 }: NeuronTransferProps) {
  const groupRef = useRef<THREE.Group>(null);
  const signalRefs = useRef<THREE.Mesh[]>([]);
  
  const { nodes, connections } = useMemo(() => {
    const nodePositions: THREE.Vector3[] = [];
    const connectionPairs: { from: number; to: number; progress: number }[] = [];
    
    // Create nodes in layers
    const layers = [5, 8, 8, 6, 3];
    let nodeIndex = 0;
    
    layers.forEach((count, layerIndex) => {
      const x = (layerIndex - 2) * 3;
      for (let i = 0; i < count; i++) {
        const y = (i - count / 2) * 1.5;
        const z = (Math.random() - 0.5) * 2;
        nodePositions.push(new THREE.Vector3(x, y, z));
        nodeIndex++;
      }
    });
    
    // Create connections between adjacent layers
    let prevLayerStart = 0;
    let currentLayerStart = 0;
    
    layers.forEach((count, layerIndex) => {
      if (layerIndex > 0) {
        const prevCount = layers[layerIndex - 1];
        for (let i = 0; i < Math.min(count * 2, 15); i++) {
          const from = prevLayerStart + Math.floor(Math.random() * prevCount);
          const to = currentLayerStart + Math.floor(Math.random() * count);
          connectionPairs.push({ from, to, progress: Math.random() });
        }
      }
      prevLayerStart = currentLayerStart;
      currentLayerStart += count;
    });
    
    return { nodes: nodePositions, connections: connectionPairs };
  }, [nodeCount]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Animate signal progress
    signalRefs.current.forEach((signal, i) => {
      if (signal) {
        const conn = connections[i];
        const progress = (time * 0.3 + conn.progress) % 1;
        
        const from = nodes[conn.from];
        const to = nodes[conn.to];
        
        signal.position.lerpVectors(from, to, progress);
        signal.scale.setScalar(0.1 + Math.sin(progress * Math.PI) * 0.1);
      }
    });
    
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((pos, i) => (
        <Sphere key={`node-${i}`} args={[0.15, 16, 16]} position={pos}>
          <meshBasicMaterial color="#555555" transparent opacity={0.8} />
        </Sphere>
      ))}
      
      {/* Connections */}
      {connections.map((conn, i) => (
        <line key={`conn-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                nodes[conn.from].x, nodes[conn.from].y, nodes[conn.from].z,
                nodes[conn.to].x, nodes[conn.to].y, nodes[conn.to].z
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#444444" transparent opacity={0.3} />
        </line>
      ))}
      
      {/* Traveling signals */}
      {connections.map((_, i) => (
        <Sphere
          key={`signal-${i}`}
          ref={(el) => { if (el) signalRefs.current[i] = el; }}
          args={[0.08, 8, 8]}
        >
          <meshBasicMaterial color="#888888" transparent opacity={0.9} />
        </Sphere>
      ))}
    </group>
  );
}
