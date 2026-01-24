export function QuantumCircuit() {
  return (
    <svg
      viewBox="0 0 600 300"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>
        {`
          @keyframes pulseGate {
            0%, 100% {
              opacity: 0.6;
              transform: scale(1);
            }
            50% {
              opacity: 1;
              transform: scale(1.05);
            }
          }
          @keyframes flowLine {
            0% {
              stroke-dashoffset: 20;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
          .gate {
            animation: pulseGate 2s ease-in-out infinite;
          }
          .qubit-line {
            stroke-dasharray: 5 5;
            animation: flowLine 1s linear infinite;
          }
        `}
      </style>

      {/* Qubit lines */}
      <g className="qubit-lines" stroke="hsl(0, 0%, 70%)" strokeOpacity="0.3" strokeWidth="1">
        <line x1="50" y1="80" x2="550" y2="80" className="qubit-line" />
        <line x1="50" y1="150" x2="550" y2="150" className="qubit-line" />
        <line x1="50" y1="220" x2="550" y2="220" className="qubit-line" />
      </g>

      {/* Qubit labels */}
      <g fill="hsl(0, 0%, 85%)" fontSize="14" fontFamily="monospace">
        <text x="20" y="85">|0⟩</text>
        <text x="20" y="155">|1⟩</text>
        <text x="20" y="225">|0⟩</text>
      </g>

      {/* Hadamard gates */}
      <g className="gate" style={{ animationDelay: "0s" }}>
        <rect x="100" y="60" width="40" height="40" rx="4" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <text x="120" y="85" fill="hsl(0, 0%, 85%)" fontSize="16" textAnchor="middle" fontFamily="monospace">H</text>
      </g>
      <g className="gate" style={{ animationDelay: "0.2s" }}>
        <rect x="100" y="130" width="40" height="40" rx="4" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <text x="120" y="155" fill="hsl(0, 0%, 85%)" fontSize="16" textAnchor="middle" fontFamily="monospace">H</text>
      </g>

      {/* CNOT gates */}
      <g className="gate" style={{ animationDelay: "0.4s" }}>
        <circle cx="200" cy="80" r="8" fill="hsl(0, 0%, 50%)" fillOpacity="0.3" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
        <line x1="200" y1="80" x2="200" y2="150" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
        <circle cx="200" cy="150" r="12" fill="none" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
        <line x1="188" y1="150" x2="212" y2="150" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
        <line x1="200" y1="138" x2="200" y2="162" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
      </g>

      {/* Rotation gates */}
      <g className="gate" style={{ animationDelay: "0.6s" }}>
        <rect x="280" y="200" width="40" height="40" rx="4" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <text x="300" y="225" fill="hsl(0, 0%, 85%)" fontSize="12" textAnchor="middle" fontFamily="monospace">Rz</text>
      </g>

      {/* Phase gate */}
      <g className="gate" style={{ animationDelay: "0.8s" }}>
        <rect x="360" y="60" width="40" height="40" rx="4" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 70%)" strokeWidth="1.5" />
        <text x="380" y="85" fill="hsl(0, 0%, 70%)" fontSize="16" textAnchor="middle" fontFamily="monospace">S</text>
      </g>

      {/* Toffoli gate */}
      <g className="gate" style={{ animationDelay: "1s" }}>
        <circle cx="440" cy="80" r="6" fill="hsl(0, 0%, 85%)" fillOpacity="0.3" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <circle cx="440" cy="150" r="6" fill="hsl(0, 0%, 85%)" fillOpacity="0.3" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <line x1="440" y1="80" x2="440" y2="220" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <circle cx="440" cy="220" r="12" fill="none" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <line x1="428" y1="220" x2="452" y2="220" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <line x1="440" y1="208" x2="440" y2="232" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
      </g>

      {/* Measurement */}
      <g className="gate" style={{ animationDelay: "1.2s" }}>
        <rect x="500" y="60" width="40" height="40" rx="4" fill="hsl(0, 0%, 12%)" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
        <path d="M510 90 Q 520 70 530 90" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" fill="none" />
        <line x1="520" y1="90" x2="520" y2="70" stroke="hsl(0, 0%, 85%)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
