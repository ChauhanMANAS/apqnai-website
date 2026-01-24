import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { TubeGeometry } from "three";
import { PhotonicEdgeMaterial } from "./PhotonicEdgeMaterial";

/* =========================
   Types
========================= */

type Node = {
  id: number;
  layer: number;
  base: THREE.Vector3;
  position: THREE.Vector3;
};

type Edge = {
  from: THREE.Vector3;
  to: THREE.Vector3;
  layer: number;
};

/* =========================
   Helpers
========================= */

function smoothNoise(t: number, seed: number) {
  return (
    Math.sin(t * 0.9 + seed) * 0.5 +
    Math.sin(t * 0.37 + seed * 2) * 0.5
  );
}

/* =========================
   Neural Network
========================= */

export function NeuralNetwork({
  speed = 1,
  morph = 0,
}: {
  speed?: number;
  morph?: number;
}) {
  /* ---------- Nodes ---------- */
  const nodes = useMemo<Node[]>(() => {
    const layers = [6, 10, 6];
    const spacingX = 3.2;
    const spacingY = 0.7;
    let id = 0;

    return layers.flatMap((count, layer) =>
      Array.from({ length: count }, (_, i) => {
        const pos = new THREE.Vector3(
          (layer - 1) * spacingX,
          (i - (count - 1) / 2) * spacingY,
          THREE.MathUtils.randFloatSpread(0.3)
        );

        return {
          id: id++,
          layer,
          base: pos.clone(),
          position: pos.clone(),
        };
      })
    );
  }, []);

  /* ---------- Edges ---------- */
  const edges = useMemo<Edge[]>(() => {
    const byLayer = new Map<number, Node[]>();
    nodes.forEach((n) => {
      byLayer.set(n.layer, [...(byLayer.get(n.layer) || []), n]);
    });

    const result: Edge[] = [];
    for (let l = 0; l < 2; l++) {
      const a = byLayer.get(l)!;
      const b = byLayer.get(l + 1)!;

      a.forEach((na) =>
        b.forEach((nb) => {
          if (Math.random() > 0.6) {
            result.push({
              from: na.position,
              to: nb.position,
              layer: l,
            });
          }
        })
      );
    }

    return result;
  }, [nodes]);

  /* ---------- Topology Morph ---------- */
  useFrame(() => {
    nodes.forEach((n) => {
      const expandX =
        n.layer === 0 ? -0.5 :
        n.layer === 1 ? 0 :
        0.5;

      const expandY =
        n.layer === 1 ? n.base.y * 0.8 : n.base.y * 0.25;

      const expandZ =
        n.layer === 1 ? 0.6 : 0.2;

      const target = new THREE.Vector3(
        n.base.x + expandX,
        expandY,
        n.base.z + expandZ
      );

      n.position.lerpVectors(n.base, target, morph);
    });
  });

  return (
    <>
      {/* Nodes */}
      {nodes.map((n) => (
        <PulsingNode
          key={n.id}
          position={n.position}
          layer={n.layer}
        />
      ))}

      {/* Photonic edges */}
      {edges.map((e, i) => (
        <PhotonicEdge
          key={i}
          from={e.from}
          to={e.to}
          layer={e.layer}
          speed={speed}
        />
      ))}
    </>
  );
}

/* =========================
   Pulsing Node
========================= */

function PulsingNode({
  position,
  layer,
}: {
  position: THREE.Vector3;
  layer: number;
}) {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  const base =
    layer === 0 ? 0.8 :
    layer === 1 ? 1.3 :
    1.6;

  const amp =
    layer === 0 ? 0.15 :
    layer === 1 ? 0.4 :
    0.25;

  useFrame(({ clock }) => {
    if (!matRef.current) return;

    const drift =
      layer === 1
        ? smoothNoise(clock.elapsedTime, layer) * 0.6
        : 0;

    matRef.current.emissiveIntensity =
      base + Math.sin(clock.elapsedTime * 2.2 + drift) * amp;
  });

  return (
    <mesh position={position}>
      <sphereGeometry args={[0.06, 24, 24]} />
      <meshStandardMaterial
        ref={matRef}
        color="#0b0b0b"
        emissive="#9aa4ff"
        roughness={0.35}
        metalness={0.6}
      />
    </mesh>
  );
}

/* =========================
   Photonic Edge (GLSL)
========================= */

function PhotonicEdge({
  from,
  to,
  speed,
  layer,
}: {
  from: THREE.Vector3;
  to: THREE.Vector3;
  speed: number;
  layer: number;
}) {
  const material = useRef(PhotonicEdgeMaterial.clone()).current;
  const curve = useMemo(() => new THREE.LineCurve3(from, to), [from, to]);

  useFrame(({ clock }) => {
    material.uniforms.u_time.value = clock.elapsedTime;

    const chaos =
      layer === 1
        ? 1 + smoothNoise(clock.elapsedTime, layer) * 0.15
        : 1;

    material.uniforms.u_speed.value =
      speed * chaos * (layer === 1 ? 1.4 : 1.0);

    material.uniforms.u_intensity.value =
      layer === 2 ? 1.3 : 1.0;
  });

  return (
    <mesh
      geometry={new TubeGeometry(curve, 20, 0.015, 6, false)}
      material={material}
    />
  );
}
