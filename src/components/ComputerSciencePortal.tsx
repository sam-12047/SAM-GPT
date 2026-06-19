import React, { useState } from "react";
import {
  Binary,
  BookOpen,
  Check,
  Copy,
  Cpu,
  Network,
  ShieldAlert,
  Sliders,
  Code,
  Terminal,
  Info,
  Brain,
  Layers,
  Activity
} from "lucide-react";

interface ComputerSciencePortalProps {
  onCopyPrompt?: (promptText: string) => void;
}

export default function ComputerSciencePortal({ onCopyPrompt }: ComputerSciencePortalProps) {
  const [activeTopic, setActiveTopic] = useState<"algorithms" | "structures" | "architecture" | "networks" | "engineering" | "ai">("algorithms");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Live Interactive State: 8-Bit Toggle Register
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 1, 0, 0, 1]); // Representing 'I' or 73 in ASCII

  const toggleBit = (index: number) => {
    const updated = [...bits];
    updated[index] = updated[index] === 1 ? 0 : 1;
    setBits(updated);
  };

  // Convert binary array to decimals
  const unsignedDecimal = bits.reduce((acc, bit, idx) => acc + bit * Math.pow(2, 7 - idx), 0);
  
  // Signed 2's Complement conversion
  const signedDecimal = bits[0] === 1 
    ? -Math.pow(2, 7) + bits.slice(1).reduce((acc, bit, idx) => acc + bit * Math.pow(2, 6 - idx), 0)
    : unsignedDecimal;

  // Hexadecimal conversions
  const hexVal = unsignedDecimal.toString(16).toUpperCase().padStart(2, "0");

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    if (onCopyPrompt) {
      onCopyPrompt(text);
    }
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  const topics = [
    { id: "algorithms", label: "⚡ Algorithms & Complexity", icon: Terminal, color: "text-amber-400" },
    { id: "structures", label: "🗄️ Core Data Structures", icon: Layers, color: "text-rose-400" },
    { id: "architecture", label: "💻 CPU & Architecture", icon: Cpu, color: "text-blue-400" },
    { id: "networks", label: "🌐 Networks & Protocols", icon: Network, color: "text-cyan-400" },
    { id: "engineering", label: "🛠️ Software & Security", icon: ShieldAlert, color: "text-emerald-400" },
    { id: "ai", label: "🧠 ML & Artificial Intelligence", icon: Brain, color: "text-purple-400" },
  ];

  return (
    <div id="computerscience-student-portal" className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-mono">
              💻 Interactive Computer Science Student Hub
            </h3>
            <p className="text-[10px] text-slate-400 leading-none mt-1">
              Analyze Algorithmic complexities, toggle binary bit registers, inspect routing trees and modern AI neural architectures.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
          COMP-SCI CURRICULUM SYLLABUS v1.0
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
                  ? "bg-slate-950 border-emerald-500/50 shadow-md shadow-emerald-500/5 text-slate-200"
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
      <div className="bg-slate-955/65 rounded-2xl border border-slate-855 p-4 space-y-4">
        
        {/* TOPIC 1: Algorithms & Complexity */}
        {activeTopic === "algorithms" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                    Module 1: Big O Time Complexity & Recurrence Relations
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Algorithmic performance dictates system utility scales. Using Big O asymptotic metrics, students catalog how CPU steps expand as data load bounds rise. This includes sorting divides, iterative matrices, and recursive tree splits.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">Worst-Case Asymptotics [O(f(n))]</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Specifies an upper physical boundary defining execution ceilings. For example, QuickSort falls into O(N²) worst-case but maintains O(N log N) averages.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">Divide-and-Conquer Recurrence</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Master Theorem formats: T(n) = aT(n/b) + f(n). Maps recursive branch scaling bounds in binary searches and heap structures.
                    </p>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-amber-400">Exam Reminder Tip:</strong> Adding items to standard HashTables achieves instantaneous <strong className="text-white">O(1) average time</strong>. However, hash collision bottlenecks can degrade this search performance to <strong className="text-white">O(N) linear time</strong>.
                  </div>
                </div>
              </div>

              {/* Comparative Big O Index Chart */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  ⚡ Asymptotic growth comparison classes
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-amber-950/45 text-[10px] space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>O(1) - Constant</span>
                    <span className="text-emerald-400 font-bold">Excellent</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>O(log N) - Logarithmic</span>
                    <span className="text-teal-400 font-bold">Great</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>O(N) - Linear</span>
                    <span className="text-yellow-400 font-bold">Fair</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>O(N log N) - Log-Linear</span>
                    <span className="text-amber-400 font-bold">Heuristic</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>O(N²) - Quadratic</span>
                    <span className="text-red-400 font-bold">Poor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Prompt Actions */}
            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "cs1",
                    label: "Solve Master Theorem recurrence proofs",
                    prompt: "Provide a detailed step-by-step example solving three general recurrence cases of the Master Theorem (e.g. T(n) = 2T(n/2) + n) showing mathematical bounds."
                  },
                  {
                    id: "cs2",
                    label: "Compare Red-Black trees vs AVL tree balancing",
                    prompt: "Detail differences between self-balancing Binary Search Trees, specifically contrasting AVL Tree strict depth balancing against Red-Black Tree rotation rules with graphics."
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

        {/* TOPIC 2: Data Structures */}
        {activeTopic === "structures" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-rose-400 font-mono uppercase tracking-wide">
                    Module 2: Memory Layouts, Pointer Graphs & Collections
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Data Structures structure spatial variables inside physical ram registers. This details sequential arrays, node-linked pointers, LIFO/FIFO linear queues, tree hierarchies, and cyclic graphs holding node networks.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-rose-300">Continuous Block vs Graphs</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Arrays benefit from O(1) mathematical index jumps. Linked-lists leverage instant node deletions but mandate O(N) traversal lookups.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-rose-300">Hash Collisions Solutions</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Deals with identical key slots using Separate Chaining (node link sequences) or Open Addressing (probing next free slot offsets).
                    </p>
                  </div>
                </div>

                <div className="bg-rose-500/5 border border-rose-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-rose-400">Data Selection Guideline:</strong> Choose <strong className="text-white">Stacks (LIFO)</strong> for parsing nested code syntaxes or dfs recursive tracking. Choose <strong className="text-white">Queues (FIFO)</strong> to manage thread scheduling or breadth-first traversals recursively.
                  </div>
                </div>
              </div>

              {/* Data Structures Cheat Sheet panel */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🗄️ Core ADT Complexity Index
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-rose-950/40 text-[9px] space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Array (Read Index)</span>
                    <span className="text-emerald-400 font-bold">O(1)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>BST Insertion (Balanced)</span>
                    <span className="text-teal-400 font-bold">O(log N)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Stack Push/Pop</span>
                    <span className="text-emerald-400 font-bold">O(1)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Graph BFS/DFS Search</span>
                    <span className="text-yellow-400 font-bold">O(V + E)</span>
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
                    id: "cs_ds1",
                    label: "Build an Adjancency List Graph representation in Python",
                    prompt: "Write a fully documented generic Graph library in Python representing nodes using an Adjacency List. Implement an iterative DFS function tracking visited states."
                  },
                  {
                    id: "cs_ds2",
                    label: "Compare Hash Map Collision resolution mechanisms",
                    prompt: "Trace hash map insertion profiles mathematically. Compare chained buckets against linear probing, hash values density, and typical load-factor resize benchmarks."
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

        {/* TOPIC 3: Computer Architecture */}
        {activeTopic === "architecture" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-12 space-y-3">
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-4">
                  <div className="space-y-1 text-center max-w-2xl mx-auto">
                    <h4 className="text-[12px] font-bold text-blue-400 font-mono uppercase tracking-wide">
                      Module 3: CPU Execution, Bus Latency & Bit-Registers
                    </h4>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      Silicon architecture operates exclusively on binary signals (high vs low voltage states). CPU control lines step through the Fetch-Decode-Execute assembly coordinate loops, using cache memories (L1, L2) to buffer bus latency bottlenecks.
                    </p>
                  </div>

                  {/* 8-Bit Assembly Register Binary Calculator */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4 max-w-xl mx-auto">
                    <div className="text-center">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                        🎛️ Interactive Register: Click Bits to Alter State
                      </span>
                    </div>

                    {/* Binary buttons box */}
                    <div className="flex justify-between gap-1.5 max-w-sm mx-auto">
                      {bits.map((b, idx) => (
                        <div key={idx} className="flex flex-col items-center space-y-1">
                          <span className="text-[8px] font-mono text-slate-500">2^{7 - idx}</span>
                          <button
                            onClick={() => toggleBit(idx)}
                            className={`w-8 h-10 rounded-lg flex items-center justify-center font-mono font-bold text-xs border transition-all cursor-pointer ${
                              b === 1
                                ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/10 scale-105"
                                : "bg-slate-900 border-slate-800 text-slate-400"
                            }`}
                          >
                            {b}
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Translations output metrics */}
                    <div className="grid grid-cols-3 gap-2.5 pt-2 text-center font-mono border-t border-slate-850">
                      <div className="bg-slate-900/60 p-2 rounded border border-slate-800">
                        <span className="text-[8px] text-slate-500 block">UNSIGNED INT</span>
                        <strong className="text-emerald-400 text-sm">{unsignedDecimal}</strong>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded border border-slate-800">
                        <span className="text-[8px] text-slate-500 block">SIGNED 2'S COMP</span>
                        <strong className="text-blue-400 text-sm">{signedDecimal}</strong>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded border border-slate-800">
                        <span className="text-[8px] text-slate-500 block">HEXADECIMAL</span>
                        <strong className="text-purple-400 text-sm">0x{hexVal}</strong>
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-[9px] text-slate-400 font-sans leading-relaxed">
                        ASCII Translation value: <strong className="text-yellow-400 font-mono text-xs">{String.fromCharCode(unsignedDecimal) || "N/A (Control)"}</strong>
                      </p>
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
                    id: "cs_ar1",
                    label: "Explain Two's Complement math underflows",
                    prompt: "Explain how Two's Complement arithmetic simplifies CPU hardware subtraction by treating sign bits as negative place values. Highlight arithmetic underflows."
                  },
                  {
                    id: "cs_ar2",
                    label: "Trace CPU instructions Cache hierarchy levels",
                    prompt: "Detail the layout of a modern multi-core CPU cache hierarchy. Explain core spatial and temporal reference localizations that avoid RAM bus latency trips."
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

        {/* TOPIC 4: Networks & Protocols */}
        {activeTopic === "networks" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-cyan-400 font-mono uppercase tracking-wide">
                    Module 4: OSI Reference Layer, Packets & Handshakes
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Networking connects distributed systems over wired/wireless signals. Packets are partitioned, checked, and routed via standardized layered interfaces (OSI Model), and synchronized using strict three-way handshakes (SYN, SYN-ACK, ACK).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">TCP Handshake Syn-Ack</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Ensures reliability: Host sends SYN. Target returns SYN-ACK. Host sends ACK to initiate stable session channels.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">IP Routing Subnet Masks</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Prefix bits divide networks: CIDR notations (like /24) mask addresses defining localized gateways and network node ranges.
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-cyan-400">Layer Separation:</strong> Router systems reside on <strong className="text-white">OSI Layer 3 (Network)</strong> managing IP routes. Switches reside on <strong className="text-white">OSI Layer 2 (Data Link)</strong> forwarding hardware MAC addresses on subnets.
                  </div>
                </div>
              </div>

              {/* OSI Reference Model checklist */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🌐 OSI 7-Layer Protocol Map
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-cyan-950/40 text-[9px] space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>L7: Application</span>
                    <span className="text-cyan-400 font-bold">HTTP(S), DNS</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>L4: Transport</span>
                    <span className="text-cyan-400 font-bold">TCP, UDP</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>L3: Network</span>
                    <span className="text-cyan-400 font-bold">IPv4, IPv6, ICMP</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>L2: Data Link</span>
                    <span className="text-cyan-405 text-cyan-400 font-bold">Ethernet, MAC</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded text-slate-500">
                    <span>L1: Physical</span>
                    <span>Fiber, Copper</span>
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
                    id: "cs_nt1",
                    label: "Explain DNS query resolution pathways",
                    prompt: "Detail how recursive DNS resolver structures search root domain zones, TLD name-servers, and authoritative name-servers to translate client domain strings."
                  },
                  {
                    id: "cs_nt2",
                    label: "Calculate IPv4 Classless CIDR Subnets",
                    prompt: "Provide a detailed calculation tutorial: Divide 192.168.1.0/24 into exactly 4 subnets. Write down the host ranges, broadcast addresses, and masks."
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

        {/* TOPIC 5: Software & Security */}
        {activeTopic === "engineering" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-emerald-400 font-mono uppercase tracking-wide">
                    Module 5: SOLID Principles, Crypto & Threat Vectors
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Software engineering applies structural rules of maintainability (SOLID, design architectures). Alongside, cyber defense blocks software threats (SQL Injections, Cross-Site Scripting) using advanced asymmetric cryptography.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">Asymmetric RSA Encryption</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Uses mathematically linked keys: Public Key encrypts target variables; private Key decrypts them, backed by prime factorization thresholds.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">SOLID Design Metrics</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Five OOP design tenets prioritizing modular decoupling. For example, Single Responsibility means any class possesses exactly 1 reason to change.
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-emerald-400">Security Rule of Thumb:</strong> Protect SQL terminals with <strong className="text-white">Parameterized Queries</strong> rather than raw, concatenated strings to neutralize structural SQL injections.
                  </div>
                </div>
              </div>

              {/* Cryptography key overview */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🛠️ Cryptography Scheme Contrast
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-emerald-950/40 text-[9.5px] space-y-1.5 font-sans text-slate-300">
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-emerald-500">
                    <strong>Symmetric (AES):</strong> Single mutual key handles encryption and decryption. Extremely fast, but requires secure key exchange bounds.
                  </div>
                  <div className="p-1 rounded bg-slate-950 border-l-2 border-cyan-500">
                    <strong>Asymmetric (RSA/ECC):</strong> Separate Public/Private keypairs. Secure key routing, but higher computational overhead.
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
                    id: "cs_se1",
                    label: "Explain all five SOLID OOP principles in depth",
                    prompt: "Detail each of the SOLID principles of Object-Oriented design with practical TypeScript code refactoring examples showing coupled to decoupled paths."
                  },
                  {
                    id: "cs_se2",
                    label: "Formulate RSA mathematical key compilation",
                    prompt: "Provide step-by-step math tracing of the RSA algorithm generating key pairs from two prime numbers: p=61 and q=53 using Euler totient calculations."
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

        {/* TOPIC 6: Machine Learning */}
        {activeTopic === "ai" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-purple-400 font-mono uppercase tracking-wide">
                    Module 6: Artificial Neurons, Backpropagation & Weights
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Modern AI systems match brain behaviors using large layer networks of simulated artificial neurons (neural networks). Weight variables are iteratively adjusted using partial calculus derivatives (gradient descent) to minimize error boundaries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">Gradient Descent Optimizer</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Adjusts variable matrices backward along negative steep curves to reach optimal global error minimas: θ_new = θ - α · ∇J(θ).
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">Active Node Functions</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Ensures non-linear modeling capacity. Features bounds of Sigmoid formulas mapping coordinates between 0-1, or simple ReLUs: f(x) = max(0, x).
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/5 border border-purple-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Brain className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-purple-400">Backpropagation chain:</strong> Neurons learn from errors in forward-runs by using the <strong className="text-white">Calculus Chain Rule</strong> to propagate derivative gradients backward, updating structural weights.
                  </div>
                </div>
              </div>

              {/* Neural network configuration overview */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🧠 Feedforward Layer Structure
                </span>
                <div className="bg-slate-900 p-2 text-[9.5px] rounded-xl border border-purple-955/40 space-y-1.5 font-mono text-slate-350">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Input node features</span>
                    <span className="text-purple-400">X₁, X₂, ... X_D</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Weight multiplier bias</span>
                    <span className="text-purple-400">W₁·X₁ + b</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Non-linear output map</span>
                    <span className="text-purple-400">Activation(z)</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-450 font-sans italic mt-1">
                    Multi-layer stacked structures are called deep architectures. The attention mechanism drives transformer models behind LLMs.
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
                    id: "cs_ml1",
                    label: "Derive Backpropagation Calculus chain derivatives",
                    prompt: "Detail partial derivative formulas tracking Backpropagation through a single artificial neuron feed-forward step using squared error cost mappings."
                  },
                  {
                    id: "cs_ml2",
                    label: "Explain Transformer Attention mechanisms conceptually",
                    prompt: "Explain how self-attention works conceptually. Map Query, Key, and Value vectors to retrieve localized contexts dynamically in real-time."
                  }
                ].map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleCopy(b.id, b.prompt)}
                    className="flex items-center justify-between p-2 rounded-xl text-[10px] text-left text-slate-300 bg-slate-900 border border-slate-850 hover:bg-slate-850 hover:border-purple-500/20 transition-all cursor-pointer"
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

      </div>
    </div>
  );
}
