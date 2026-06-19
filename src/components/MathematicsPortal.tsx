import React, { useState } from "react";
import {
  Binary,
  BookOpen,
  Check,
  Copy,
  LineChart,
  Grid3X3,
  Percent,
  Compass,
  Sigma,
  Info,
  TrendingUp,
  Triangle,
  Layers
} from "lucide-react";

interface MathematicsPortalProps {
  onCopyPrompt?: (promptText: string) => void;
}

export default function MathematicsPortal({ onCopyPrompt }: MathematicsPortalProps) {
  const [activeTopic, setActiveTopic] = useState<"algebra" | "calculus" | "geometry" | "stats" | "linear" | "discrete">("algebra");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Interactive states
  // 1) Quadratic solver roots selector (ax^2 + bx + c)
  const [coeffA, setCoeffA] = useState<number>(1);
  const [coeffB, setCoeffB] = useState<number>(-5);
  const [coeffC, setCoeffC] = useState<number>(6);

  // 2) Combinatorics inputs (nCr, nPr)
  const [nVal, setNVal] = useState<number>(5);
  const [rVal, setRVal] = useState<number>(2);

  // 3) Calculus rate tangent visualizer slider
  const [xPos, setXPos] = useState<number>(2);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    if (onCopyPrompt) {
      onCopyPrompt(text);
    }
    setTimeout(() => setCopiedPromptId(null), 2500);
  };

  // Calculations for dynamic segments
  // Algebra: Roots of ax^2 + bx + c = 0
  const discriminant = coeffB * coeffB - 4 * coeffA * coeffC;
  let quadraticResult = "";
  if (coeffA === 0) {
    quadraticResult = "Linear system Root: x = " + (-coeffC / coeffB).toFixed(2);
  } else if (discriminant > 0) {
    const r1 = (-coeffB + Math.sqrt(discriminant)) / (2 * coeffA);
    const r2 = (-coeffB - Math.sqrt(discriminant)) / (2 * coeffA);
    quadraticResult = `Two Real Roots: x₁ = ${r1.toFixed(2)}, x₂ = ${r2.toFixed(2)}`;
  } else if (discriminant === 0) {
    const r = -coeffB / (2 * coeffA);
    quadraticResult = `Double Root: x = ${r.toFixed(2)}`;
  } else {
    const realPart = -coeffB / (2 * coeffA);
    const imagPart = Math.sqrt(-discriminant) / (2 * coeffA);
    quadraticResult = `Complex Roots: x = ${realPart.toFixed(2)} ± ${imagPart.toFixed(2)}i`;
  }

  // Combinatorics
  const factorial = (num: number): number => {
    if (num <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= num; i++) result *= i;
    return result;
  };

  const combN = Math.max(1, Math.min(15, nVal));
  const combR = Math.max(0, Math.min(combN, rVal));

  const permutations = factorial(combN) / factorial(combN - combR);
  const combinations = permutations / factorial(combR);

  // Calculus: f(x) = x^2, derivative f'(x) = 2x. Tangent line at xPos: y = 2*xPos * (x - xPos) + xPos^2
  const fVal = xPos * xPos;
  const dfVal = 2 * xPos;

  const topics = [
    { id: "algebra", label: "📐 Algebra & Functions", icon: Binary, color: "text-amber-400" },
    { id: "calculus", label: "📈 Calculus & Limits", icon: Sigma, color: "text-rose-450 text-red-400" },
    { id: "geometry", label: "🔺 Geometry & Trigonometry", icon: Triangle, color: "text-blue-400" },
    { id: "stats", label: "📊 Probability & Statistics", icon: LineChart, color: "text-emerald-400" },
    { id: "linear", label: "🧮 Linear Algebra & Matrices", icon: Grid3X3, color: "text-cyan-400" },
    { id: "discrete", label: "🔗 Discrete Math & Logic", icon: Layers, color: "text-purple-400" },
  ];

  return (
    <div id="mathematics-student-portal" className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
      {/* Target Title metadata block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
        <div className="flex items-center gap-2">
          <Binary className="w-5 h-5 text-indigo-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-mono">
              📐 Interactive Mathematics Student Hub
            </h3>
            <p className="text-[10px] text-slate-400 leading-none mt-1">
              Select core mathematical disciplines to interact with reactive formulas, visual graphs, and exam study questions.
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 px-2 py-0.5 rounded-full font-bold">
          MATH CURRICULUM SYLLABUS v6.0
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
      <div className="bg-slate-950/60 rounded-2xl border border-slate-855 p-4 space-y-4">
        
        {/* TOPIC 1: Algebra & Functions */}
        {activeTopic === "algebra" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-amber-400 font-mono uppercase tracking-wide">
                    Module 1: Polynomials, Logarithmic Scales & Roots
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Algebra forms the backbone of descriptive equations. This tracks functional behaviors across logarithmic scaling, the Fundamental Theorem of Algebra (proving degree n polynomials yield exactly n complex roots), and rational division limits.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">Logarithmic Identities</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Powers translate to linear multipliers inside log spaces: log_b(x^k) = k * log_b(x), simplifying recursive exponential growths.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-amber-300">Binomial Expansion Theorem</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Determines expanded coefficients using combinations: (a + b)^n = Σ (nCr * a^(n-k) * b^k) mapped onto Pascal's Triangle.
                    </p>
                  </div>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-amber-400">Essential Exam Hint:</strong> When analyzing exponential systems, remember that taking the natural log (<strong className="text-white">ln</strong>) of both sides allows you to isolate variables trapped in exponential powers, because ln(e^u) = u.
                  </div>
                </div>
              </div>

              {/* Quadratic roots calculator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  📐 Quadratic Equation Roots Solver
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-amber-950/20 text-[10px]">
                  <div className="text-[8px] font-mono text-slate-455 text-slate-400 uppercase tracking-widest text-center">
                    Equation: {coeffA}x² + ({coeffB})x + ({coeffC}) = 0
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-1.5">
                    <div>
                      <span className="text-[8px] text-slate-500 block">Coeff a</span>
                      <input
                        type="number"
                        value={coeffA}
                        onChange={(e) => setCoeffA(parseFloat(e.target.value) || 0)}
                        className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono rounded p-1 text-center"
                      />
                    </div>
                    <div>
                      <span className="text-[8px] text-slate-500 block">Coeff b</span>
                      <input
                        type="number"
                        value={coeffB}
                        onChange={(e) => setCoeffB(parseFloat(e.target.value) || 0)}
                        className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono rounded p-1 text-center"
                      />
                    </div>
                    <div>
                      <span className="text-[8px] text-slate-500 block">Coeff c</span>
                      <input
                        type="number"
                        value={coeffC}
                        onChange={(e) => setCoeffC(parseFloat(e.target.value) || 0)}
                        className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono rounded p-1 text-center"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-955 p-2 rounded border border-slate-800 text-center font-mono mt-1 pt-1.5 border-t border-slate-805">
                    <span className="text-[8.5px] text-slate-500 block">DISCRIMINANT (b² - 4ac) = <strong className="text-amber-300">{discriminant}</strong></span>
                    <p className="text-amber-400 text-[10.5px] font-bold mt-1">
                      {quadraticResult}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prompt triggers */}
            <div className="space-y-1.5 pt-2 border-t border-slate-850">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Student Prompt Triggers (Click to Load & Send to Assistant)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    id: "ma1",
                    label: "Explain the Fundamental Theorem of Algebra",
                    prompt: "Provide a detailed math exploration of the Fundamental Theorem of Algebra. Explain how the complex plane ensures that degrees match equation solution counts."
                  },
                  {
                    id: "ma2",
                    label: "Prove exponential logarithmic inverse limits",
                    prompt: "Show step-by-step mathematical proofs demonstrating why logarithms and exponential equations act as perfectly symmetric inverses, with graphics on translation metrics."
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

        {/* TOPIC 2: Calculus */}
        {activeTopic === "calculus" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-red-400 font-mono uppercase tracking-wide">
                    Module 2: Limits, Instantaneous Rates & Riemann Integrals
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Calculus is the study of continuous change. Starting from the limiting quotients defining instant slope values (derivatives), it converges at the Fundamental Theorem of Calculus linking slope derivations to the cumulative areas under curves (integrals).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-red-300">The Power & Chain Rules</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Power derivation reads d/dx(xⁿ) = n·xⁿ⁻¹. Composite functions require the Chain Rule step: d/dx(f(g(x))) = f'(g(x)) · g'(x).
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-red-300">The Derivative Definition</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Slope is found via localized difference limits: f'(x) = lim (h→0) [f(x+h) - f(x)] / h, solving infinitesimal tangent lines.
                    </p>
                  </div>
                </div>

                <div className="bg-red-500/5 border border-red-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-red-400">Fundamental Theorem of Calculus:</strong> The definite integral of f(x) from a to b is evaluated easily by finding an antiderivative F(x): ∫(a to b) f(x) dx = F(b) - F(a).
                  </div>
                </div>
              </div>

              {/* Derivative Rate Slope Solver */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  📈 Tangent Slope Simulator: f(x) = x²
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-red-955/20 text-[10px]">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>Evaluation point (x):</span>
                      <span className="text-red-300 font-bold">x = {xPos}</span>
                    </div>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      step="0.5"
                      value={xPos}
                      onChange={(e) => setXPos(parseFloat(e.target.value))}
                      className="w-full accent-red-500 h-1 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="bg-slate-955 p-2 rounded border border-slate-800 text-center font-mono mt-1 text-[9px] space-y-1">
                    <div className="flex justify-between">
                      <span>Value of f({xPos}) = x²</span>
                      <strong className="text-red-400">{fVal.toFixed(2)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Derivative f'({xPos}) = 2x</span>
                      <strong className="text-red-400">Slope = {dfVal.toFixed(2)}</strong>
                    </div>
                    <div className="flex justify-between border-t border-slate-800 pt-1 mt-1 text-slate-400">
                      <span>Tangent equation</span>
                      <span className="text-white">y = {dfVal.toFixed(1)}x + { (fVal - dfVal * xPos).toFixed(1) }</span>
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
                    id: "mc_cal1",
                    label: "Prove Integration by Parts step-by-step",
                    prompt: "Derive and mathematically demonstrate the integration by parts rule: ∫ u dv = uv - ∫ v du, starting from the Product Rule of expansion."
                  },
                  {
                    id: "mc_cal2",
                    label: "Explain Taylor Series approximations of curves",
                    prompt: "Detail how Taylor and Maclaurin infinite series allow scientists to model transcendental functions such as sin(x) and e^x as convergent polynomial sums."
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

        {/* TOPIC 3: Geometry & Trigonometry */}
        {activeTopic === "geometry" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-blue-400 font-mono uppercase tracking-wide">
                    Module 3: Trigonometric Coordinates & Sine/Cosine Laws
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Trigonometry defines mathematical relationships between triangle side angles and perimeter coordinates. Expanding outside simple right triangles, the laws of Cosines and Sines describe non-orthogonal geometric boundaries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-blue-300">Pythagorean Identity</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      For any angle θ, mapping values on the unit circle yields: sin²(θ) + cos²(θ) = 1, ensuring standard circular balances.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-blue-300">The Law of Cosines</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Adjusts Pythagoras for arbitrary angles: c² = a² + b² - 2ab·cos(C). Crucial for vector magnitudes.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-500/5 border border-blue-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Triangle className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-blue-400">Radian Scaling:</strong> Radian angle measurement maps arc length limits over radius sweeps. A complete 360° circle maps precisely to <strong className="text-white">2π radians</strong>.
                  </div>
                </div>
              </div>

              {/* Unit Circle Angles list */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  📐 Cartesian Unit Circle Metrics
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-blue-950 text-[10px] space-y-2 text-slate-300 font-mono">
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Angle: 30° (π/6)</span>
                    <span className="text-blue-400">cos = √3/2, sin = 1/2</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Angle: 45° (π/4)</span>
                    <span className="text-blue-400">cos = √2/2, sin = √2/2</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-955 p-1 rounded">
                    <span>Angle: 60° (π/3)</span>
                    <span className="text-blue-400">cos = 1/2, sin = √3/2</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-400 font-sans italic mt-1">
                    Unit circle models allow students to seamlessly convert trigonometric equations into coordinates over periodic waves.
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
                    id: "mg1",
                    label: "Derive double-angle trigonometric identities",
                    prompt: "Explain how Euler's Formula (e^iθ = cosθ + i_sinθ) allows mathematicians to effortlessly derive sine and cosine double-angle formulas."
                  },
                  {
                    id: "mg2",
                    label: "Explain spherical trigonometry celestial mechanics",
                    prompt: "Detail how spherical geometry equations change when triangles are placed on sphere surfaces, mapping how sum of angles exceeds 180 degrees."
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

        {/* TOPIC 4: Probability & Stats */}
        {activeTopic === "stats" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-emerald-400 font-mono uppercase tracking-wide">
                    Module 4: Probability Combinatorics & Central Limits
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Statistics builds logical conclusions from chaotic observation sets. Anchored on the Central Limit Theorem (proving independent data sums shape beautiful bell curves), it guides combinatorics and hypothesis tests.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">Bayes' Probability Theorem</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Calculates conditional chances given prior indicators: P(A|B) = [P(B|A) · P(A)] / P(B), crucial for diagnostic accuracies.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-emerald-300">Variance & Standard Deviation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Stat measures dispersion from average values: σ = sqrt( Σ(x_i - μ)² / N ). Spans confidence ranges.
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-500/5 border border-emerald-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-emerald-400">Normal Bell Curve Ratios:</strong> Standard Gaussian distributions hold predictable spaces: <strong className="text-white">68%</strong> of data drops within ±1σ deviation, and <strong className="text-white">95%</strong> falls within ±2σ deviation thresholds.
                  </div>
                </div>
              </div>

              {/* Combinatorics Calculator */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-3">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  📊 Combinatorics: Permutations & Combinations
                </span>

                <div className="p-2.5 bg-slate-900/40 rounded-xl space-y-2 border border-emerald-955/20 text-[10px]">
                  <div className="grid grid-cols-2 gap-2 text-center pb-1">
                    <div>
                      <span className="text-[8.5px] font-mono text-slate-400 block pb-1">Total Set Items (n)</span>
                      <input
                        type="number"
                        min="1"
                        max="15"
                        value={nVal}
                        onChange={(e) => setNVal(parseInt(e.target.value) || 1)}
                        className="w-full bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-mono rounded p-1 text-center font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[8.5px] font-mono text-slate-400 block pb-1">Chosen Items (r)</span>
                      <input
                        type="number"
                        min="0"
                        max={nVal}
                        value={rVal}
                        onChange={(e) => setRVal(parseInt(e.target.value) || 0)}
                        className="w-full bg-slate-950 border border-slate-800 text-emerald-400 text-xs font-mono rounded p-1 text-center font-bold"
                      />
                    </div>
                  </div>

                  {/* Comb calculus results */}
                  <div className="bg-slate-955 p-1.5 rounded border border-slate-800 text-center font-mono text-[9px] space-y-1.5 border-t border-slate-805 pt-2">
                    <div className="flex justify-between">
                      <span>Permutations nPr (Order matters)</span>
                      <strong className="text-emerald-400">{permutations}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Combinations nCr (Order bypass)</span>
                      <strong className="text-emerald-400">{combinations}</strong>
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
                    id: "ch_st1",
                    label: "Explain the Central Limit Theorem math proof",
                    prompt: "Provide an intuitive statistical analysis proving the Central Limit Theorem. Why do sum averages of completely arbitrary random variables always converge into beautiful Gaussian curves?"
                  },
                  {
                    id: "ch_st2",
                    label: "Solve a Bayes' Theorem clinical diagnostic example",
                    prompt: "Detail a rigorous walkthrough of Bayes' Theorem: If a rare health condition affects 1% of citizens, and a clinical test is 99% accurate, calculate the probability of actually holding the condition given a positive test result."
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

        {/* TOPIC 5: Linear Algebra */}
        {activeTopic === "linear" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-cyan-400 font-mono uppercase tracking-wide">
                    Module 5: Systems of Equations, Determinants & Eigenvectors
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Linear Algebra models spatial transformations across multi-dimensional vector systems. It tracks multi-variable systems (Gaussian row reductions), structural scalability factors (determinants), and invariant stretch directions (eigenvectors).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Determinant meaning (Det A)</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Measures spatial scaling factor: det(A) reflects how vector grids expand/squish. A zero determinant indicates overlapping, dependent lines with zero inverse.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-cyan-300">Eigenvalue Equation</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Identifies invariant stretch factors: A·v = λ·v, where vector direction (v) is preserved, stretching exclusively by scale factor λ.
                    </p>
                  </div>
                </div>

                <div className="bg-cyan-500/5 border border-cyan-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-cyan-400">Dot vs Cross Vectors:</strong> The dot product (u·v) produces a single scalar representing parallel projections; the cross product (u x v) yields a unique perpendicular vector matching perpendicular space.
                  </div>
                </div>
              </div>

              {/* 2x2 Matrix Determinant card */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🧮 Interactive 2x2 Matrix Solver
                </span>
                <div className="bg-slate-900 p-3 rounded-xl border border-cyan-950 text-[10px] space-y-2 text-slate-300 font-mono">
                  <div className="text-[8.5px] text-slate-400 text-center mb-1 uppercase text-slate-500">Matrix A representation</div>
                  <div className="grid grid-cols-2 gap-2 border border-slate-800 p-2 rounded bg-slate-955 text-center font-bold text-cyan-300 text-xs">
                    <div>[ 3 ]</div>
                    <div>[ 1 ]</div>
                    <div>[ 2 ]</div>
                    <div>[ 4 ]</div>
                  </div>
                  <div className="text-center font-mono text-[9px] pt-1 border-t border-slate-800">
                    <span>Determinant: AD - BC = (3*4) - (1*2) = <strong className="text-white">10</strong></span>
                    <p className="text-[8px] text-slate-400 font-sans italic mt-1 leading-normal">
                      Grid transforms scale bounding areas by exactly 10x. Since det ≠ 0, this matrix holds a valid inverse.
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
                    id: "ch_la1",
                    label: "Derive Eigenvalues of a 2x2 Matrix system",
                    prompt: "Demonstrate step-by-step how to find eigenvalues and corresponding eigenvectors of a 2x2 matrix using the characteristic equation det(A - λI) = 0."
                  },
                  {
                    id: "ch_la2",
                    label: "Explain Singular Value Decomposition (SVD) meaning",
                    prompt: "Explain Singular Value Decomposition (SVD) conceptually for machine learning. How does SVD split any real matrices into rotation and scale components?"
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

        {/* TOPIC 6: Discrete Mathematics */}
        {activeTopic === "discrete" && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-7 space-y-3">
                <div className="space-y-1">
                  <h4 className="text-[12px] font-bold text-purple-400 font-mono uppercase tracking-wide">
                    Module 6: Set Theory, Truth Tables & Graph Algorithms
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Discrete mathematics targets separate, countable nodes. Crucial for computer logic, it features set relationships (Venn boundaries), boolean logical flows, and graph traversals (Dijkstra or prime paths).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">De Morgan's Logical Laws</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Negated operations shift boundaries: ¬(A ∧ B) ≡ ¬A ∨ ¬B, and ¬(A ∨ B) ≡ ¬A ∧ ¬B. Dictates dynamic gating.
                    </p>
                  </div>
                  <div className="bg-slate-900/55 p-2 rounded-lg border border-slate-850">
                    <span className="font-mono font-bold text-purple-300">P vs NP Complexity</span>
                    <p className="text-[9px] text-slate-400 leading-tight mt-0.5">
                      Asks if problems with easy polynomial verification limits (NP) also hold easy polynomial solution limits (P).
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/5 border border-purple-500/20 p-2.5 rounded-xl flex items-start gap-2 text-[10px]">
                  <Layers className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="text-slate-200 leading-relaxed">
                    <strong className="text-purple-400">Euler Graph Identity:</strong> For any simple connected planar vertex map, the spatial relationship of vertices (V), edges (E), and separate face areas (F) always sums exactly to: <strong className="text-white">V - E + F = 2</strong>.
                  </div>
                </div>
              </div>

              {/* Boolean Gating truth cards */}
              <div className="lg:col-span-5 bg-slate-950 p-3 rounded-xl border border-slate-850 space-y-2.5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block text-center">
                  🔗 Logical Implication Truth Map: P → Q
                </span>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-purple-950/40 text-[9.5px] space-y-1.5 font-mono text-slate-300">
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>True → True</span>
                    <span className="text-purple-400 font-bold">Implication: TRUE</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>True → False</span>
                    <span className="text-red-400 font-bold">Implication: FALSE</span>
                  </div>
                  <div className="flex justify-between bg-slate-955 p-1 rounded">
                    <span>False → True</span>
                    <span className="text-purple-400 font-bold">Implication: TRUE</span>
                  </div>
                  <p className="text-[8.5px] leading-normal text-slate-450 font-sans italic">
                    Note: A false antecedent vacuously guarantees truth of the final result for programmers! Called "vacuous truth".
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
                    id: "ch_dm1",
                    label: "Explain Mathemtical Induction proofs logically",
                    prompt: "Detail the structural methodology of proof by Mathematical Induction, mapping both base verification steps and inductive chain extensions."
                  },
                  {
                    id: "ch_dm2",
                    label: "Trace Dijkstra's shortest path map algorithm",
                    prompt: "Explain how Dijkstra's algorithm uses weighted cost arrays and priority queues to efficiently track the absolute shortest path between two network nodes."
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
