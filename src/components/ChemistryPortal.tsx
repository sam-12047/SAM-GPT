import React, { useState } from "react";
import {
  Flame,
  BookOpen,
  Check,
  Copy,
  Gauge,
  Compass,
  Activity,
  Award,
  Zap,
  Layers,
  Info,
  Droplet,
  Beaker,
  Compass as Orbit
} from "lucide-react";

interface ChemistryPortalProps {
  onCopyPrompt?: (promptText: string) => void;
}

export default function ChemistryPortal({ onCopyPrompt }: ChemistryPortalProps) {
  const [activeTopic, setActiveTopic] = useState<"stoich" | "thermo" | "kinetics" | "equilibrium" | "acids" | "organic">("stoich");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Interactive state items
  const [phInput, setPhInput] = useState<number>(7.0); // pH Level
  const [gasP, setGasP] = useState<number>(1.0); // Ideal Gas Pressure (atm)
  const [gasV, setGasV] = useState<number>(22.4); // Ideal Gas Volume (L)
  const [gasN, setGasN] = useState<number>(1.0); // Ideal Gas Moles (mol)
  const [activeOrbital, setActiveOrbital] = useState<"s" | "p" | "d" | "f">("s");

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    if (onCopyPrompt) {
      onCopyPrompt(text);
    }
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  // 1) pH and [H+] / [OH-] calculations
  const concentrationH = Math.pow(10, -phInput);
  const concentrationOH = Math.pow(10, -(14 - phInput));
  const pohValue = (14 - phInput).toFixed(1);

  // 2) Ideal Gas Law Temperature (PV = nRT) -> T = PV / (nR), with R = 0.0821 L atm / (mol K)
  const gasR = 0.0821;
  const gasTemp = ((gasP * gasV) / (gasN * gasR || 1)).toFixed(1);

  const topics = [
    { id: "stoich", label: "🧪 Stoichiometry & Orbitals", icon: Beaker, color: "text-amber-400" },
    { id: "thermo", label: "🔥 Thermochemistry & Bond", icon: Flame, color: "text-red-400" },
    { id: "kinetics", label: "⚡ Kinetics & Reaction Rates", icon: Zap, color: "text-emerald-400" },
    { id: "equilibrium", label: "⚖️ Equilibrium & Le Chatelier", icon: Activity, color: "text-cyan-400" },
    { id: "acids", label: "💧 Acids, Bases & pH Scale", icon: Droplet, color: "text-blue-400" },
    { id: "organic", label: "🧬 Organic Groups & Isomers", icon: Orbit, color: "text-purple-400" },
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
      {/* Target Title metadata block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <Beaker className="w-5 h-5 text-amber-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-mono">
              🧪 Interactive Chemistry Student Hub
            </h3>
            <p className="text-[10px] text-slate-400 leading-none mt-1">
              Select key syllabus directories to interact with dynamic molecular equations, law simulators, and targeted exam queries.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-amber-500/10 border border-amber-500/30 text-amber-400 px-2 py-0.5 rounded-full font-bold">
          CHEMISTRY EXAM CURRICULUM v6.0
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
                  ? "bg-slate-950 border-amber-500/50 shadow-md shadow-amber-500/5 text-slate-200"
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
        
        {/* TOPIC 1: Stoichiometry & Orbitals */}
        {activeTopic === "stoich" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                    Module 1: Stoichiometry Laws & Orbital Wave Geometry
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Stoichiometry is the mathematical balancing of mass conservation inside chemical reactions. Side-by-side, quantum electron structures dictate chemical reactions via s, p, d, and f electron probability shapes holding localized spin pairs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">The Mole & Avogadro's constant</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      1 mole represents exactly 6.022 × 10²³ constituent atoms or molecules, establishing macroscopic mass links (grams to atomic unified mass).
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">Aufbau & Pauli Exclusion Rules</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Electrons populate lowest-energy states first, keeping opposite quantum magnetic spins (±1/2) in individual orbital nodes.
                    </p>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-amber-400">Exam Reminder mnemonic:</strong> Always convert to <strong className="text-white">moles</strong> first. If given grams of reactant, divide by molar mass to get moles, apply the stoichiometric ratio factor, then multiply by product molar mass.
                  </div>
                </div>
              </div>

              {/* Quantum Orbital Node Live Selector */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🧪 Schrödinger Orbital Wave Shell Preview
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-amber-950/20 text-[10px]">
                  <div className="text-[8.5px] font-mono text-slate-450 uppercase text-center mb-1">Select Subshell Type</div>
                  <div className="flex justify-center gap-1.5">
                    {["s", "p", "d", "f"].map((orb) => (
                      <button
                        key={orb}
                        onClick={() => setActiveOrbital(orb as any)}
                        className={`px-2 py-1 rounded text-xs font-mono font-bold border transition-all cursor-pointer ${
                          activeOrbital === orb
                            ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        {orb.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="bg-slate-955 p-2 rounded border border-slate-800 text-slate-350 text-[9.5px] leading-relaxed">
                    {activeOrbital === "s" && (
                      <p>
                        🔵 <strong>Spherical S-Orbital:</strong> Spherically symmetrical, holding max of 2 electrons. Lowest energy level of any main quantum shell (n).
                      </p>
                    )}
                    {activeOrbital === "p" && (
                      <p>
                        🕶️ <strong>Dumbbell P-Orbital:</strong> Three degenerate spatial alignments (Px, Py, Pz). Peak capacity of 6 electrons starting from shell n=2.
                      </p>
                    )}
                    {activeOrbital === "d" && (
                      <p>
                        🍀 <strong>Cloverleaf D-Orbital:</strong> Five complex orientations matching d-block metals. Holds maximum of 10 electrons. Starts from quantum shell n=3.
                      </p>
                    )}
                    {activeOrbital === "f" && (
                      <p>
                        🛰️ <strong>Complex F-Orbital:</strong> Seven intricate wave patterns with extensive nodes. Peak capacity is 14 electrons, modeling rare actinides/lanthanides.
                      </p>
                    )}
                  </div>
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
                    id: "ct1",
                    label: "Solve limiting reactant stoichiometry task",
                    prompt: "Provide a detailed step-by-step limiting reactant math example: If 10.0g of H2 reacts with 30.0g of O2 to form H2O, identify the limiting reactant and compute the theoretical yield of water in grams."
                  },
                  {
                    id: "ct2",
                    label: "Explain molecular geometries (VSEPR Theory)",
                    prompt: "Detail VSEPR theory guidelines and explain how electron pair repulsions govern molecular geometry coordinates, comparing bent water, trigonal pyramidal ammonia, and tetrahedral methane."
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

        {/* TOPIC 2: Thermochemistry */}
        {activeTopic === "thermo" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-red-400 font-mono uppercase tracking-wide">
                    Module 2: Thermochemistry, Enthalpy & Hess's Law
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Chemical bonds store potential energy. Making bonds releases energy (exothermic, -ΔH), while breaking them absorbs energy (endothermic, +ΔH). Hess's Law allows students to compile target enthalpies by summing separate process steps.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-red-300">Gibbs Free Energy (ΔG)</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Determines spontaneity: ΔG = ΔH - TΔS. A negative ΔG values indicates a spontaneous, exergonic reaction cycle.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-red-300">Hess's State Equation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Enthalpy is a state function: target ΔH matches the exact sum of independent reaction subdivisions: ΔH_total = ΣΔH_steps.
                    </p>
                  </div>
                </div>

                <div className="bg-red-500/5 border border-red-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-red-400">Exam Cheat Mnemonic:</strong> Remember <strong className="text-white">"BARF"</strong>: <strong className="text-white">B</strong>reaking <strong className="text-white">A</strong>bsorbs, <strong className="text-white">R</strong>eleasing <strong className="text-white">F</strong>orms. Breaking a chemical bond requires energy (+ΔH), whereas forming a stable bond releases energy (-ΔH).
                  </div>
                </div>
              </div>

              {/* Ideal Gas Law Calculator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🔥 PV = nRT Gas Law Calculator
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-red-950/20 text-[10px]">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Pressure (P):</span>
                      <span className="text-red-300 font-bold">{gasP} atm</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="10.0"
                      step="0.1"
                      value={gasP}
                      onChange={(e) => setGasP(parseFloat(e.target.value))}
                      className="w-full accent-red-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Volume (V):</span>
                      <span className="text-red-300 font-bold">{gasV} Liters</span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="50.0"
                      step="0.5"
                      value={gasV}
                      onChange={(e) => setGasV(parseFloat(e.target.value))}
                      className="w-full accent-red-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Mole Amount (n):</span>
                      <span className="text-red-300 font-bold">{gasN} mol</span>
                    </div>
                    <input
                      type="range"
                      min="0.1"
                      max="5.0"
                      step="0.1"
                      value={gasN}
                      onChange={(e) => setGasN(parseFloat(e.target.value))}
                      className="w-full accent-red-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Gas Temperature outputs */}
                  <div className="bg-slate-955 p-1.5 rounded border border-slate-800 text-center font-mono mt-1 pt-1 border-t border-slate-805">
                    <span className="text-[8px] text-slate-500 block uppercase">Calculated Temperature (T)</span>
                    <strong className="text-red-400 text-xs">{gasTemp} Kelvin</strong>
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
                    id: "ch_th1",
                    label: "Explain Born-Haber cycle and lattice energetics",
                    prompt: "Detail the thermodynamic steps of the Born-Haber Cycle used to determine the total ionic lattice energy of standard sodium chloride (NaCl) structures."
                  },
                  {
                    id: "ch_th2",
                    label: "Solve Gibbs free energy spontaneity math parameters",
                    prompt: "Explain how enthalpy, entropy, and system temperature collaborate to determine reaction spontaneity via ΔG = ΔH - TΔS. Provide examples of when spontaneity is temperature-dependent."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-red-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 3: Kinetics */}
        {activeTopic === "kinetics" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-emerald-400 font-mono uppercase tracking-wide">
                    Module 3: Chemical Kinetics & Collision Theory
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Kinetics measures the instantaneous velocity profile of reactant conversions. It details reaction orders (zero, first, and second-order rates), molecular collision geometries, and catalyst activation obstacles.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">Arrhenius Constant Equation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Relates rate constant (k) to temperature and energy: k = A e^(-Ea / RT), where Ea is the reaction's activation barrier.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">Multistep Rate-Limiting Step</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The slowest step in a complex chemical mechanism sets the overarching reaction rate, comparable to an hourglass bottleneck.
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-emerald-400">Catalyst Rule of Thumb:</strong> Catalysts speed up chemical reactions by offering an <strong className="text-white">alternative reaction mechanism with a lower activation energy (Ea)</strong>. A catalyst is never consumed during the overall reaction.
                  </div>
                </div>
              </div>

              {/* Reaction rate comparison table */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  ⚡ Reaction Order Quick Profile
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-emerald-950 text-[10px] space-y-2 text-slate-350 font-mono">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Zero Order</span>
                    <span className="text-emerald-400">Rate = k</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>First Order</span>
                    <span className="text-emerald-400">Rate = k[A]</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Second Order</span>
                    <span className="text-emerald-400">Rate = k[A]²</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-450 font-sans italic mt-1">
                    First-order half-life is unique: it is independent of initial concentrations: t_1/2 = 0.693 / k.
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
                    id: "ch_kn1",
                    label: "Derive First-Order integrated rate laws",
                    prompt: "Provide a calculus derivation of the First-Order Integrated Rate Law starting from -d[A]/dt = k[A] to prove the natural log depletion: ln[A]_t = -kt + ln[A]_0."
                  },
                  {
                    id: "ch_kn2",
                    label: "Explain Maxwell-Boltzmann kinetic speed distributions",
                    prompt: "Detail how Maxwell-Boltzmann temperature curves shift when a catalyst lowers activation energy (Ea). How does this affect the fraction of productive collisions?"
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-emerald-500/20 transition-all cursor-pointer"
                  >
                    <span className="truncate pr-2 font-medium">{b.label}</span>
                    {copiedPromptId === b.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOPIC 4: Chemical Equilibrium */}
        {activeTopic === "equilibrium" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-cyan-400 font-mono uppercase tracking-wide">
                    Module 4: Dynamic Equilibrium & Le Chatelier Shifts
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Dynamic equilibrium occurs when the forward and reverse reaction rates match exactly. If stress (temperature, concentration, or pressure shifts) is applied to a balanced equilibrium, the system shifts to relieve the applied stress (Le Chatelier's Principle).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Equilibrium Constant (Kc)</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The dynamic ratio of product concentrations divided by reactant concentrations: Kc = [Products]^power / [Reactants]^power.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Reaction Quotient (Q)</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Calculated concentration ratio at any non-equilibrium state. If Q &lt; K, the forward reaction proceeds to right.
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-cyan-400">Le Chatelier Pressure Rule:</strong> Increasing pressure shifts an gas equilibrium toward the side with the <strong className="text-white">fewest moles of gaseous particles</strong> to lower overall volume occupancy.
                  </div>
                </div>
              </div>

              {/* Stress Shift Parameter card */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  ⚖️ Haber Bosch Equilibrium: N₂ + 3H₂ ⇌ 2NH₃
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-cyan-950 text-[10px] space-y-2 text-slate-300 font-mono">
                  <div className="p-1 rounded bg-slate-955 border-l-2 border-cyan-400">
                    <strong>Stress: Add excess N₂</strong>
                    <p className="text-[8.5px] text-slate-450 mt-0.5">System shifts Right, generating more NH₃ to consume the added N₂ gas.</p>
                  </div>
                  <div className="p-1 rounded bg-slate-955 border-l-2 border-purple-400">
                    <strong>Stress: Increase pressure</strong>
                    <p className="text-[8.5px] text-slate-450 mt-0.5">System shifts Right (4 moles of gas on left vs 2 on right).</p>
                  </div>
                  <p className="text-[8.5px] text-slate-400 font-sans italic">
                    The Haber-Bosch process is exothermic. Lowering temperature shifts the equilibrium right but slows kinetics, requiring an iron catalyst.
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
                    id: "ch_eq1",
                    label: "Explain dynamic Solubilities & common-ion effects",
                    prompt: "Detail how Ksp insolubilities operate in chemical solutions and explain how the introduction of a common-ion reduces salt solubility."
                  },
                  {
                    id: "ch_eq2",
                    label: "Solve dynamic equilibrium using ICE table algebra",
                    prompt: "Provide a detailed step-by-step example using an ICE (Initial, Change, Equilibrium) table to find equilibrium concentrations when Kc = 2.0 × 10⁻⁵."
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

        {/* TOPIC 5: Acids, Bases & pH scale */}
        {activeTopic === "acids" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-blue-400 font-mono uppercase tracking-wide">
                    Module 5: Acids, Bases & Brønsted-Lowry pH scale
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Acids and bases trade proton ions (H+). Brønsted-Lowry defines acids as proton donors, while bases act as proton acceptors. Water suffers autoionization (Kw = 1.0 × 10⁻¹⁴) establishing neutral bounds at pH 7.0.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-blue-300">Henderson-Hasselbalch equation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Determines buffered pH balances: pH = pKa + log([A⁻] / [HA]). Buffers resist pH deviations.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-blue-300">Strong vs Weak dissociation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Strong acids (e.g. HCl, HNO3) dissociate completely in water. Weak acids reach equilibrium, governed by local Ka constants.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-blue-400">Standard pH Calculation clue:</strong> pH is logarithmic. A change of <strong className="text-white">one pH unit</strong> represents a <strong className="text-blue-300">10-fold change</strong> in the concentration of hydrogen ions [H+].
                  </div>
                </div>
              </div>

              {/* Hydrophilic pH scale Visual Simulator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  💧 Interactive pH Concentration Scale
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-1.5 border border-blue-955/20 text-[10px]">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px]">
                      <span>Acidity (pH slider):</span>
                      <span className={`font-bold ${
                        phInput < 6.5 ? "text-red-400" : phInput > 7.5 ? "text-violet-400" : "text-emerald-400"
                      }`}>{phInput.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="13.9"
                      step="0.1"
                      value={phInput}
                      onChange={(e) => setPhInput(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div className="space-y-1 pt-1.5 border-t border-slate-800 font-mono text-[8.5px] text-slate-350">
                    <div className="flex justify-between">
                      <span>Basic rating (pOH)</span>
                      <span className="text-blue-400">{pohValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>[H⁺] Concentration</span>
                      <span className="text-teal-400">{concentrationH.toExponential(2)} M</span>
                    </div>
                    <div className="flex justify-between">
                      <span>[OH⁻] Concentration</span>
                      <span className="text-teal-400">{concentrationOH.toExponential(2)} M</span>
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
                    id: "ch_ac1",
                    label: "Solve weak acid dissociation pH (Ka math)",
                    prompt: "Demonstrate step-by-step Ka math: solve for the pH of a 0.10M solution of acetic acid, given Ka = 1.8 × 10⁻⁵. Show the ice table approximation."
                  },
                  {
                    id: "ch_ac2",
                    label: "Trace chemical titration endpoints and indicators",
                    prompt: "Explain how chemical titration operations work, mapping weak acid/strong base curves, equivalence points (neutralization offsets), and why phenolphthalein shifts colors."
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

        {/* TOPIC 6: Organic Chemistry */}
        {activeTopic === "organic" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-purple-400 font-mono uppercase tracking-wide">
                    Module 6: Organic Nomenclature, Carbons & Functional Groups
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Myriad molecular chains are built upon covalent carbon scaffolding. IUPAC regulations map carbon names (methane, ethane, propane) and organic functional structures such as alcohols, esters, ketones, and carboxylic acids.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">Isomer Varieties</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Constitutional isomers share structural chemical formulas but hold unique bond connections; stereoisomers share bonds but vary in 3D space orientations.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">sp³ vs sp² Hybridization</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Tetrahedral single bonds (sp³) versus planar double bonds (sp²), where unhybridized p-orbitals stack to form pi-bonds.
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/5 border border-purple-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-purple-400">Carbon Electronegativity Rule:</strong> Hydrocarbons are stable because carbon and hydrogen have very similar electronegativity values (2.5 vs 2.1), making C-H covalent bonds nonpolar and insoluble in water.
                  </div>
                </div>
              </div>

              {/* Functional Groups Quick cards */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🧬 Key Organic Functional Groups
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-purple-950/40 text-[9.5px] space-y-1.5 font-sans">
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-purple-400">
                    <strong>Alcohols (-OH):</strong> Polar hydroxyl chains. Soluble in water due to hydrogen bonds (e.g., Ethanol).
                  </div>
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-cyan-400">
                    <strong>Carboxylic Acids (-COOH):</strong> Releases H+ ions to act as weak organic acids (e.g., Acetic acid).
                  </div>
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-pink-400">
                    <strong>Esters (-COOR):</strong> Product of esterification. Volatile and noted for sweet organic fruit scents.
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
                    id: "ch_og1",
                    label: "Explain electrophilic addition of Alkenes",
                    prompt: "Detail the step-by-step mechanism of electrophilic addition on symmetrically double-bonded Alkenes (e.g. ethene reacting with HBr). Outline the Markovnikov guideline rules."
                  },
                  {
                    id: "ch_og2",
                    label: "Compare SN1 vs SN2 nucleophilic substitutions",
                    prompt: "Compare SN1 and SN2 nucleophilic substitution reaction kinetics, stereochemical changes, and solvent preferences for exams."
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

      </div>
    </div>
  );
}
