import { useEffect, useRef } from "react";

export function PhotonicWaveguide() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll(".waveguide-path");
    paths.forEach((path, index) => {
      const element = path as SVGPathElement;
      const length = element.getTotalLength();
      element.style.strokeDasharray = `${length}`;
      element.style.strokeDashoffset = `${length}`;
      element.style.animation = `drawPath 3s ease-out ${index * 0.5}s forwards, pulsePath 4s ease-in-out ${index * 0.5 + 3}s infinite`;
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 400"
      className="w-full h-full opacity-30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>
        {`
          @keyframes drawPath {
            to {
              stroke-dashoffset: 0;
            }
          }
          @keyframes pulsePath {
            0%, 100% {
              opacity: 0.3;
              filter: drop-shadow(0 0 8px hsl(0, 0%, 85%));
            }
            50% {
              opacity: 0.6;
              filter: drop-shadow(0 0 20px hsl(0, 0%, 85%));
            }
          }
          @keyframes floatNode {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }
        `}
      </style>
      
      {/* Waveguide paths */}
      <path
        className="waveguide-path"
        d="M50 200 Q 150 100 250 200 T 450 200 T 650 200 T 750 200"
        stroke="url(#gradient1)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        className="waveguide-path"
        d="M50 250 Q 200 150 350 250 T 650 250"
        stroke="url(#gradient2)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="waveguide-path"
        d="M100 150 Q 250 250 400 150 T 700 150"
        stroke="url(#gradient1)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="waveguide-path"
        d="M150 300 Q 300 200 450 300 T 750 300"
        stroke="url(#gradient2)"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Quantum interference nodes */}
      <g className="nodes">
        <circle cx="250" cy="200" r="6" fill="url(#nodeGradient)" style={{ animation: "floatNode 3s ease-in-out infinite" }} />
        <circle cx="450" cy="200" r="5" fill="url(#nodeGradient)" style={{ animation: "floatNode 3s ease-in-out 0.5s infinite" }} />
        <circle cx="350" cy="250" r="4" fill="url(#nodeGradient)" style={{ animation: "floatNode 3s ease-in-out 1s infinite" }} />
        <circle cx="400" cy="150" r="5" fill="url(#nodeGradient)" style={{ animation: "floatNode 3s ease-in-out 1.5s infinite" }} />
        <circle cx="550" cy="200" r="4" fill="url(#nodeGradient)" style={{ animation: "floatNode 3s ease-in-out 2s infinite" }} />
      </g>

      {/* Gradients - grayscale */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(0, 0%, 85%)" stopOpacity="0.1" />
          <stop offset="50%" stopColor="hsl(0, 0%, 85%)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="hsl(0, 0%, 50%)" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(0, 0%, 50%)" stopOpacity="0.1" />
          <stop offset="50%" stopColor="hsl(0, 0%, 70%)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="hsl(0, 0%, 85%)" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="nodeGradient">
          <stop offset="0%" stopColor="hsl(0, 0%, 95%)" />
          <stop offset="100%" stopColor="hsl(0, 0%, 70%)" />
        </radialGradient>
      </defs>
    </svg>
  );
}
