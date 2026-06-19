import React, { useState } from "react";
import {
  Dna,
  BookOpen,
  Check,
  Copy,
  Sparkles,
  Award,
  Activity,
  Heart,
  Layers,
  Sprout,
  Compass,
  ArrowRight,
  Info
} from "lucide-react";

interface BiologyPortalProps {
  onCopyPrompt?: (promptText: string) => void;
}

export default function BiologyPortal({ onCopyPrompt }: BiologyPortalProps) {
  const [activeTopic, setActiveTopic] = useState<"cell" | "genetics" | "physiology" | "plants" | "ecology" | "evolution">("cell");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [activeCompartment, setActiveCompartment] = useState<string>("cytoplasm");
  const [activeCodon, setActiveCodon] = useState<string>("AUG");
  const [activeVoltagePhase, setActiveVoltagePhase] = useState<string>("resting");
  const [activeTrophicTier, setActiveTrophicTier] = useState<string>("producers");

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    if (onCopyPrompt) {
      onCopyPrompt(text);
    }
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  const topics = [
    { id: "cell", label: "🧬 Cell Respiration & Energetics", icon: Layers, color: "text-amber-400" },
    { id: "genetics", label: "🔬 Molecular Genetics & DNA", icon: Dna, color: "text-purple-400" },
    { id: "physiology", label: "🫀 Human Physiology & Signal", icon: Heart, color: "text-rose-400" },
    { id: "plants", label: "🌱 Plant Biology & Transport", icon: Sprout, color: "text-emerald-400" },
    { id: "ecology", label: "🌍 Ecosystems & Trophic Levels", icon: Compass, color: "text-indigo-400" },
    { id: "evolution", label: "🦋 Natural Selection & Drift", icon: Activity, color: "text-cyan-400" },
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-400 animate-bounce" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-mono">
              🧬 Interactive Biology Student Study Suite
            </h3>
            <p className="text-[10px] text-slate-400 leading-none mt-1">
              Select key curriculum modules to explore physical schematics, exam vocabulary, and quick prompt triggers.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-purple-500/10 border border-purple-500/30 text-purple-400 px-2 py-0.5 rounded-full font-bold">
          BIOLOGY EXAM CURRICULUM v6.0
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
                  ? "bg-slate-950 border-purple-500/50 shadow-md shadow-purple-500/5 text-slate-200"
                  : "bg-slate-950/45 border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <IconComp className={`w-4   h-4 mb-1.5 ${t.color}`} />
              <div className="text-[9px] font-bold tracking-tight leading-tight uppercase font-mono">
                {t.label.split(" ").slice(1).join(" ")}
              </div>
            </button>
          );
        })}
      </div>

      {/* Content Area Based on Active Topic */}
      <div className="bg-slate-950/60 rounded-2xl border border-slate-850 p-4 space-y-4">
        {/* TOPIC 1: Cell Respiration & Energetics */}
        {activeTopic === "cell" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                    Module 1: Cellular Energetics & Respiration
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Cellular respiration is the thermodynamic breakdown of glucose to generate ATP. It spans both anaerobic cytoplasm phases and highly efficient aerobic mitochondrial matrix membranes, where an electrochemical proton gradient drives rotary turbine protein structures.
                  </p>
                </div>

                {/* Vocabulary Flashcards */}
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">
                    Core Exam Vocabulary
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                      <span className="text-[10px] font-mono font-bold text-amber-300">Oxidative Phosphorylation</span>
                      <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                        Synthesis of ATP from ADP + Pi powered by dynamic electron cascade chains across inner mitochondrial cristae.
                      </p>
                    </div>
                    <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                      <span className="text-[10px] font-mono font-bold text-amber-300">Chemiosmosis</span>
                      <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                        The kinetic movement of H+ ions down their electrostatic concentration gradient across a semipermeable membrane.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Study Tips */}
                <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-slate-300 leading-relaxed">
                    <strong className="text-amber-400">Exam Cheat Mnemonic:</strong> Remember <strong className="text-white">"OIL RIG"</strong>: <strong className="text-white">O</strong>xidation <strong className="text-white">I</strong>s <strong className="text-white">L</strong>oss of electrons / protons; <strong className="text-white">R</strong>eduction <strong className="text-white">I</strong>s <strong className="text-white">G</strong>ain of electrons. Respiration <strong className="text-amber-300">oxidizes</strong> glucose, transferring hydrogen to NAD+ to build NADH.
                  </div>
                </div>
              </div>

              {/* Interactive Mitochondria Compartment Visualizer */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🧬 Tactile Mitochondria Compartments (Click areas)
                </span>
                <div className="relative border border-amber-500/20 p-1.5 rounded-full flex items-center justify-center bg-radial-gradient h-36">
                  {/* Outer loop */}
                  <div className="absolute inset-2 border-2 border-dashed border-amber-600/40 rounded-full flex items-center justify-center">
                    {/* Inner convoluted Cristae loop represented by buttons */}
                    <div className="w-28 h-20 bg-amber-950/20 rounded-full border-2 border-amber-500/70 p-1 flex flex-col items-center justify-around text-center text-[10px]">
                      <button
                        onClick={() => setActiveCompartment("matrix")}
                        className={`text-[8px] font-mono border px-1 py-0.5 rounded transition-all cursor-pointer ${
                          activeCompartment === "matrix"
                            ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                            : "bg-slate-900 text-amber-450 border-transparent"
                        }`}
                      >
                        MATRIX
                      </button>
                      <button
                        onClick={() => setActiveCompartment("cristae")}
                        className={`text-[8px] font-mono border px-1 py-0.5 rounded transition-all cursor-pointer ${
                          activeCompartment === "cristae"
                            ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                            : "bg-slate-900 text-amber-450 border-transparent"
                        }`}
                      >
                        INNER CRISTAE
                      </button>
                    </div>
                  </div>

                  {/* Cytoplasm (outside outer loop) */}
                  <div className="absolute top-1 left-2">
                    <button
                      onClick={() => setActiveCompartment("cytoplasm")}
                      className={`text-[7px] font-mono border px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                        activeCompartment === "cytoplasm"
                          ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                          : "bg-slate-900 text-slate-500 border-transparent"
                      }`}
                    >
                      CYTOPLASM (OUTSIDE)
                    </button>
                  </div>
                </div>

                {/* Compartment readout description */}
                <div className="bg-slate-900 p-2 rounded-lg text-[9px] leading-relaxed border border-amber-500/10 min-h-[48px]">
                  {activeCompartment === "cytoplasm" && (
                    <p className="text-amber-200">
                      <strong>Glycolysis Phase:</strong> Takes place in Cytoplasm. Does not require oxygen. Converts 1 hexose glucose into 2 Pyruvate molecules, yielding a net of 2 ATP and 2 NADH.
                    </p>
                  )}
                  {activeCompartment === "matrix" && (
                    <p className="text-amber-200">
                      <strong> citric Acid (Krebs) Cycle:</strong> Matrix engine. Pyruvate is oxidized to Acetyl-CoA. Rotates to strip H+ protons, generating 6 NADH, 2 FADH2, and CO2 greenhouse waste.
                    </p>
                  )}
                  {activeCompartment === "cristae" && (
                    <p className="text-amber-200">
                      <strong>Electron Transport Chain (ETC):</strong> Electron pumps strip electrons from NADH. Pushes H+ into intermembrane spacer. High gradient spills back through ATP Synthase rotor turbine.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* AI Prompts block */}
            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "cp1",
                    label: "Compare Respiration vs Photosynthesis metabolic maps",
                    prompt: "Provide an analytical review comparison chart mapping aerobic cell respiration against light reactions of photosynthesis, indicating energy efficiencies."
                  },
                  {
                    id: "cp2",
                    label: "Explain Proton Motive Force & chemiosmotic gradient",
                    prompt: "Explain how Peter Mitchell's Chemiosmotic Hypothesis explains the Proton Motive Force driving ATP Synthase in molecular biology."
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

        {/* TOPIC 2: Genetics */}
        {activeTopic === "genetics" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-purple-400 font-mono uppercase tracking-wide">
                    Module 2: Molecular Genetics & Central Dogma
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Somatic traits are driven by our genetic letters. The primary blueprint (DNA double-helix) replicated semiconservatively is read by RNA Polymerase to assemble messenger RNA. Nuclear spliceosomes excise introns, exporting mature codons to ribosomes where transfer RNA structures form custom protein chains.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-purple-300">mRNA Splicing</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Removal of non-coding introns by composite spliceosomes, soldering exon transcripts together to prepare coding blocks.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-purple-300">Anticodon pairing</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The nucleotide sequence on tRNA complementing corresponding codons of mRNA, ensuring precise amino acid mapping sequence.
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/5 border border-purple-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-purple-400">Student Memory Mnemonic:</strong> Remember <strong className="text-white">"CG"</strong> and <strong className="text-white">"AT"</strong> pairs. cytosine pairs with Guanine (<strong className="text-purple-300">3 hydrogen bonds</strong> - much stronger, requiring high heat to melt) and Adenine pairs with Thymine (<strong className="text-purple-300">2 hydrogen bonds</strong>).
                  </div>
                </div>
              </div>

              {/* Codon Matcher Interactive Simulation */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🔬 Ribosome Translation Codon Matcher
                </span>

                <div className="flex flex-col items-center bg-slate-900/40 p-2 rounded-xl border border-purple-950/40 space-y-2">
                  <div className="text-[8px] font-mono text-slate-450 uppercase">Active Ribosomal Binding Sites</div>
                  <div className="flex gap-2">
                    <div className="px-2 py-1 text-center bg-slate-950 border border-slate-800 rounded min-w-[45px]">
                      <div className="text-[7px] text-slate-500 font-mono">E Site</div>
                      <div className="text-[9px] font-bold text-slate-400">tRNA</div>
                    </div>
                    <div className="px-2 py-1 text-center bg-purple-950/20 border border-purple-500/30 rounded min-w-[45px]">
                      <div className="text-[7px] text-purple-400 font-mono">P Site</div>
                      <div className="text-[9px] font-bold text-purple-200">AUG</div>
                    </div>
                    <div className="px-2 py-1 text-center bg-slate-950 border border-slate-800 rounded min-w-[45px]">
                      <div className="text-[7px] text-slate-500 font-mono">A Site</div>
                      <div className="text-[9px] font-bold text-slate-300">{activeCodon}</div>
                    </div>
                  </div>

                  <div className="text-[8px] text-slate-400 font-mono mt-1">Select Next Codon on mRNA template:</div>
                  <div className="flex gap-1.5">
                    {["UAA", "CCG", "GUA"].map((c) => (
                      <button
                        key={c}
                        onClick={() => setActiveCodon(c)}
                        className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold border transition-all cursor-pointer ${
                          activeCodon === c
                            ? "bg-purple-900/50 border-purple-500 text-purple-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <div className="bg-slate-950 p-2 rounded text-[8px] leading-normal w-full border border-purple-950 text-slate-300">
                    {activeCodon === "UAA" && (
                      <p className="text-purple-200">
                        🛑 <strong>Codon UAA (STOP CODON):</strong> Ribosome recruits a Release Factor protein instead of an amino acid, causing the polypeptide chain to cleave and fold.
                      </p>
                    )}
                    {activeCodon === "CCG" && (
                      <p className="text-purple-200">
                        🧬 <strong>Codon CCG matches Proline:</strong> tRNA fetches Proline amino acid. Proline creates structural kinks in alpha-helix folds due to its ring shape.
                      </p>
                    )}
                    {activeCodon === "GUA" && (
                      <p className="text-purple-200">
                        ⚡ <strong>Codon GUA matches Valine:</strong> tRNA anticodon (CAU) bonds and appends Valine, a hydrophobic amino acid stored inside protein interiors.
                      </p>
                    )}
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
                    id: "gp1",
                    label: "Explain DNA replication lagging-strand processing",
                    prompt: "Detail the step-by-step role of helicase, primase, Okazaki fragments, DNA polymerase III, DNA polymerase I, and DNA ligase on the lagging strand replication. What is the orientation constraint?"
                  },
                  {
                    id: "gp2",
                    label: "Explain introns, exons & alternative mRNA splicing",
                    prompt: "Provide an overview of alternative messenger RNA (mRNA) splicing and explain how a single localized gene coding can express diverse eukaryotic protein products."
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

        {/* TOPIC 3: Human Physiology */}
        {activeTopic === "physiology" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-rose-400 font-mono uppercase tracking-wide">
                    Module 3: Human Nervous Signaling & Homeostasis
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Multicellular systems keep life unified. Actions potentials carry high-velocity signals across long axons. Under command from the central nervous system, endocrine loops adjust chemical secretions like insulin or thyroid molecules using negative feedback cycles to retain biological equilibrium (homeostasis).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-rose-300">Myelin Sheath & Nodes</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Insulating segments surrounding neuron axons, allowing electrical signals to skip between microscopic Nodes of Ranvier at massive velocity.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-rose-300">Antagonistic Hormones</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Paired molecules with opposing feedback goals, such as insulin draining glucose versus glucagon releasing glycogen stores to stabilize values.
                    </p>
                  </div>
                </div>

                <div className="bg-rose-500/5 border border-rose-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-rose-400">Exam Reminder Study tip:</strong> Active transport Na+/K+ pumps are always working. They move <strong className="text-white">three sodium ions out</strong> for every <strong className="text-white">two potassium ions in</strong> (<strong className="text-rose-300">"3 Na-out, 2 K-in"</strong>), using ATP to maintain the negative internal resting potential of -70mV.
                  </div>
                </div>
              </div>

              {/* Action Potential Wave Simulator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🫀 Click Neural Depolarization Phases
                </span>

                <div className="space-y-2">
                  {/* Mock Diagram of potential curve */}
                  <div className="h-28 bg-slate-900/55 rounded-lg border border-rose-950/50 p-2 relative flex items-end">
                    {/* The wave */}
                    <svg className="w-full h-full stroke-rose-500/70 fill-none" viewBox="0 0 100 50">
                      {/* Resting baseline */}
                      <path d="M 0,35 L 25,35 L 35,5 L 45,45 L 60,35 L 100,35" strokeWidth="1.5" />
                      {/* Interactive indicator nodes */}
                      <circle cx="20" cy="35" r="2.5" className="fill-blue-400 cursor-pointer animate-pulse" onClick={() => setActiveVoltagePhase("resting")} />
                      <circle cx="35" cy="5" r="2.5" className="fill-amber-400 cursor-pointer animate-pulse" onClick={() => setActiveVoltagePhase("depol")} />
                      <circle cx="45" cy="45" r="2.5" className="fill-purple-400 cursor-pointer animate-pulse" onClick={() => setActiveVoltagePhase("hyper")} />
                    </svg>
                    <div className="absolute top-1 left-2 text-[8px] font-mono text-slate-500">Membrane Potential (mV)</div>
                    <div className="absolute top-1 right-2 text-[8.5px] font-mono text-rose-400 bg-rose-950/20 px-1 border border-rose-500/20 rounded">
                      Phase: {activeVoltagePhase.toUpperCase()}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-2 rounded text-[8px] leading-normal border border-rose-950 text-slate-350 min-h-[48px]">
                    {activeVoltagePhase === "resting" && (
                      <p className="text-rose-200">
                        🏡 <strong>Resting Potential (-70mV):</strong> No signal traveling. Membrane leaks K+ out but keeps Na+ out. Voltage channels closed; Resting state held actively by ATP-glycolytic pumps.
                      </p>
                    )}
                    {activeVoltagePhase === "depol" && (
                      <p className="text-rose-200">
                        ⚡ <strong>Depolarization phase (+40mV):</strong> Sodium channels open up! Na+ ions flood in. Positive current leaps down axonal sheath. This is of the primary AP spike.
                      </p>
                    )}
                    {activeVoltagePhase === "hyper" && (
                      <p className="text-rose-200">
                        ❄️ <strong>Hyperpolarization / Refractory (-80mV):</strong> Voltage K+ doors stay open too long, venting excessive positive charge. Action potentials cannot go backward! Na+ doors are structurally locked.
                      </p>
                    )}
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
                    id: "pp1",
                    label: "Trace endocrine negative feedback loops (Thyroid/Insulin)",
                    prompt: "Provide an endocrine homeostasis guide explaining negative feedback loops. Utilize blood glucose control via antagonistic insulin and glucagon, and temperature regulation as detailed models."
                  },
                  {
                    id: "pp2",
                    label: "Explain chemical transmission across synaptic clefts",
                    prompt: "Detail the mechanisms of molecular synaptic transmission across the neuromuscular junction, starting on calcium channel influx to neurotransmitter release, receptor binding, and acetylcholinesterase breakdown."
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

        {/* TOPIC 4: Plant Biology */}
        {activeTopic === "plants" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-emerald-400 font-mono uppercase tracking-wide">
                    Module 4: Autotrophic Plants & Water Transport
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Plants capture solar radiation to manufacture biomass. Chloroplast thylakoid disks convert light into NADPH and ATP, driving Rubisco carbon capture in the stroma. Separately, cohesion-tension forces pull liquid up xylem tubular capillary bundles directly from root hairs to stomatal leaf pores.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-emerald-300">Xylem Capillaries</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Tracheids and vessels that transport water and inorganic minerals upwards passively via water's innate hydrogen-bond cohesive force.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-emerald-300">Rubisco Enzyme</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      The most common Earth enzyme, extracting inorganic CO2 from the atmosphere to join carbon rings during the Calvin cycle.
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-emerald-400">Exam Cram Study tip:</strong> Remember: <strong className="text-white">"Xylem is up, Phloem is all around"</strong>. Xylem flow is driven purely by passive transpiration pull (no glucose or ATP burned!). Phloem source-sink translocation uses active proton cotransports to pump sugar.
                  </div>
                </div>
              </div>

              {/* Plant Visual Mechanics Diagram */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🌱 Capillary Cohesion-Tension Visualizer
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-emerald-950 text-[10px] space-y-2 text-slate-300 font-mono">
                  <div className="flex justify-between items-center bg-slate-950 p-1.5 rounded-lg">
                    <span className="text-emerald-400 text-[9px]">1. Transpiration Pull</span>
                    <span className="text-slate-400 text-[8px]">Leaf Stomata</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-1.5 rounded-lg">
                    <span className="text-emerald-400 text-[9px]">2. Cohesion & Adhesion</span>
                    <span className="text-slate-400 text-[8px]">Xylem Columns</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950 p-1.5 rounded-lg">
                    <span className="text-emerald-400 text-[9px]">3. Osmotic Ingress</span>
                    <span className="text-slate-400 text-[8px]">Root Hairs</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-400 font-sans italic">
                    Water bonds cohesively via positive hydrogen molecules. When sun warmth evaporates vapor out of stomata, it pulls the complete xylem column up passively like a cosmic thread.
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
                    id: "pt1",
                    label: "Compare C3, C4, and CAM plant photosynthesis adaptations",
                    prompt: "Outline the anatomical and metabolic adaptive differences of standard C3 plants, C4 leaf structures, and desert CAM plants, focusing on water conservation."
                  },
                  {
                    id: "pt2",
                    label: "Explain Auxins, Gibberellins and plant tropisms",
                    prompt: "Explain how auxin distribution triggers phototropism and gravitropism inside vascular plant stems. Illustrate the acid-growth hypothesis. What is the role of expansins?"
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

        {/* TOPIC 5: Ecology */}
        {activeTopic === "ecology" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-indigo-400 font-mono uppercase tracking-wide">
                    Module 5: Ecosystem Energetics & Global Nitrification
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Ecosystems balance raw energy flow and chemical cyclic loops. Biomass cascades downwards in efficiency; only 10% of metabolic potential ascends each predator level, while 90% is spent on physical work or vents as cell exhaust heat.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-indigo-300">Biomass Decay Rules</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Thermodynamic laws dictate that energetic potential dissipates. 10% rule forces apex predators to remain relatively sparse in natural populations.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-indigo-300">Nitrifying Bacteria</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Root and soil specialists (Rhizobium) fixing unreactive atmospheric N2 gas into ammonium and nitrate ions essential for vegetal growth.
                    </p>
                  </div>
                </div>

                <div className="bg-indigo-500/5 border border-indigo-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-indigo-400">Exam-proven study tip:</strong> If an exam questions asks about energy movement: <strong className="text-white">"Energy flows passively, matter cyclically recurs."</strong> Matter can be used again, but heat energy is forever radiated to space.
                  </div>
                </div>
              </div>

              {/* Trophic Level Biomass Energy Pyramid Simulation */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🌍 Click Interactive Trophic Energy Pyramid
                </span>

                <div className="flex flex-col items-center justify-center space-y-1 bg-slate-900/30 p-2 rounded-xl">
                  {/* Pyramid steps */}
                  {[
                    { id: "tertiary", label: "Apex Predators (0.1% Energy)", style: "w-20 bg-indigo-950 text-indigo-300" },
                    { id: "secondary", label: "Carnivores / Omnivores (1%)", style: "w-28 bg-indigo-900 text-indigo-200" },
                    { id: "primary", label: "Herbivores (10% Kinetic)", style: "w-36 bg-indigo-850 text-white" },
                    { id: "producers", label: "Plants & Phytoplankton (100%)", style: "w-44 bg-indigo-500 text-slate-950 font-bold" }
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => setActiveTrophicTier(tier.id)}
                      className={`text-[8.5px] font-mono py-1 rounded text-center transition-all cursor-pointer border border-indigo-500/20 ${tier.style} ${
                        activeTrophicTier === tier.id ? "scale-[1.03] ring-1 ring-amber-400" : "opacity-80"
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}

                  <div className="text-[8px] text-slate-350 bg-slate-950 p-1.5 rounded w-full border border-indigo-950 min-h-[40px] mt-2">
                    {activeTrophicTier === "producers" && (
                      <p className="text-indigo-250">
                        🌻 <strong>Primary Producers:</strong> Convert solar light. Max energy base. High agricultural yield. Fixes Carbon into organic starches.
                      </p>
                    )}
                    {activeTrophicTier === "primary" && (
                      <p className="text-indigo-250">
                        🐄 <strong>Herbivores (10% efficiency):</strong> Eat producers. 90% wasted to metabolic heat during digestion, skeletal work and cell respiration.
                      </p>
                    )}
                    {activeTrophicTier === "secondary" && (
                      <p className="text-indigo-250">
                        🦊 <strong>Carnivores:</strong> Siphon restricted prey counts. Low biological carrying margins. Highly of ecosystem toxins buildup (bioaccumulation).
                      </p>
                    )}
                    {activeTrophicTier === "tertiary" && (
                      <p className="text-indigo-250">
                        🦅 <strong>Apex Carnivores:</strong> Scarcest group. Consumes tertiary animals. Requires massive territorial footprints.
                      </p>
                    )}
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
                    id: "et1",
                    label: "Trace biogeochemical Nitrogen Fixation pathways",
                    prompt: "Trace the biogeochemical Nitrogen Cycle. Include atmospheric nitrogen fixation by Rhizobium, nitrification into ammonium and nitrate, plant uptake, assimilation, and microbial denitrification back to gas."
                  },
                  {
                    id: "et2",
                    label: "Explain aquatic Eutrophication hypoxic collapses",
                    prompt: "Provide an overview of aquatic eutrophication, illustrating how runaway fertilizer phosphorus and nitrogen runoffs trigger lethal algae blooms, saprophytic decomposer oxygen depletion, and massive fish kills."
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

        {/* TOPIC 6: Evolution */}
        {activeTopic === "evolution" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-cyan-400 font-mono uppercase tracking-wide">
                    Module 6: Evolutionary adaptations & Genetic Drift
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Species evolve over generations when phenotypic variation receives survival bias. Beneficial allele codes amplify inside populations. Random non-adaptive drift changes traits through founder effects or devastating bottlenecks, and geographic divides split gene pools, creating isolated lineages (speciation).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-cyan-300">Hardy-Weinberg equilibrium</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      A mathematical model predicting steady allele populations under five static conditions: large size, random mating, zero selection, zero mutations, and no flow.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-855">
                    <span className="font-mono font-bold text-cyan-300">Allopatric Speciation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Lineage splintering caused by physical landscape barriers blocking cross-breeding and isolated breeding pools.
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-cyan-400">Exam Formula Tip:</strong> Hardy-Weinberg utilizes: <strong className="text-white">p + q = 1</strong> (allele frequencies) and <strong className="text-white">p² + 2pq + q² = 1</strong> (genotypes values), where p² is homozygous dominant, 2pq is heterozygous, and q² is homozygous recessive.
                  </div>
                </div>
              </div>

              {/* Selection curves display */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🦋 Phenotypic Curve Alterations
                </span>

                <div className="bg-slate-900 p-2.5 rounded-xl border border-cyan-950/40 text-[9.5px] space-y-1.5 font-sans">
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-cyan-400">
                    <strong>Stabilizing selection:</strong> Acts against tail extremes. Anchors and sharpens the population mean. (e.g. human birth weight).
                  </div>
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-purple-400">
                    <strong>Directional selection:</strong> Shifts the whole curve toward an extreme phenotype (e.g. peppered moths soot blend).
                  </div>
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-pink-400">
                    <strong>Disruptive selection:</strong> Favors both tail extremes over the middle, which can lead to rapid speciation.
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
                    id: "ev1",
                    label: "Solve sample Hardy-Weinberg genetic population math",
                    prompt: "Demonstrate a step-by-step math solution to a Hardy-Weinberg balance scenario: if 16% of a population has cystic fibrosis (recessive q² = 0.16), calculate the carrier heterozygous percentage (2pq)."
                  },
                  {
                    id: "ev2",
                    label: "Compare Allopatric vs Sympatric Speciation boundaries",
                    prompt: "Explain how allopatric speciation differs from sympatric speciation. Under what biological conditions can non-geographic sympatric speciation occur in nature?"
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
      </div>
    </div>
  );
}
