import { useEffect, useRef } from "react";

export function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Node configuration
    const layers = [4, 6, 6, 4];
    const nodes: { x: number; y: number; layer: number }[] = [];
    const connections: { from: number; to: number; strength: number }[] = [];

    // Create nodes
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    const layerSpacing = width / (layers.length + 1);

    layers.forEach((nodeCount, layerIndex) => {
      const x = layerSpacing * (layerIndex + 1);
      const nodeSpacing = height / (nodeCount + 1);
      
      for (let i = 0; i < nodeCount; i++) {
        const y = nodeSpacing * (i + 1);
        nodes.push({ x, y, layer: layerIndex });
      }
    });

    // Create connections
    let nodeIndex = 0;
    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayerStart = nodeIndex;
      const nextLayerStart = nodeIndex + layers[l];
      
      for (let i = 0; i < layers[l]; i++) {
        for (let j = 0; j < layers[l + 1]; j++) {
          connections.push({
            from: currentLayerStart + i,
            to: nextLayerStart + j,
            strength: Math.random(),
          });
        }
      }
      nodeIndex += layers[l];
    }

    let animationFrame: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      // Draw connections
      connections.forEach((conn) => {
        const from = nodes[conn.from];
        const to = nodes[conn.to];
        
        const pulse = (Math.sin(time * 2 + conn.strength * 10) + 1) / 2;
        const opacity = 0.1 + pulse * 0.15 * conn.strength;
        
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = `hsla(0, 0%, 70%, ${opacity})`;
        ctx.lineWidth = 0.5 + conn.strength * 0.5;
        ctx.stroke();
      });

      // Draw nodes
      nodes.forEach((node, index) => {
        const pulse = (Math.sin(time * 3 + index * 0.5) + 1) / 2;
        const radius = 4 + pulse * 2;
        const glowRadius = 8 + pulse * 6;

        // Glow effect
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, glowRadius
        );
        gradient.addColorStop(0, "hsla(0, 0%, 85%, 0.4)");
        gradient.addColorStop(1, "hsla(0, 0%, 85%, 0)");
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Node
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "hsl(0, 0%, 85%)";
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}
