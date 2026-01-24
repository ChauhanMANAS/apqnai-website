import * as THREE from "three";

export const PhotonicEdgeMaterial = new THREE.ShaderMaterial({
  transparent: true,
  blending: THREE.AdditiveBlending,
  uniforms: {
    u_time: { value: 0 },
    u_speed: { value: 1 },
    u_intensity: { value: 1 },
  },
  vertexShader: `
    varying float vPos;
    void main() {
      vPos = position.x;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float u_time;
    uniform float u_speed;
    uniform float u_intensity;
    varying float vPos;

    void main() {
      float wave =
        sin(vPos * 6.0 - u_time * u_speed) *
        exp(-abs(vPos));

      float alpha = smoothstep(0.2, 1.0, wave) * 0.8;

      vec3 color = vec3(0.55, 0.65, 1.0) * u_intensity;

      gl_FragColor = vec4(color, alpha);
    }
  `,
});
