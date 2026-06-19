import React, { useState } from "react";
import {
  Zap,
  BookOpen,
  Check,
  Copy,
  Gauge,
  Compass,
  Activity,
  Flame,
  Globe,
  Sun,
  Info,
  ChevronRight,
  TrendingUp
} from "lucide-react";

interface PhysicsPortalProps {
  onCopyPrompt?: (promptText: string) => void;
}

export default function PhysicsPortal({ onCopyPrompt }: PhysicsPortalProps) {
  const [activeTopic, setActiveTopic] = useState<"mechanics" | "thermo" | "electromagnetism" | "waves" | "modern" | "astro">("mechanics");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Interactive state items
  const [velocity, setVelocity] = useState<number>(30); // Kinematics speed
  const [angle, setAngle] = useState<number>(45); // Launch angle
  const [resistance, setResistance] = useState<number>(10); // Ohm's Law R
  const [voltage, setVoltage] = useState<number>(12); // Ohm's Law V
  const [tempHot, setTempHot] = useState<number>(500); // T_H in Kelvin
  const [tempCold, setTempCold] = useState<number>(300); // T_C in Kelvin
  const [relSpeed, setRelSpeed] = useState<number>(0.8); // fraction of c (0-0.999)

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    if (onCopyPrompt) {
      onCopyPrompt(text);
    }
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  // Calculations for simulated components
  // 1) Projectile range: R = (v^2 * sin(2*theta)) / g  (g = 9.8)
  const angleRad = (angle * Math.PI) / 180;
  const projectileRange = ((velocity * velocity * Math.sin(2 * angleRad)) / 9.8).toFixed(1);
  const maxIntensityHeight = ((velocity * velocity * Math.sin(angleRad) * Math.sin(angleRad)) / (2 * 9.8)).toFixed(1);

  // 2) Carnot Engine Efficiency: eta = 1 - T_C / T_H
  const carnotEfficiency = (tempHot > tempCold)
    ? ((1 - tempCold / tempHot) * 100).toFixed(1)
    : "0.0";

  // 3) Ohm's Law Current: I = V / R
  const circuitCurrent = (voltage / (resistance || 1)).toFixed(2);
  const circuitPower = (voltage * (voltage / (resistance || 1))).toFixed(1);

  // 4) Lorentz Gamma Factor: gamma = 1 / sqrt(1 - v^2/c^2)
  const lorentzGamma = (1 / Math.sqrt(1 - relSpeed * relSpeed)).toFixed(3);
  const lengthContraction = (100 * (1 / parseFloat(lorentzGamma))).toFixed(1); // represented as % of rest length

  const topics = [
    { id: "mechanics", label: "⚙️ Classical Mechanics", icon: Gauge, color: "text-amber-400" },
    { id: "thermo", label: "🔥 Thermodynamics Core", icon: Flame, color: "text-rose-450 text-red-400" },
    { id: "electromagnetism", label: "⚡ Electromagnetism", icon: Zap, color: "text-blue-400" },
    { id: "waves", label: "🌊 Wave Systems & Optics", icon: Compass, color: "text-cyan-400" },
    { id: "modern", label: "🌌 Special Relativity", icon: Globe, color: "text-purple-400" },
    { id: "astro", label: "🪐 Astrophysics Gravity", icon: Sun, color: "text-indigo-400" },
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
      {/* Target Title metadata block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-mono">
              🪐 Interactive Physics Student Hub
            </h3>
            <p className="text-[10px] text-slate-400 leading-none mt-1">
              Select key curriculum directories to interact with live formulas, math tools, and targeted exam study questions.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 px-2 py-0.5 rounded-full font-bold">
          PHYSICS CURRICULUM SYLLABUS v6.0
        </span>
      </div>

      {/* Grid of Subject Selectors */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
        {topics.map((t) => {
          const IconComp = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTopic(t.id as any)}
              className={`p-2 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                activeTopic === t.id
                  ? "bg-slate-950 border-indigo-500/50 shadow-md shadow-indigo-500/5 text-slate-200"
                  : "bg-slate-950/45 border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <IconComp className={`w-4 h-4 mb-1.5 ${t.color}`} />
              <div className="text-[9px] font-bold tracking-tight leading-tight uppercase font-mono">
                {t.label.split(" ").slice(1).join(" ")}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main interactive compartment content */}
      <div className="bg-slate-950/60 rounded-2xl border border-slate-850 p-4 space-y-4">
        
        {/* TOPIC 1: Classical Mechanics */}
        {activeTopic === "mechanics" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                    Module 1: Classical Kinematics & Kinetic Conservation
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Mechanics defines how physical bodies accelerate under exterior forces. It anchors on Newton's Laws, Hooke's elastic springs, circular centripetal pathways, and absolute Conservation of Linear Momentum and Mechanical Energy (Kinetic + Potential).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850 text-[10px]">
                    <span className="font-mono font-bold text-amber-300">Impulse-Momentum Theorem</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The integration of force over time equals a system's change in momentum: J = Δp = F * Δt.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850 text-[10px]">
                    <span className="font-mono font-bold text-amber-300">Work-Energy Theorem</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The net work executed on an object directly alters its kinetic energy output: W_net = ΔK = 1/2 m v_f^2 - 1/2 m v_i^2.
                    </p>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-amber-400">AP Exam Core Concept:</strong> In all collisions, <strong className="text-white">Linear Momentum is Conserved</strong>. However, <strong className="text-white">Mechanical Kinetic Energy</strong> is only preserved during perfectly elastic collisions. In inelastic impacts, energy vents as structural deformation or heat.
                  </div>
                </div>
              </div>

              {/* Kinematics Live Interactive Projectile Simulator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  ⚙️ Projectile Range Math Simulator
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2.5 border border-amber-950/20 text-[10px]">
                  {/* Selectors slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Launch Velocity (v):</span>
                      <span className="text-amber-300 font-bold">{velocity} m/s</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="100"
                      value={velocity}
                      onChange={(e) => setVelocity(parseInt(e.target.value))}
                      className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Launch Angle (θ):</span>
                      <span className="text-amber-300 font-bold">{angle}°</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="85"
                      value={angle}
                      onChange={(e) => setAngle(parseInt(e.target.value))}
                      className="w-full accent-amber-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Calculations reads */}
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/60 text-center font-mono text-[9.5px]">
                    <div className="bg-slate-955 p-1.5 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-500 block">MAX RANGE</span>
                      <strong className="text-amber-400 text-xs">{projectileRange} m</strong>
                    </div>
                    <div className="bg-slate-955 p-1.5 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-500 block">APEX HEIGHT</span>
                      <strong className="text-amber-450 text-xs">{maxIntensityHeight} m</strong>
                    </div>
                  </div>

                  <p className="text-[8px] text-slate-500 text-center leading-none italic font-sans mt-1">
                    Note: Simulated range assumes zero atmospheric drag. Apex range reaches peak maximum at 45°.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct AI System Questions */}
            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "mc1",
                    label: "Derive all three Kinematics SUVAT math equations",
                    prompt: "Derive details on the three primary kinematics constant-acceleration equations (SUVAT) starting from basic definition profiles of instantaneous velocity and acceleration."
                  },
                  {
                    id: "mc2",
                    label: "Explain circular Centripetal force and g-forces",
                    prompt: "Explain how centripetal acceleration operates inside coordinate frames. Prove why centripetal force does zero thermodynamic work on circular orbiting structures."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-amber-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 2: Thermodynamics */}
        {activeTopic === "thermo" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-rose-400 font-mono uppercase tracking-wide">
                    Module 2: Thermodynamics, Entropy & Carnot Efficiencies
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Thermodynamics bridges localized heat systems, mechanical work, and global entropy curves. The First Law preserves combined system thermal and mechanical work balances, while the Second Law forces global entropy transitions toward permanent disorder.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-rose-300">Adiabatic Processes</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Thermodynamic state adjustments where zero external thermal energy is transferred in or out of the working gas volume (Q = 0).
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-rose-300">PV Diagrams & Work</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Integrating gas pressure over volume yields mechanical work: W = ∫ P dV. Carnot loops map maximum possible theoretical cycles.
                    </p>
                  </div>
                </div>

                <div className="bg-rose-500/5 border border-rose-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-rose-400">Entropy Cheat Concept:</strong> Entropy (S) is the standard thermodynamic measure of molecular microstate degeneracy. The Clausius inequality proves ΔS_universe ≥ 0 always holds for macroscopic cycles.
                  </div>
                </div>
              </div>

              {/* Carnot Gas Cycle Simulator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🔥 Carnot Efficiency Thermal Calculator
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-rose-950/20 text-[10px]">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Hot Reservoir (Th):</span>
                      <span className="text-rose-300 font-bold">{tempHot} K</span>
                    </div>
                    <input
                      type="range"
                      min="350"
                      max="1200"
                      value={tempHot}
                      onChange={(e) => setTempHot(parseInt(e.target.value))}
                      className="w-full accent-rose-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Cold Sink (Tc):</span>
                      <span className="text-rose-300 font-bold">{tempCold} K</span>
                    </div>
                    <input
                      type="range"
                      min="150"
                      max="340"
                      value={tempCold}
                      onChange={(e) => setTempCold(parseInt(e.target.value))}
                      className="w-full accent-rose-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Calculations Output */}
                  <div className="bg-slate-955 p-2 rounded border border-slate-800 text-center font-mono mt-1.5 space-y-1">
                    <span className="text-[8px] text-slate-500 uppercase tracking-widest block">MAX CARNOT EFFICIENCY</span>
                    <div className="text-rose-405 text-lg font-bold text-rose-300 leading-none">
                      {carnotEfficiency}%
                    </div>
                    <p className="text-[8px] text-slate-400 font-sans mt-1">
                      No engineering process can violate this limit. Efficiency reaches 100% only if Tc touches absolute zero (0 K).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "th1",
                    label: "Explain the four Carnot engine steps",
                    prompt: "Describe the four thermodynamic steps of a perfect Carnot Cycle in detail, mapping isothermal and adiabatic expansions and compressions. How is the work represented in a PV diagram?"
                  },
                  {
                    id: "th2",
                    label: "Derive Entropy mathematical microstate statistics",
                    prompt: "Explain Ludwig Boltzmann's microstate formulation of entropy (S = k_B * ln(W)) and its deep connection to the statistical definitions of disorder in the micro-world."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-rose-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 3: Electromagnetism */}
        {activeTopic === "electromagnetism" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-blue-400 font-mono uppercase tracking-wide">
                    Module 3: Electromagnetic Forces & Maxwell Equations
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Electromagnetism regulates atoms, chemistry, and electricity. It describes electrostatic attraction (Coulomb's Law), electron flow along parallel circuits, electromagnetic fields, and Faraday's magnetic core induction triggers.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-blue-300">Faraday's Law of Induction</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Changing magnetic flux through a coil loop induces electromagnetic potential: EMF = -dΦ_B / dt.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-blue-300">Coulomb electrostatic Law</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The mechanical force rating of two static point charges: F = k (q_1 q_2) / r^2.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-blue-400">Maxwell's Mathematical Pillars:</strong> Electromagnetism is perfectly described by Maxwell's 4 core equations: Gauss's Law (electric fields), Gauss's Law for magnetism (no mono-poles!), Faraday's Induction, and Ampere's loop law.
                  </div>
                </div>
              </div>

              {/* Ohm's Law and Circuit Simulator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  ⚡ Ohm's Law Resistance Simulator
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-blue-955/20 text-[10px]">
                  {/* Selectors Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Source Potential (V):</span>
                      <span className="text-blue-300 font-bold">{voltage} Volts</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="48"
                      value={voltage}
                      onChange={(e) => setVoltage(parseInt(e.target.value))}
                      className="w-full accent-blue-550 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Resistance (R):</span>
                      <span className="text-blue-300 font-bold">{resistance} Ohms</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="100"
                      value={resistance}
                      onChange={(e) => setResistance(parseInt(e.target.value))}
                      className="w-full accent-blue-550 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Circuit Calculations Outputs */}
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/60 text-center font-mono text-[9.5px]">
                    <div className="bg-slate-955 p-1.5 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-500 block">CURRENT (I = V/R)</span>
                      <strong className="text-blue-400 text-xs">{circuitCurrent} Amps</strong>
                    </div>
                    <div className="bg-slate-955 p-1.5 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-500 block">POWER (P = I*V)</span>
                      <strong className="text-blue-450 text-xs">{circuitPower} Watts</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "em1",
                    label: "Explain all four Maxwell Equations in simple terms",
                    prompt: "Explain Maxwell's four equations in physical, simple intuitive terms for students. Map the vector calculus (Gauss, Faraday, Ampere) to real physical structures."
                  },
                  {
                    id: "em2",
                    label: "Derive Biot-Savart magnetic fields",
                    prompt: "Provide step-by-step math analysis using the Biot-Savart Law to calculate the magnetic field strength of a linear infinite copper wire carrying current I."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-blue-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 4: Wave Mechanics & Optics */}
        {activeTopic === "waves" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-cyan-400 font-mono uppercase tracking-wide">
                    Module 4: Classical Waves, Interference & Ray Optics
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Waves transport energy across regions without translating physical matter. This covers simple harmonic loops, Young's double-slit interference fringes, Doppler sound distortion shifts, and Snells' refraction boundaries of light.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Snell's Law of Refraction</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Light bends entering denser media: n_1 sin(θ_1) = n_2 sin(θ_2). Controls prism rainbows and glass lenses.
                    </p>
                  </div>
                  <div className="bg-slate-905/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Constructive Interference</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      When the path difference of intersecting wave sets matches whole integer wavelengths (d sin θ = m λ), building massive peak potentials.
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-cyan-400">Exam Reminder Study tip:</strong> Sound is a <strong className="text-white">longitudinal compression wave</strong> requiring a molecular medium (cannot cross space vacuums!). Light is a self-propagating <strong className="text-white">transverse electromagnetic wave</strong> which speeds through space at constant speed c.
                  </div>
                </div>
              </div>

              {/* Snell Refractive Indexes display */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🌊 Snell Refraction Indices Map
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-cyan-950 text-[10px] space-y-2 text-slate-300 font-mono">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Medium 1: Air</span>
                    <span className="text-cyan-400">n = 1.000</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Medium 2: Water</span>
                    <span className="text-cyan-400">n = 1.333</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Medium 3: Crown Glass</span>
                    <span className="text-cyan-400">n = 1.520</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-400 font-sans italic">
                    Higher values represent optically dense material slowing photons down, bending light paths closer to surface normal coordinates.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "wv1",
                    label: "Explain Young's Double-Slit experiment math",
                    prompt: "Explain Thomas Young's 1801 double-slit interference experiment. Detail equations mapping dark and bright fringes. How did this prove wave-particle duality?"
                  },
                  {
                    id: "wv2",
                    label: "Calculate Doppler effect shift frequencies",
                    prompt: "Derive and demonstrate the full mathematical frequency shifts for the Doppler effect, covering both approaching and receding wave emitters."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-cyan-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 5: Special Relativity */}
        {activeTopic === "modern" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-purple-400 font-mono uppercase tracking-wide">
                    Module 5: Einstein's Special Relativity & Lorentz Math
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Relativity breaks human assumptions of static time and space curves. Based on constant light speeds (c) in all inertial fields, objects soaring near speed bounds suffer severe time dilation and squashed length contraction profiles.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">Time Dilation Formula</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Observers see moving clocks run slower by the exact Lorentz multiplier: t' = γ * t.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">Mass-Energy Equivalence</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Matter holds intrinsic nuclear potential energy directly corresponding to raw localized mass scale: E = m c^2.
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/5 border border-purple-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-purple-400">Einsteinian Axioms:</strong> Einstein based Special Relativity on exactly 2 postulations: 1) Physical laws remain identical in all inertial reference structures, and 2) Light speed c remains constant regardless of emitter orbital speeds.
                  </div>
                </div>
              </div>

              {/* Relativistic Gamma Calculator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🌌 Lorentz Gamma factor Calculator
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-purple-955/20 text-[10px]">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Velocity ratio (v/c):</span>
                      <span className="text-purple-300 font-bold">{relSpeed} c</span>
                    </div>
                    <input
                      type="range"
                      min="0.01"
                      max="0.99"
                      step="0.01"
                      value={relSpeed}
                      onChange={(e) => setRelSpeed(parseFloat(e.target.value))}
                      className="w-full accent-purple-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Lorentz Output calculations */}
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/60 font-mono text-[9.5px] text-center">
                    <div className="bg-slate-955 p-1 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-505 text-slate-500 block">MULTIPLIER (γ)</span>
                      <strong className="text-purple-400 text-xs">{lorentzGamma} x</strong>
                    </div>
                    <div className="bg-slate-955 p-1 rounded border border-slate-800">
                      <span className="text-[8px] text-slate-505 text-slate-500 block">LENGTH CONTRAST</span>
                      <strong className="text-purple-450 text-xs">{lengthContraction}%</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "rl1",
                    label: "Derive visual paradox proof (Twin Paradox)",
                    prompt: "Explain and unpack the famous 'Twin Paradox' in Special Relativity. Use localized Minkowski space coordinate diagrams and clock synchronization offsets."
                  },
                  {
                    id: "rl2",
                    label: "Explain Photoelectric Effect quantum mechanics",
                    prompt: "Detail Max Planck's energy quantization and Albert Einstein's photoelectric effect math, explaining how photon work function offsets drive exit electron speeds."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-purple-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 6: Astrophysics & Gravity */}
        {activeTopic === "astro" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-indigo-400 font-mono uppercase tracking-wide">
                    Module 6: Gravitation, Keplerian orbits & Cosmic Escapes
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Cosmic geometry is dictated by mass warping the physical spacetime canvas (General Relativity). Newton's classical universal gravity fields govern satellite Keplerian trajectories and define escape velocities required to slip free from heavy planetary cores.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-indigo-300">Kepler's Third law</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The square of orbital period T matches the cubed mean orbital distance distance (T² ∝ a³). Harmonizes celestial paths.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-indigo-300">Escape Velocity Formula</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Speed required to completely break away from massive core gravity: v_esc = sqrt(2 G M / R).
                    </p>
                  </div>
                </div>

                <div className="bg-indigo-500/5 border border-indigo-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-indigo-400">Lorentz Schwarzschild Core:</strong> Event horizons are boundaries where escape velocity equals light speed. The radius reads r_s = 2GM/c². Inside event horizons, space-time paths warp exclusively toward the center.
                  </div>
                </div>
              </div>

              {/* Astrophysics gravity physics parameters card */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🪐 Planet Earth Cosmological Values
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-indigo-950 text-[9.5px] space-y-1 bg-slate-900 text-slate-300 font-mono">
                  <div className="flex justify-between border-b border-slate-800/50 pb-1">
                    <span>Gravity Acceleration (g)</span>
                    <span className="text-indigo-400">9.806 m/s²</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/50 pb-1 pt-1">
                    <span>Earth Escape Speed</span>
                    <span className="text-indigo-400">11,200 m/s</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800/50 pb-1 pt-1">
                    <span>Constant gravity (G)</span>
                    <span className="text-indigo-400">6.674e-11 N m²/kg²</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>Schwarzschild radius</span>
                    <span className="text-indigo-400">~ 8.87 millimeters</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "as1",
                    label: "Explain Kepler's three planetary laws",
                    prompt: "Explain Kepler's three laws of planetary motion mathematically and physically. Highlight Newton's additions proving elliptical paths."
                  },
                  {
                    id: "as2",
                    label: "Derive solar escape velocity from kinetic bounds",
                    prompt: "Show step-by-step mathematical proof deriving planetary Escape Velocity using the Conservation of Energy and gravitational work integrals."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-indigo-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
