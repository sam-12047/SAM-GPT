/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  Sparkles,
  Mic,
  Send,
  Paperclip,
  Image as ImageIcon,
  Database,
  Newspaper,
  Menu,
  Plus,
  Compass,
  FileText,
  Volume2,
  VolumeX,
  X,
  User,
  ExternalLink,
  MessageSquare,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  Loader2,
  Download,
  Video,
  Terminal,
} from "lucide-react";
import Sidebar from "./components/Sidebar";
import PreviewWorkspace from "./components/PreviewWorkspace";
import { ChatSession, Message, NewsItem, AnalysisResult } from "./types";

// Setup Speech Recognition cross-browser wrapper
const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
let recognition: any = null;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";
}

// Detect the dominant language of a given text to dynamically pick matching TTS voices and accents
const detectLanguage = (text: string): string => {
  if (!text) return "en";
  const cleanText = text.trim();
  const lower = cleanText.toLowerCase();

  // 1. Arabic / Persian / Urdu script check
  if (/[\u0600-\u06FF]/.test(cleanText)) {
    const urduSpecificPatterns = /[\u067E\u0686\u0688\u0691\u06A9\u06AF\u06BA\u06BE\u06C1\u06D2]|(\b(ہے|ہیں|تھا|تھی|تھے|میں|سے|نے|کو|کا|کی|کے|اور|کر|کیا|پر|یہ|وہ|تو|ہو|گا|gi|ge|ga|گی|گے)\b)/;
    if (urduSpecificPatterns.test(cleanText)) {
      return "ur_script";
    }
    return "ar";
  }

  // 2. Hindi (Devanagari script)
  if (/[\u0900-\u097F]/.test(cleanText)) {
    return "hi_script";
  }

  // 3. Chinese
  if (/[\u4e00-\u9fa5]/.test(cleanText)) {
    return "zh";
  }

  // 4. Japanese
  if (/[\u3040-\u309F\u30A0-\u30FF\uFF00-\uFFEF]/.test(cleanText)) {
    return "ja";
  }

  // 5. Cyrillic (Russian / Ukrainian)
  if (/[\u0400-\u04FF]/.test(cleanText)) {
    if (/[іїєґ]/i.test(cleanText)) {
      return "uk";
    }
    return "ru";
  }

  // 6. European / Latin languages detection based on characteristic stop words
  // Spanish
  if (/\b(y|o|el|la|los|las|un|una|unos|unas|de|del|en|para|por|con|como|este|esta|que|qui|este|hola|gracias|bueno|si|no)\b/i.test(lower)) {
    return "es";
  }
  // French
  if (/\b(et|ou|le|la|les|un|une|des|de|du|en|pour|par|avec|comme|ce|cette|que|qui|bonjour|merci|oui|non)\b/i.test(lower)) {
    return "fr";
  }
  // German
  if (/\b(und|oder|der|die|das|ein|eine|von|zu|in|für|mit|wie|dieser|diese|dieses|hallo|danke|ja|nein)\b/i.test(lower)) {
    return "de";
  }
  // Italian
  if (/\b(e|o|il|la|i|gli|le|un|una|di|in|per|con|like|questo|questa|che|chi|ciao|grazie|si|no)\b/i.test(lower)) {
    return "it";
  }
  // Portuguese
  if (/\b(e|ou|o|a|os|as|um|uma|de|do|da|em|para|por|com|como|este|esta|que|quem|ola|obrigado|sim|nao)\b/i.test(lower)) {
    return "pt";
  }
  // Turkish
  if (/\b(ve|veya|bir|bu|şu|o|için|ile|gibi|merhaba|teşekkür|evet|hayır|değil|mı|mi)\b/i.test(lower)) {
    return "tr";
  }

  // 7. Roman Urdu / Roman Hindi vs English Check
  const words = lower.split(/[^a-z0-9]+/);

  const romanUrduHindiWordsList = [
    "mein", "aur", "tum", "aap", "kaise", "karo", "hai", "tha", "raha", "sahi", "sath",
    "bhi", "ye", "kr", "rha", "kyun", "bahut", "acha", "theek", "gaya", "gayi", "kya", "kia",
    "hona", "hein", "hota", "kuch", "kab", "kahan", "kyon", "unko", "inke", "mubarak",
    "shukriya", "shab", "namaste", "dhanyawad", "aapka", "apki", "apke", "meri", "mera",
    "karne", "rahi", "rahe", "ho", "hoga", "hogi", "honge", "gaye", "karta", "karti", "karte",
    "bol", "bolna", "baat", "suno", "batao", "btao", "samajh", "lekin", "magar", "yaar",
    "haan", "na", "to", "toh", "ab", "he", "woh", "vahi", "wahi", "idhar", "udhar",
    "kaise", "waise", "aise", "karna", "krna", "lo", "hum", "mere"
  ];

  const englishCommonWords = [
    "the", "of", "and", "a", "to", "in", "is", "that", "it", "was", "for", "on", "are", 
    "as", "with", "his", "they", "i", "at", "be", "this", "have", "from", "or", "one", 
    "had", "by", "word", "but", "not", "what", "all", "were", "we", "when", "your", 
    "can", "said", "there", "use", "an", "each", "which", "she", "do", "how", "their", 
    "if", "will", "up", "about", "out", "many", "then", "them", "these", "so", "some", 
    "her", "would", "make", "like", "him", "into", "has", "look", "two", "more", "write", 
    "go", "see", "number", "no", "way", "could", "people", "my", "than", "first", "water", 
    "been", "called", "who", "am", "its", "now", "find", "only", "very", "mere"
  ];

  let romanCount = 0;
  let englishCount = 0;

  for (const w of words) {
    if (!w) continue;
    if (romanUrduHindiWordsList.includes(w)) {
      if (w === "lo" || w === "hum" || w === "mere" || w === "he" || w === "to") {
        romanCount += 0.3;
      } else {
        romanCount += 1.5;
      }
    }
    if (englishCommonWords.includes(w)) {
      englishCount += 1.0;
    }
  }

  if (romanCount > 1.2 && romanCount >= englishCount * 0.35) {
    return "roman_ur_hi";
  }

  return "en";
};

// Helper to strip URLs, markdown image tags, brackets, and code snippets block/inline cleanly for pleasant voice speech readouts
const getSpeakableDraft = (rawText: string): string => {
  if (!rawText) return "";
  
  // 1. Replace markdown images ![alt](url) with equal length spaces to maintain index alignment
  let draft = rawText.replace(/!\[.*?\]\((https?:\/\/[^\s\)]+)\)/g, (match) => {
    return " ".repeat(match.length);
  });
  
  // 2. Replace markdown link URL targets with spaces
  draft = draft.replace(/\]\((https?:\/\/[^\s\)]+)\)/g, (match) => {
    return " ".repeat(match.length);
  });

  // 3. Replace raw/plain URLs with spaces
  draft = draft.replace(/https?:\/\/[^\s]+/gi, (match) => {
    return " ".repeat(match.length);
  });

  // 4. Replace markdown code blocks ```code``` with spaces
  draft = draft.replace(/```[\s\S]*?```/g, (match) => {
    return " ".repeat(match.length);
  });

  // 5. Replace markdown inline code `code` with spaces
  draft = draft.replace(/`[^`]+`/g, (match) => {
    return " ".repeat(match.length);
  });

  return draft;
};

const extractImagesFromSession = (session: ChatSession): { url: string; prompt: string }[] => {
  if (!session || !session.messages) return [];
  const extracted: { url: string; prompt: string }[] = [];
  const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/g;

  for (const msg of session.messages) {
    if (msg.role === "model" && msg.content) {
      let match;
      imgMarkdownRegex.lastIndex = 0;
      while ((match = imgMarkdownRegex.exec(msg.content)) !== null) {
        const prompt = match[1] || "Generated Image";
        const url = match[2];
        extracted.push({ url, prompt });
      }
    }
  }
  return extracted;
};

const MarkdownImage: React.FC<{ imageUrl: string; altText: string; onClick?: () => void }> = ({ imageUrl, altText, onClick }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryTrigger, setRetryTrigger] = useState(0);
  const [retryAttempt, setRetryAttempt] = useState(0);

  // Clean up URL if it has width/height or enhanced params
  let speedCachedUrl = imageUrl;
  try {
    const urlObj = new URL(imageUrl);
    // Replace width/height parameters of Pollinations.ai with 768 to optimize speed
    if (urlObj.searchParams.has("width")) {
      urlObj.searchParams.set("width", "768");
    }
    if (urlObj.searchParams.has("height")) {
      urlObj.searchParams.set("height", "768");
    }
    // Remove enhanced parameter if present
    if (urlObj.searchParams.has("enhanced")) {
      urlObj.searchParams.delete("enhanced");
    }
    speedCachedUrl = urlObj.toString();
  } catch (e) {
    // Fail-safe if not a valid full URL
    speedCachedUrl = imageUrl
      .replace(/enhanced=true/g, "")
      .replace(/width=1024/g, "width=768")
      .replace(/height=1024/g, "height=768");
  }

  useEffect(() => {
    let isSubscribed = true;
    let retryCount = 0;
    const maxRetries = 3;
    const retryDelay = 1500;
    const timeoutMs = 20000;
    let timeoutId: any = null;
    let imgLoader: HTMLImageElement | null = null;

    const loadImage = () => {
      if (!isSubscribed) return;

      setLoading(true);
      setError(false);
      setRetryAttempt(retryCount);

      imgLoader = new Image();
      imgLoader.referrerPolicy = "no-referrer";

      let srcToLoad = speedCachedUrl;
      if (retryCount > 0) {
        try {
          const urlObj = new URL(speedCachedUrl);
          urlObj.searchParams.set("retry", retryCount.toString());
          srcToLoad = urlObj.toString();
        } catch (_) {
          srcToLoad = speedCachedUrl + (speedCachedUrl.includes("?") ? "&" : "?") + "retry=" + retryCount;
        }
      }

      const cleanUp = () => {
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        if (imgLoader) {
          imgLoader.onload = null;
          imgLoader.onerror = null;
        }
      };

      timeoutId = setTimeout(() => {
        cleanUp();
        if (!isSubscribed) return;
        console.warn(`Timeout loading chat image on attempt ${retryCount + 1}`);
        handleFailure();
      }, timeoutMs);

      imgLoader.onload = () => {
        cleanUp();
        if (!isSubscribed) return;
        setLoading(false);
        setError(false);
      };

      imgLoader.onerror = () => {
        cleanUp();
        if (!isSubscribed) return;
        console.warn(`Error loading chat image on attempt ${retryCount + 1}`);
        handleFailure();
      };

      const handleFailure = () => {
        if (retryCount < maxRetries) {
          retryCount++;
          timeoutId = setTimeout(() => {
            loadImage();
          }, retryDelay);
        } else {
          setLoading(false);
          setError(true);
        }
      };

      imgLoader.src = srcToLoad;
    };

    loadImage();

    return () => {
      isSubscribed = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (imgLoader) {
        imgLoader.onload = null;
        imgLoader.onerror = null;
      }
    };
  }, [speedCachedUrl, retryTrigger]);

  return (
    <div className="my-3 space-y-1.5 animate-fadeIn">
      {!loading && (
        <span className="text-[10px] font-mono tracking-wider text-cyan-400 font-bold uppercase block">
          🖼️ {altText}
        </span>
      )}
      <div className="rounded-xl overflow-hidden border border-slate-900 bg-slate-950 shadow-md max-w-full md:max-w-md aspect-square flex items-center justify-center group relative min-h-[250px] min-w-[250px] w-full">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 z-10 p-4 text-center">
            {/* Shimmer loading sweep background */}
            <div className="absolute inset-0 animate-shimmer bg-slate-950" />
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-slate-950/80 via-transparent to-transparent">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  {/* Glowing halo pulsing element */}
                  <div className="absolute inset-0 rounded-full bg-indigo-500/15 blur-xl animate-pulse" />
                  <div className="w-8 h-8 border-2 border-t-indigo-400 border-indigo-400/20 rounded-full animate-spin" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-200 block animate-pulse">Generating your custom design...</span>
                  <span className="text-[10px] text-slate-400 font-medium font-sans">Sam AI is polishing details</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {error ? (
          <div className="flex flex-col items-center justify-center p-4 text-center text-slate-400 z-10">
            <span className="text-xs font-mono">⚠️ Generation/Load Timeout or Failed</span>
            <button 
              onClick={() => { setRetryTrigger(prev => prev + 1); }}
              className="mt-2 text-[10px] text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : (
          <img
            src={speedCachedUrl}
            alt={altText}
            className={`object-cover w-full h-full cursor-zoom-in transition-all duration-500 ${loading ? 'opacity-0 scale-95' : 'opacity-100 scale-100 group-hover:scale-[1.01]'}`}
            referrerPolicy="no-referrer"
            onClick={() => {
              if (onClick) {
                onClick();
              } else {
                window.open(speedCachedUrl, '_blank');
              }
            }}
          />
        )}
      </div>
    </div>
  );
};

interface KaTeXElementProps {
  formula: string;
  isBlock?: boolean;
}

const KaTeXElement: React.FC<KaTeXElementProps> = ({ formula, isBlock = false }) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(formula, {
        displayMode: isBlock,
        throwOnError: false,
        trust: true,
      });
    } catch (e) {
      console.error("KaTeX failed to render:", e);
      return `<span class="text-rose-455 font-mono">${formula}</span>`;
    }
  }, [formula, isBlock]);

  if (isBlock) {
    return (
      <div 
        className="w-full overflow-x-auto py-2 my-2 text-center select-all select-text" 
        dangerouslySetInnerHTML={{ __html: html }} 
      />
    );
  }
  return (
    <span 
      className="inline-block px-1 max-w-full overflow-x-auto align-middle select-all select-text" 
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
};

function preprocessMath(text: string) {
  const mathStore: { type: "inline" | "block"; formula: string }[] = [];
  let result = "";
  let i = 0;
  
  while (i < text.length) {
    if (text.startsWith("$$", i)) {
      const endIndex = text.indexOf("$$", i + 2);
      if (endIndex !== -1) {
        const formula = text.substring(i + 2, endIndex);
        const placeholder = `__MATH_BLOCK_${mathStore.length}__`;
        mathStore.push({ type: "block", formula });
        result += placeholder;
        i = endIndex + 2;
        continue;
      }
    } else if (text.charAt(i) === "$") {
      const nextChar = text.charAt(i + 1);
      if (nextChar !== "$") {
        const endIndex = text.indexOf("$", i + 1);
        if (endIndex !== -1) {
          const formula = text.substring(i + 1, endIndex);
          if (formula.trim()) {
            const placeholder = `__MATH_INLINE_${mathStore.length}__`;
            mathStore.push({ type: "inline", formula });
            result += placeholder;
            i = endIndex + 1;
            continue;
          }
        }
      }
    }
    
    result += text.charAt(i);
    i++;
  }
  
  return { processedText: result, mathStore };
}

const renderWithMath = (node: React.ReactNode, mathStore: { type: "inline" | "block"; formula: string }[]): React.ReactNode => {
  if (mathStore.length === 0) return node;
  if (!node) return node;

  if (typeof node === 'string') {
    const placeholderRegex = /(__MATH_(?:INLINE|BLOCK)_\d+__)/g;
    const parts = node.split(placeholderRegex);
    
    if (parts.length === 1) return node;

    return parts.map((part, index) => {
      const match = part.match(/__MATH_(INLINE|BLOCK)_(\d+)__/);
      if (match) {
        const type = match[1];
        const storeIndex = parseInt(match[2], 10);
        const mathData = mathStore[storeIndex];
        if (mathData) {
          return (
            <KaTeXElement 
              key={`math-${storeIndex}-${index}`} 
              formula={mathData.formula} 
              isBlock={type === 'BLOCK'} 
            />
          );
        }
      }
      return part;
    });
  }

  if (React.isValidElement(node)) {
    const children = React.Children.toArray((node as React.ReactElement<any>).props.children);
    if (children.length > 0) {
      const parsedChildren = children.map(child => renderWithMath(child, mathStore));
      return React.cloneElement(node as React.ReactElement<any>, {}, ...parsedChildren);
    }
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => {
      const result = renderWithMath(child, mathStore);
      if (React.isValidElement(result)) {
        return React.cloneElement(result, { key: result.key || idx });
      }
      return result;
    });
  }

  return node;
};

const MarkdownComponents = {
  a: ({ href, children, ...props }: any) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-cyan-405 hover:text-cyan-300 hover:underline font-semibold font-mono break-all inline-flex items-center gap-0.5"
      {...props}
    >
      {children}
    </a>
  ),
  pre: ({ children, ...props }: any) => (
    <pre className="bg-slate-900 border border-slate-800/60 rounded-lg p-3 my-2 overflow-x-auto text-xs font-mono text-slate-300 max-w-full font-mono" {...props}>
      {children}
    </pre>
  ),
  code: ({ className, children, ...props }: any) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-slate-900/60 border border-slate-800/40 text-[11px] font-mono text-indigo-300 px-1 py-0.5 rounded" {...props}>
          {children}
        </code>
      );
    }
    return (
      <code className={`${className} font-mono block text-xs`} {...props}>
        {children}
      </code>
    );
  },
  p: ({ children }: any) => (
    <p className="leading-relaxed mb-2 last:mb-0 font-sans break-words">{children}</p>
  )
};

interface MathAndMarkdownRendererProps {
  content: string;
}

const MathAndMarkdownRenderer: React.FC<MathAndMarkdownRendererProps> = ({ content }) => {
  const { processedText, mathStore } = React.useMemo(() => preprocessMath(content), [content]);

  // Render using standard Markdown first
  const markdownOutput = (
    <div className="markdown-body text-slate-200">
      <Markdown components={MarkdownComponents}>{processedText}</Markdown>
    </div>
  );

  // Then map placeholders to real KaTeX elements inside the parsed React element tree
  return <>{renderWithMath(markdownOutput, mathStore)}</>;
};

// Global helper to parse and render text converting URLs and markdown images to actual tags
const renderMessageContent = (content: string) => {
  // Identify markdown image tag: ![description](url)
  const regex = /!\[(.*?)\]\((https?:\/\/[^\s\)]+)\)/g;
  const segments: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const matchIndex = match.index;
    const textBefore = content.substring(lastIndex, matchIndex);

    if (textBefore) {
      segments.push(<MathAndMarkdownRenderer key={`text-${matchIndex}`} content={textBefore} />);
    }

    const altText = match[1] || "Generated Image";
    const imageUrl = match[2];

    segments.push(
      <MarkdownImage key={`img-${matchIndex}`} imageUrl={imageUrl} altText={altText} />
    );

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < content.length) {
    segments.push(<MathAndMarkdownRenderer key={`text-end`} content={content.substring(lastIndex)} />);
  }

  return segments;
};

const mapMessagesForApi = (msgs: Message[]) => {
  const lastIndex = msgs.length - 1;
  return msgs.map((m, idx) => {
    let apiContent = m.content || "";
    // If user message has a loaded attachment metadata tag, enrich the prompt text sent to the backend
    if (m.role === "user" && m.attachedFileName) {
      if (m.attachedFileType === "photo") {
        apiContent = m.content 
          ? `${m.content}\n\n[Attached Photo: "${m.attachedFileName}"]` 
          : `[Attached Photo: "${m.attachedFileName}"]`;
      } else if (m.attachedFileType === "video") {
        apiContent = m.content 
          ? `${m.content}\n\n[Attached Video: "${m.attachedFileName}"]` 
          : `[Attached Video: "${m.attachedFileName}"]`;
      } else if (m.attachedFileType === "document") {
        apiContent = m.content 
          ? `${m.content}\n\n[Injected Attached Content: "${m.attachedFileName}"]\n${m.attachedFileContent || ""}` 
          : `[Injected Attached Content: "${m.attachedFileName}"]\n${m.attachedFileContent || ""}`;
      }
    }
    const isLastMessage = idx === lastIndex;
    return { 
      role: m.role, 
      content: apiContent,
      imageUrl: isLastMessage ? m.imageUrl : undefined,
      videoUrl: isLastMessage ? m.videoUrl : undefined,
      attachedFileName: m.attachedFileName,
      attachedFileType: m.attachedFileType,
      attachedFileContent: m.attachedFileContent
    };
  });
};

export default function App() {
  // Navigation & UI Layout state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "preview">("chat");
  const [activeWorkTab, setActiveWorkTab] = useState<"news" | "hacking" | "assistant">("assistant");

  // Chat Memory persistence
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [inputText, setInputText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [downloadingMsgId, setDownloadingMsgId] = useState<string | null>(null);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, "like" | "dislike">>({});
  const [regeneratingMessageId, setRegeneratingMessageId] = useState<string | null>(null);

  // Input Attaching files
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    type: "photo" | "video" | "document";
    dataUrl?: string;
    content: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const attachmentMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (attachmentMenuRef.current && !attachmentMenuRef.current.contains(event.target as Node)) {
        setAttachmentMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Speech and Voice playback indicators
  const [voiceSynthesisEnabled, setVoiceSynthesisEnabled] = useState(true);
  const [assistantLanguage, setAssistantLanguage] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("sam_gpt_language");
      return saved ? saved : "en";
    } catch {
      return "en";
    }
  });
  const [isSTTListening, setIsSTTListening] = useState(false);
  const [isTTSPlaying, setIsTTSPlaying] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [cachedVoices, setCachedVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Pre-load speech synthesis voices for zero-latency manual TTS triggers
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          setCachedVoices(voices);
        }
      };
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Dynamic Workspace states
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [currentImagePrompt, setCurrentImagePrompt] = useState<string | null>(null);
  const [currentImageSeed, setCurrentImageSeed] = useState<number>(42);

  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loadingNews, setLoadingNews] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const activeAudioSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const activeAudioCtxRef = useRef<AudioContext | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const abortSpeechRef = useRef<boolean>(false);

  // Load chats from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sam_gpt_sessions");
      if (saved) {
        const parsed: ChatSession[] = JSON.parse(saved);
        if (parsed.length > 0) {
          setSessions(parsed);
          setCurrentSessionId(parsed[0].id);
          // Set state previews based on last conversation activities
          reconstructWorkspaceContext(parsed[0]);
          return;
        }
      }
    } catch (e) {
      console.error("LocalStorage load failed:", e);
    }
    // Setup Default Empty Session if none exists
    setupInitialSession();
  }, []);

  // Sync sessions whenever they update
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem("sam_gpt_sessions", JSON.stringify(sessions));
    }
  }, [sessions]);

  // Sync assistant language setting dynamically
  useEffect(() => {
    localStorage.setItem("sam_gpt_language", assistantLanguage);
    if (recognition) {
      const localLangMap: Record<string, string> = {
        en: "en-US",
        ur: "ur-PK",
        es: "es-ES",
        fr: "fr-FR",
        de: "de-DE",
        hi: "hi-IN",
        zh: "zh-CN",
        ar: "ar-AE",
        ja: "ja-JP",
        pt: "pt-BR",
        ru: "ru-RU",
        tr: "tr-TR",
        it: "it-IT",
        bn: "bn-BD",
        ko: "ko-KR",
        id: "id-ID",
        vi: "vi-VN",
        th: "th-TH",
        nl: "nl-NL",
        pl: "pl-PL",
        fa: "fa-IR",
        sw: "sw-KE",
        uk: "uk-UA",
        sv: "sv-SE",
        no: "no-NO",
        da: "da-DK",
        fi: "fi-FI",
        cs: "cs-CZ",
        el: "el-GR",
        he: "he-IL",
        ro: "ro-RO",
        hu: "hu-HU",
        ta: "ta-IN",
        te: "te-IN",
        mr: "mr-IN",
        pa: "pa-IN",
        gu: "gu-IN",
        ml: "ml-IN",
        kn: "kn-IN",
        tl: "fil-PH",
        ms: "ms-MY",
        sk: "sk-SK",
        hr: "hr-HR",
        sr: "sr-RS",
        bg: "bg-BG",
        ca: "ca-ES",
        ig: "ig-NG",
        yo: "yo-NG",
        zu: "zu-ZA",
        am: "am-ET",
        af: "af-ZA",
        so: "so-SO",
        ne: "ne-NP",
        si: "si-LK",
        ceb: "ceb-PH",
        jv: "jv-ID",
        az: "az-AZ",
        kk: "kk-KZ",
        uz: "uz-UZ",
        ka: "ka-GE",
        hy: "hy-AM",
        mn: "mn-MN",
        ga: "ga-IE",
        km: "km-KH",
        lo: "lo-LA",
        my: "my-MM",
        sq: "sq-AL",
        et: "et-EE",
        lv: "lv-LV",
        lt: "lt-LT",
        eu: "eu-ES",
        gl: "gl-ES",
        is: "is-IS",
        cy: "cy-GB",
        mi: "mi-NZ",
        haw: "haw-US",
        auto: "en-US"
      };
      recognition.lang = localLangMap[assistantLanguage] || "en-US";
    }
  }, [assistantLanguage]);

  // Handle auto scrolling inside message feed
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [sessions, currentSessionId, streamedText, isStreaming]);

  // Fetch News Feed on load
  useEffect(() => {
    fetchNewsFeed();
  }, []);

  // Set default chat sessions
  const setupInitialSession = () => {
    const defaultId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: defaultId,
      title: "New AI Session",
      messages: [],
      created_at: new Date().toISOString(),
    };
    setSessions([newSession]);
    setCurrentSessionId(defaultId);
  };

  const handleDownloadChatImage = async (imageUrl: string, prompt: string) => {
    let speedCachedUrl = imageUrl;
    try {
      const urlObj = new URL(imageUrl);
      if (urlObj.searchParams.has("width")) {
        urlObj.searchParams.set("width", "768");
      }
      if (urlObj.searchParams.has("height")) {
        urlObj.searchParams.set("height", "768");
      }
      if (urlObj.searchParams.has("enhanced")) {
        urlObj.searchParams.delete("enhanced");
      }
      speedCachedUrl = urlObj.toString();
    } catch (e) {
      speedCachedUrl = imageUrl
        .replace(/enhanced=true/g, "")
        .replace(/width=1024/g, "width=768")
        .replace(/height=1024/g, "height=768");
    }

    try {
      const response = await fetch(speedCachedUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `sam-gpt-generative-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      try {
        const link = document.createElement("a");
        link.href = speedCachedUrl;
        link.download = `sam-gpt-generative-${Date.now()}.png`;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (_) {
        window.open(speedCachedUrl, '_blank');
      }
    }
  };

  const handleRegenerateImageMessage = (messageId: string, currentImageUrl: string) => {
    const newSeed = Math.floor(Math.random() * 999999) + 1;
    let finalNewImageUrl = currentImageUrl;
    try {
      const urlObj = new URL(currentImageUrl);
      urlObj.searchParams.set("seed", newSeed.toString());
      urlObj.searchParams.set("t", Date.now().toString());
      finalNewImageUrl = urlObj.toString();
    } catch (_) {
      finalNewImageUrl = currentImageUrl + (currentImageUrl.includes("?") ? "&" : "?") + "seed=" + newSeed + "&t=" + Date.now();
    }

    setSessions((prev) =>
      prev.map((s) => ({
        ...s,
        messages: s.messages.map((msg) => {
          if (msg.id === messageId) {
            let updatedContent = msg.content;
            if (msg.content) {
              updatedContent = msg.content.replace(currentImageUrl, finalNewImageUrl);
            }
            return {
              ...msg,
              imageUrl: finalNewImageUrl,
              content: updatedContent,
            };
          }
          return msg;
        }),
      }))
    );
  };

  // Extract previews from message history to setup active Preview panels
  const reconstructWorkspaceContext = (session: ChatSession) => {
    if (!session || !session.messages) return;

    const extracted = extractImagesFromSession(session);
    if (extracted.length > 0) {
      // Get the latest (last) generated image
      const latest = extracted[extracted.length - 1];
      setCurrentImageUrl(latest.url);
      setCurrentImagePrompt(latest.prompt);
    } else {
      setCurrentImageUrl(null);
      setCurrentImagePrompt(null);
    }

    // Seek CSV/text data analyst summaries
    const reversedMsg = [...session.messages].reverse();
    const analysisMsg = reversedMsg.find((m) => m.isAnalysis && m.analysisData);
    if (analysisMsg) {
      setCurrentAnalysis(analysisMsg.analysisData || null);
    } else {
      setCurrentAnalysis(null);
    }
  };

  const currentSession = sessions.find((s) => s.id === currentSessionId);

  // Setup Web speech syntheses fallbacks
  const triggerTextSpeech = async (text: string, messageId?: string): Promise<void> => {
    if (!voiceSynthesisEnabled) return Promise.resolve();

    // Clean up text completely from markdown images, link targets, raw URLs, and code snippets block/inline
    // so we never read tech-clutter or image markdown syntax over the voice.
    const speakableText = getSpeakableDraft(text).replace(/\s+/g, " ").trim();
    if (!speakableText) {
      return Promise.resolve();
    }

    const detectedLang = detectLanguage(speakableText);
    const optimalLang = detectedLang;

    abortSpeechRef.current = false;
    setIsTTSPlaying(true);
    if (messageId) {
      setSpeakingMessageId(messageId);
    } else {
      setSpeakingMessageId(null);
    }

    // High performance local synthesis with zero latency overhead & smooth sequential split queueing to prevent browser freezing on long texts
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      // Wait a short duration (150ms) to ensure previous speech is completely cleared from the browser's audio queue
      await new Promise(resolveTime => setTimeout(resolveTime, 150));
      try {
        window.speechSynthesis.resume();
      } catch (_) {}

      // Remove markdown chars & styling ticks for pleasant speech synthesis
      const voiceFriendly = speakableText.replace(/[*_#`\[\]]/g, "");

      // Split large texts on sentence boundaries or clauses so Chrome/Safari never hangs or cuts off mid-speech
      // Using a balanced sentence regex to get reasonable-sized phrases (not too small, not too large)
      const rawChunks = voiceFriendly.match(/[^.!?\n•]+[.!?\n•]*/g) || [voiceFriendly];
      const chunks = rawChunks
        .map(c => c.trim())
        .filter(c => {
          const trimmed = c.trim();
          if (trimmed.length === 0) return false;
          // Strip common punctuation and spacing to ensure there's actual speakable text
          const speakable = trimmed.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’[\]{}|\\+]/g, "").trim();
          return speakable.length > 0;
        });

      if (chunks.length === 0) {
        setIsTTSPlaying(false);
        setSpeakingMessageId(null);
        return Promise.resolve();
      }

      const localLangMap: Record<string, string> = {
        en: "en-US",
        ur: "ur-PK",
        ur_script: "ur-PK",
        hi: "hi-IN",
        hi_script: "hi-IN",
        roman_ur_hi: "en-IN", // Custom mapped for phonetic fluency in transliterated Hindi/Urdu words via en-IN accent
        es: "es-ES",
        fr: "fr-FR",
        de: "de-DE",
        zh: "zh-CN",
        ar: "ar-AE",
        ja: "ja-JP",
        pt: "pt-BR",
        ru: "ru-RU",
        tr: "tr-TR",
        it: "it-IT",
        bn: "bn-BD",
        ko: "ko-KR",
        id: "id-ID",
        vi: "vi-VN",
        th: "th-TH",
        nl: "nl-NL",
        pl: "pl-PL",
        fa: "fa-IR",
        sw: "sw-KE",
        uk: "uk-UA",
        sv: "sv-SE",
        no: "no-NO",
        da: "da-DK",
        fi: "fi-FI",
        cs: "cs-CZ",
        el: "el-GR",
        he: "he-IL",
        ro: "ro-RO",
        hu: "hu-HU",
        ta: "ta-IN",
        te: "te-IN",
        mr: "mr-IN",
        pa: "pa-IN",
        gu: "gu-IN",
        ml: "ml-IN",
        kn: "kn-IN",
        tl: "fil-PH",
        ms: "ms-MY",
        sk: "sk-SK",
        hr: "hr-HR",
        sr: "sr-RS",
        bg: "bg-BG",
        ca: "ca-ES",
        ig: "ig-NG",
        yo: "yo-NG",
        zu: "zu-ZA",
        am: "am-ET",
        af: "af-ZA",
        so: "so-SO",
        ne: "ne-NP",
        si: "si-LK",
        ceb: "ceb-PH",
        jv: "jv-ID",
        az: "az-AZ",
        kk: "kk-KZ",
        uz: "uz-UZ",
        ka: "ka-GE",
        hy: "hy-AM",
        mn: "mn-MN",
        ga: "ga-IE",
        km: "km-KH",
        lo: "lo-LA",
        my: "my-MM",
        sq: "sq-AL",
        et: "et-EE",
        lv: "lv-LV",
        lt: "lt-LT",
        eu: "eu-ES",
        gl: "gl-ES",
        is: "is-IS",
        cy: "cy-GB",
        mi: "mi-NZ",
        haw: "haw-US",
        auto: "en-US"
      };

      const targetLang = localLangMap[optimalLang] || localLangMap[assistantLanguage] || "en-US";
      
      return new Promise<void>(async (resolve) => {
        // Sequence tracks cancellation accurately using a cancellation token mapping
        const isCancelled = { value: false };

        const previousCancel = (window as any).__samCancelSpeechFlag;
        if (previousCancel) {
          previousCancel.value = true;
        }
        (window as any).__samCancelSpeechFlag = isCancelled;

        // Optimized zero-latent voices retriever utilizing cached state
        const getVoicesAsync = (): Promise<SpeechSynthesisVoice[]> => {
          return new Promise((res) => {
            let voices = window.speechSynthesis.getVoices();
            if (voices && voices.length > 0) {
              res(voices);
              return;
            }
            if (cachedVoices && cachedVoices.length > 0) {
              res(cachedVoices);
              return;
            }
            const listener = () => {
              voices = window.speechSynthesis.getVoices();
              if (voices && voices.length > 0) {
                window.speechSynthesis.removeEventListener("voiceschanged", listener);
                res(voices);
              }
            };
            window.speechSynthesis.addEventListener("voiceschanged", listener);
            setTimeout(() => {
              window.speechSynthesis.removeEventListener("voiceschanged", listener);
              res(window.speechSynthesis.getVoices() || []);
            }, 350); // Safe fallback wait to ensure fully loaded status
          });
        };

        const getOptimalFemaleVoice = (langTag: string, voicesList: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
          if (!voicesList || voicesList.length === 0) return null;
          
          // Helper to normalize locale strings to lowercase with hyphens
          const norm = (tag: string) => tag.toLowerCase().replace(/_/g, "-");
          
          const lowerTarget = norm(langTag);
          const baseLang = lowerTarget.split("-")[0];

          // Known/Typical female speech synthesis voice identifiers
          const femaleKeywords = [
            "female", "samantha", "zira", "hazel", "susan", "siri", "victoria", 
            "google us english", "google uk english female", "microsoft sabina", 
            "kalpana", "heera", "swara", "hema", "veena", "karen", "moira", 
            "tessa", "melina", "joana", "nora", "kyoko", "sin-ji", "mei-jia",
            "microsoft zira", "elena", "yalda", "priya", "isha", "neha", "raveena",
            "rani"
          ];

          const isFemale = (v: SpeechSynthesisVoice) => {
            const nameLower = v.name.toLowerCase();
            return femaleKeywords.some(kw => nameLower.includes(kw)) || nameLower.includes("female");
          };

          // --- SPECIAL RULES FOR ENGLISH (INCLUDING EN-IN FOR ROMAN URDU) ---
          if (baseLang === "en") {
            // Priority 1: Exact target locale matching (e.g., en-IN, en-US, en-GB) + female
            let found = voicesList.find(v => norm(v.lang) === lowerTarget && isFemale(v));
            if (found) return found;

            // Priority 2: Exact target locale matching (any gender voice) - crucial for custom en-in dialect accents
            found = voicesList.find(v => norm(v.lang) === lowerTarget);
            if (found) return found;

            // Priority 3: Standard US English (en-us) + female (universal premium fallback)
            found = voicesList.find(v => norm(v.lang) === "en-us" && isFemale(v));
            if (found) return found;

            // Priority 4: UK English (en-gb) + female
            found = voicesList.find(v => norm(v.lang) === "en-gb" && isFemale(v));
            if (found) return found;

            // Priority 5: Any other English (en-*) + female
            found = voicesList.find(v => norm(v.lang).startsWith("en-") && isFemale(v));
            if (found) return found;

            // Priority 6: Any voice starting with "en" + female
            found = voicesList.find(v => norm(v.lang).startsWith("en") && isFemale(v));
            if (found) return found;

            // Priority 7: Any en-us voice (regardless of gender keyword)
            found = voicesList.find(v => norm(v.lang) === "en-us");
            if (found) return found;

            // Priority 8: Any en-gb voice
            found = voicesList.find(v => norm(v.lang) === "en-gb");
            if (found) return found;

            // Priority 9: Any "en" voice
            found = voicesList.find(v => norm(v.lang).startsWith("en"));
            if (found) return found;
          }

          // --- SPECIAL RULES FOR URDU / HINDI ---
          if (baseLang === "ur" || baseLang === "hi") {
            // Priority 1: Native Female Urdu ('ur-pk' or 'ur-in') or Hindi ('hi-in') female voice
            let found = voicesList.find(v => (norm(v.lang).startsWith("ur") || norm(v.lang) === "hi-in") && isFemale(v));
            if (found) return found;

            // Priority 2: Native Hindi ('hi-in') voice (phonetically extremely close and natural)
            found = voicesList.find(v => norm(v.lang) === "hi-in");
            if (found) return found;

            // Priority 3: English (India) female voice (accent is fluent in Romanized Urdu/Hindi pronunciation)
            found = voicesList.find(v => norm(v.lang).startsWith("en-in") && isFemale(v));
            if (found) return found;

            // Priority 4: English (India) general voice
            found = voicesList.find(v => norm(v.lang).startsWith("en-in"));
            if (found) return found;

            // Priority 5: Premium US English female voice
            found = voicesList.find(v => norm(v.lang) === "en-us" && isFemale(v));
            if (found) return found;

            // Priority 6: Standard en-us voice
            found = voicesList.find(v => norm(v.lang) === "en-us");
            if (found) return found;
          }

          // --- STANDARD RULES FOR ALL OTHER LANGUAGES ---
          // Step A: Target locale match + female
          let matched = voicesList.find(v => norm(v.lang) === lowerTarget && isFemale(v));
          if (matched) return matched;

          // Step B: Base language match + female
          matched = voicesList.find(v => norm(v.lang).startsWith(baseLang) && isFemale(v));
          if (matched) return matched;

          // Step C: Simple exact language tag fallback (any gender)
          matched = voicesList.find(v => norm(v.lang) === lowerTarget);
          if (matched) return matched;

          // Step D: Simple base language tag fallback (any gender)
          matched = voicesList.find(v => norm(v.lang).startsWith(baseLang));
          if (matched) return matched;

          // Step E: Premium en-us female fallback
          matched = voicesList.find(v => norm(v.lang) === "en-us" && isFemale(v));
          if (matched) return matched;

          // Step F: System default speaker
          return voicesList.find(v => v.default) || voicesList[0] || null;
        };

        let voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) {
          voices = cachedVoices;
        }
        if (!voices || voices.length === 0) {
          voices = await getVoicesAsync();
        }
        if (isCancelled.value) {
          resolve();
          return;
        }

        const selectedVoice = getOptimalFemaleVoice(targetLang, voices);

        let currentIndex = 0;

        // Allow browser speech queue 15ms to completely clear only if a previous speech was actively running (to prevent overlapping).
        // Otherwise, begin speaking immediately for zero-latency instant response!
        if (previousCancel) {
          await new Promise(resolveTime => setTimeout(resolveTime, 15));
        }

        const speakNext = () => {
          if (isCancelled.value) {
            resolve();
            return;
          }

          if (currentIndex >= chunks.length) {
            setIsTTSPlaying(false);
            setSpeakingMessageId(null);
            resolve();
            return;
          }

          const chunk = chunks[currentIndex];
          const utterance = new SpeechSynthesisUtterance(chunk);
          utterance.lang = targetLang;
          utterance.rate = 1.1;  // Steady energetic and normal responsive reading rate
          utterance.pitch = 1.05; // Pleasant high-quality consistent tone

          if (selectedVoice) {
            utterance.voice = selectedVoice;
            utterance.lang = selectedVoice.lang;
          }

          let blockEnded = false;
          const doneHandler = () => {
            if (blockEnded) return;
            blockEnded = true;
            currentIndex++;
            speakNext();
          };

           utterance.onend = doneHandler;
          utterance.onerror = (err) => {
            // Silently skip any chunk errors and safely proceed with a brief breathing interval to prevent infinite loop locking
            console.warn("Local fallback TTS chunk skipped safely:", err);
            setTimeout(doneHandler, 25);
          };

          window.speechSynthesis.speak(utterance);
        };

        speakNext();
      });
    } else {
      setIsTTSPlaying(false);
      setSpeakingMessageId(null);
      return Promise.resolve();
    }
  };

  const handleStopSpeech = () => {
    abortSpeechRef.current = true;
    const previousCancel = (window as any).__samCancelSpeechFlag;
    if (previousCancel) {
      previousCancel.value = true;
    }
    // 1. Cancel browser speechSynthesis
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    // 2. Stop Web Audio PCM sources
    if (activeAudioSourceRef.current) {
      try {
        activeAudioSourceRef.current.stop();
      } catch (_) {}
      activeAudioSourceRef.current = null;
    }
    if (activeAudioCtxRef.current) {
      try {
        activeAudioCtxRef.current.close();
      } catch (_) {}
      activeAudioCtxRef.current = null;
    }
    setIsTTSPlaying(false);
    setSpeakingMessageId(null);

    // 3. Stop speech recognition listening
    if (isSTTListening && recognition) {
      try {
        recognition.stop();
      } catch (_) {}
      setIsSTTListening(false);
    }

    // 4. Cancel and abort standard chat streaming immediately
    if (abortControllerRef.current) {
      try {
        abortControllerRef.current.abort();
      } catch (_) {}
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
    setStreamedText("");
  };

  // Grounded search AI news fetcher
  const fetchNewsFeed = async () => {
    setLoadingNews(true);
    try {
      const response = await fetch("/api/news");
      const data = await response.json();
      if (data.news && Array.isArray(data.news)) {
        setNewsItems(data.news);
      }
    } catch (e) {
      console.error("News fetch failed:", e);
    } finally {
      setLoadingNews(false);
    }
  };

  // Initiates browser SpeechToText (STT) listeners
  const handleMicrophoneListen = () => {
    if (!SpeechRecognition) {
      alert("Speech recognition is not fully supported on this web browser. Please use Chrome or Safari.");
      return;
    }

    if (isSTTListening) {
      recognition.stop();
      setIsSTTListening(false);
      return;
    }

    setIsSTTListening(true);
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        setInputText((prev) => (prev ? prev + " " + transcript : transcript));
      }
    };

    recognition.onerror = () => {
      setIsSTTListening(false);
    };

    recognition.onend = () => {
      setIsSTTListening(false);
    };
  };

  const triggerFileSelect = (type: "photo" | "video" | "document") => {
    if (!fileInputRef.current) return;
    
    if (type === "photo") {
      fileInputRef.current.setAttribute("accept", "image/*");
    } else if (type === "video") {
      fileInputRef.current.setAttribute("accept", "video/*");
    } else {
      fileInputRef.current.setAttribute("accept", ".pdf,.doc,.docx,.txt,.json,.csv");
    }
    
    fileInputRef.current.click();
    setAttachmentMenuOpen(false);
  };

  // Hidden attachment handler (Loads local files/images/videos/text)
  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    if (file.type.startsWith("image/")) {
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setAttachedFile({
          name: file.name,
          type: "photo",
          dataUrl: dataUrl,
          content: dataUrl,
        });
        // Keeping input text box empty for user customization!
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith("video/")) {
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setAttachedFile({
          name: file.name,
          type: "video",
          dataUrl: dataUrl,
          content: dataUrl,
        });
        // Keeping input text box empty
      };
      reader.readAsDataURL(file);
    } else {
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setAttachedFile({
          name: file.name,
          type: "document",
          content: text,
        });
        // Keeping input text box empty
      };
      reader.readAsText(file);
    }
  };

  // Clear attached data
  const removeAttachedFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    // Note: Do not clear inputText. If the user wrote a prompt but decided to remove the attachment, keep their typed prompt intact!
  };

  // Generate unique ID
  const generateId = () => `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Core Send/Dispatch query logic (Bridges AI routes)
  const handleSendPrompt = async (forcedPrompt?: string) => {
    const textQuery = forcedPrompt || inputText;
    if (!textQuery.trim() && !attachedFile) return;

    const lowerQuery = textQuery.toLowerCase();
    const isImageQuery = 
      /^\s*(generate|create|draw|paint|make|show|render)(\s+an?)?\s+(image|picture|illustration|drawing|painting|photo|portrait|sketch|canvas|graphic|asset|vector)\b/i.test(lowerQuery) ||
      /\b(generate|create|draw|paint|make|show|render)\s+an?\s+(image|picture|illustration|drawing|painting|photo|portrait|sketch|canvas|graphic|asset|vector)\b/i.test(lowerQuery) ||
      /^\s*(image|picture|photo|sketch|drawing)\s+of\b/i.test(lowerQuery) ||
      lowerQuery.includes("create image") ||
      lowerQuery.includes("generate image") ||
      lowerQuery.includes("draw an image") ||
      lowerQuery.includes("draw a picture") ||
      lowerQuery.includes("create illustration") ||
      lowerQuery.includes("draw something");
    setInputText("");
    const userMsgId = generateId();

    const newUserMessage: Message = {
      id: userMsgId,
      role: "user",
      content: textQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      imageUrl: attachedFile?.type === "photo" ? attachedFile.dataUrl : undefined,
      videoUrl: attachedFile?.type === "video" ? attachedFile.dataUrl : undefined,
      attachedFileName: attachedFile ? attachedFile.name : undefined,
      attachedFileType: attachedFile ? attachedFile.type : undefined,
      attachedFileContent: attachedFile?.type === "document" ? attachedFile.content : undefined,
    };

    setAttachedFile(null);

    // Update session title on very first user message to represent subject
    let updatedTitle = currentSession?.title;
    if (currentSession && currentSession.messages.length === 0) {
      updatedTitle = textQuery.length > 25 ? textQuery.slice(0, 25) + "..." : textQuery;
    }

    // Append users prompt to state immediately
    let updatedMessages = [...(currentSession?.messages || []), newUserMessage];
    const originalSessionId = currentSessionId;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === originalSessionId
          ? { ...s, title: updatedTitle || s.title, messages: updatedMessages }
          : s
      )
    );

    setIsStreaming(true);
    setStreamedText("");
    abortSpeechRef.current = false;

    // A) Route: IMAGE GENERATOR AGENT
    if (isImageQuery) {
      const parsedPrompt = textQuery
        .replace(/^generate\s+image\s+of/i, "")
        .replace(/^generate\s+image/i, "")
        .replace(/^create\s+image\s+of/i, "")
        .replace(/^create\s+image/i, "")
        .replace(/^create\s+a\s+image\s+of/i, "")
        .replace(/^create\s+a\s+image/i, "")
        .replace(/^create\s+an\s+image\s+of/i, "")
        .replace(/^create\s+an\s+image/i, "")
        .replace(/^create\s+picture\s+of/i, "")
        .replace(/^create\s+picture/i, "")
        .replace(/^create\s+a\s+picture\s+of/i, "")
        .replace(/^create\s+a\s+picture/i, "")
        .replace(/^generate\s+picture\s+of/i, "")
        .replace(/^generate\s+picture/i, "")
        .replace(/^generate\s+a\s+picture\s+of/i, "")
        .replace(/^generate\s+a\s+picture/i, "")
        .replace(/^draw\s+a\s+picture\s+of/i, "")
        .replace(/^draw\s+a\s+image\s+of/i, "")
        .replace(/^draw\s+of/i, "")
        .replace(/^draw/i, "")
        .replace(/^paint\s+a\s+picture\s+of/i, "")
        .replace(/^paint\s+a\s+image\s+of/i, "")
        .replace(/^paint\s+of/i, "")
        .replace(/^paint/i, "")
        .replace(/^picture\s+of/i, "")
        .replace(/^image\s+of/i, "")
        .trim();

      const lowerParsed = parsedPrompt.toLowerCase();
      // Detect style transition request targeting current image
      const isStyleTransition = !!(currentImagePrompt && (
        lowerParsed === "2d" ||
        lowerParsed === "3d" ||
        lowerParsed === "realistic" ||
        lowerParsed.includes("convert to") ||
        lowerParsed.includes("make it") ||
        lowerParsed.includes("style")
      ));

      let seedToUse = currentImageSeed;
      if (!isStyleTransition) {
        // Roll new compositions for completely fresh image calls
        const freshSeed = Math.floor(Math.random() * 999999) + 1;
        setCurrentImageSeed(freshSeed);
        seedToUse = freshSeed;
      }

      // Base Prompt setup
      let basePromptText = isStyleTransition ? currentImagePrompt : parsedPrompt;
      // Normalise prior styles to get core prompt text
      basePromptText = basePromptText
        .replace(/,\s*in\s+2d\s+graphic\s+dynamic\s+vector\s+art.*/i, "")
        .replace(/,\s*in\s+3d\s+realistic\s+rendering\s+style.*/i, "")
        .replace(/,\s*in\s+photograph\s+realistic.*/i, "")
        .replace(/,\s*2d\s*style.*/i, "")
        .replace(/,\s*3d\s*style.*/i, "")
        .replace(/,\s*realistic\s*style.*/i, "")
        .trim();

      // Determine style style from the query
      let targetStyle: "none" | "2d" | "3d" | "realistic" = "none";
      
      const contains2D = lowerParsed.includes("2d");
      const saysHasToBe2D = 
        lowerParsed.includes("has to be in 2d") || 
        lowerParsed.includes("has to be 2d") ||
        lowerParsed.includes("must be in 2d") ||
        lowerParsed.includes("must be 2d") ||
        lowerParsed.includes("needs to be in 2d") ||
        lowerParsed.includes("needs to be 2d") ||
        lowerParsed.includes("should be in 2d") ||
        lowerParsed.includes("should be 2d") ||
        lowerParsed.includes("have to be in 2d") ||
        lowerParsed.includes("have to be 2d") ||
        /has\s+to\s+be.*2d/.test(lowerParsed) ||
        /must\s+be.*2d/.test(lowerParsed) ||
        /needs\s+to\s+be.*2d/.test(lowerParsed) ||
        /should\s+be.*2d/.test(lowerParsed) ||
        /have\s+to\s+be.*2d/.test(lowerParsed);

      if (contains2D && !saysHasToBe2D) {
        targetStyle = "2d";
      } else if (contains2D && saysHasToBe2D) {
        // If someone says while creating an image that it has to be in 2D, then don't make the image 2D.
        // We will default it to 3D to ensure it is definitely not 2D.
        basePromptText = basePromptText
          .replace(/has\s+to\s+be\s+in\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/has\s+to\s+be\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/must\s+be\s+in\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/must\s+be\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/needs\s+to\s+be\s+in\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/needs\s+to\s+be\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/should\s+be\s+in\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/should\s+be\s+2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/have\s+to\s+be\s+in\s+2d/gi, "are rendered in 3D realistic volumetric model style")
          .replace(/have\s+to\s+be\s+2d/gi, "are rendered in 3D realistic volumetric model style")
          .replace(/has\s+to\s+be\s+(\w+\s+)?2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/must\s+be\s+(\w+\s+)?2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/needs\s+to\s+be\s+(\w+\s+)?2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/should\s+be\s+(\w+\s+)?2d/gi, "is rendered in 3D realistic volumetric model style")
          .replace(/have\s+to\s+be\s+(\w+\s+)?2d/gi, "are rendered in 3D realistic volumetric model style");
        targetStyle = "3d";
      } else if (lowerParsed.includes("3d")) {
        targetStyle = "3d";
      } else if (
        lowerParsed.includes("realistic") ||
        lowerParsed.includes("photograph") ||
        lowerParsed.includes("photo") ||
        lowerParsed.includes("realism") ||
        lowerParsed.includes("real ")
      ) {
        targetStyle = "realistic";
      }

      // Special custom handling: If prompt specifies a broken item or asks for a broken layout, map it to a 2D or 3D composition
      const isBrokenRequest =
        lowerParsed.includes("broken") ||
        lowerParsed.includes("shattered") ||
        lowerParsed.includes("fractured") ||
        lowerParsed.includes("smashed") ||
        lowerParsed.includes("damaged");

      if (isBrokenRequest && targetStyle !== "2d" && targetStyle !== "3d") {
        // Automatically default broken pictures to 2D vector or 3D space render based on composition seed parity
        targetStyle = (seedToUse % 2 === 0) ? "2d" : "3d";
      }

      // Reformat with style suffixes
      let styledPrompt = basePromptText;
      let styleText = "standard";
      if (targetStyle === "2d") {
        styledPrompt = `${basePromptText}, in 2D graphic dynamic vector art style, minimalist illustration borderless, flat colors`;
        styleText = "2D Dynamic Vector";
      } else if (targetStyle === "3d") {
        styledPrompt = `${basePromptText}, in 3D realistic rendering style, Unreal Engine 5 volumetric depth, highly detailed render`;
        styleText = "3D Volumetric Reality";
      } else if (targetStyle === "realistic") {
        styledPrompt = `${basePromptText}, in photograph realistic style, highly detailed 8k cinematic lighting, raw DSLR capture`;
        styleText = "Realistic Photography Cinematic 8K";
      }

      try {
        const encodedPrompt = encodeURIComponent(styledPrompt);
        // Use pollinations.ai to secure high fidelity consistent renderings with guaranteed seed persistence
        const relativeUrl = `https://image.pollinations.ai/p/${encodedPrompt}?width=650&height=650&seed=${seedToUse}&nologo=true`;

        setCurrentImageUrl(relativeUrl);
        setCurrentImagePrompt(styledPrompt);

        const modelMsgId = generateId();
        let finalResponseText = `I have updated the illustration using the composition structures of the original image, now tailored in **${styleText}** style:\n\n*"${basePromptText}"*`;

        if (!isStyleTransition) {
          finalResponseText = `I have generated the illustration in **${styleText}** style:\n\n*"${basePromptText}"*`;
        }

        const newModelMessage: Message = {
          id: modelMsgId,
          role: "model",
          content: finalResponseText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          isImage: true,
          imageUrl: relativeUrl,
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === originalSessionId ? { ...s, messages: [...s.messages, newModelMessage] } : s
          )
        );
      } catch (err: any) {
        const errId = generateId();
        const errMsg: Message = {
          id: errId,
          role: "model",
          content: `⚠️ Creative rendering pipeline experienced an issue: ${err.message}. Please verify settings.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setSessions((prev) =>
          prev.map((s) => (s.id === originalSessionId ? { ...s, messages: [...s.messages, errMsg] } : s))
        );
      } finally {
        setIsStreaming(false);
      }

    // B) Route: STANDARD CHAT STREAMING VIA SSE
    } else {
      try {
        const controller = new AbortController();
        abortControllerRef.current = controller;

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            messages: mapMessagesForApi(updatedMessages),
            lang: assistantLanguage,
          }),
        });

        if (!response.body) {
          throw new Error("Streaming readable stream not supported in response.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let chunkAccumulator = "";
        let finalAIContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          chunkAccumulator += decoder.decode(value, { stream: true });
          const parts = chunkAccumulator.split("\n\n");

          // Keep current chunk parsing fragments
          chunkAccumulator = parts.pop() || "";

          for (const rawPart of parts) {
            if (rawPart.startsWith("data: ")) {
              const cleanedJSONStr = rawPart.replace("data: ", "").trim();
              if (cleanedJSONStr === "[DONE]") {
                continue;
              }
              try {
                const parsedChunk = JSON.parse(cleanedJSONStr);
                if (parsedChunk.error) {
                  throw new Error(parsedChunk.error);
                }
                if (parsedChunk.text) {
                  finalAIContent += parsedChunk.text;
                  setStreamedText(finalAIContent);

                  // Live-extract streaming images to update the current state
                  const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/;
                  const imgMatch = finalAIContent.match(imgMarkdownRegex);
                  if (imgMatch) {
                    const altText = imgMatch[1] || "SAM Generated Image";
                    const imageUrl = imgMatch[2];
                    setCurrentImageUrl(imageUrl);
                    setCurrentImagePrompt(altText);
                  }
                }
              } catch (err) {
                // Skips parsing error for non-complete slices
              }
            }
          }
        }

        // Add final finalized streamed response message
        const modelMsgId = generateId();
        const finalModelMessage: Message = {
          id: modelMsgId,
          role: "model",
          content: finalAIContent,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        // Extract any inline Pollinations images to update the current state
        const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/;
        const imgMatch = finalAIContent.match(imgMarkdownRegex);
        if (imgMatch) {
          const altText = imgMatch[1] || "SAM Generated Image";
          const imageUrl = imgMatch[2];
          setCurrentImageUrl(imageUrl);
          setCurrentImagePrompt(altText);
        }

        setSessions((prev) =>
          prev.map((s) =>
            s.id === originalSessionId ? { ...s, messages: [...s.messages, finalModelMessage] } : s
          )
        );

        setStreamedText("");
      } catch (err: any) {
        if (err.name === "AbortError" || err.message?.includes("aborted")) {
          // If aborted, clean up state silently and exit
          setIsStreaming(false);
          setStreamedText("");
          return;
        }
        const errId = generateId();
        const errMsg: Message = {
          id: errId,
          role: "model",
          content: `⚠️ Encountered a connectivity issue: ${err.message}. Please check API key status under secrets panels.`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setSessions((prev) =>
          prev.map((s) => (s.id === originalSessionId ? { ...s, messages: [...s.messages, errMsg] } : s))
        );
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    }
  };

  // Regenerate a specific response and replace it in the session message log
  const handleRegenerateResponse = async (messageId: string) => {
    const session = sessions.find((s) => s.id === currentSessionId);
    if (!session) return;

    const msgIdx = session.messages.findIndex((m) => m.id === messageId);
    if (msgIdx === -1) return;

    // Get history up to this model message (excluding this model message itself)
    const historyMessages = session.messages.slice(0, msgIdx);
    if (historyMessages.length === 0) return;

    handleStopSpeech();
    setRegeneratingMessageId(messageId);
    setIsStreaming(true);
    setStreamedText("");

    try {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: mapMessagesForApi(historyMessages),
          lang: assistantLanguage,
        }),
      });

      if (!response.body) {
        throw new Error("Streaming readable stream not supported in response.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let chunkAccumulator = "";
      let finalAIContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunkAccumulator += decoder.decode(value, { stream: true });
        const parts = chunkAccumulator.split("\n\n");
        chunkAccumulator = parts.pop() || "";

        for (const rawPart of parts) {
          if (rawPart.startsWith("data: ")) {
            const cleanedJSONStr = rawPart.replace("data: ", "").trim();
            if (cleanedJSONStr === "[DONE]") {
              continue;
            }
            try {
              const parsedChunk = JSON.parse(cleanedJSONStr);
              if (parsedChunk.error) {
                throw new Error(parsedChunk.error);
              }
              if (parsedChunk.text) {
                finalAIContent += parsedChunk.text;
                setStreamedText(finalAIContent);

                // Live-extract streaming images to update the current state
                const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/;
                const imgMatch = finalAIContent.match(imgMarkdownRegex);
                if (imgMatch) {
                  const altText = imgMatch[1] || "SAM Generated Image";
                  const imageUrl = imgMatch[2];
                  setCurrentImageUrl(imageUrl);
                  setCurrentImagePrompt(altText);
                }
              }
            } catch (err) {
              // Skips parsing error for non-complete slices
            }
          }
        }
      }

      // Extract any inline Pollinations images
      const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/;
      const imgMatch = finalAIContent.match(imgMarkdownRegex);
      if (imgMatch) {
        const altText = imgMatch[1] || "SAM Generated Image";
        const imageUrl = imgMatch[2];
        setCurrentImageUrl(imageUrl);
        setCurrentImagePrompt(altText);
      }

      // Update the specific message in place
      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? {
                ...s,
                messages: s.messages.map((m) =>
                  m.id === messageId
                    ? {
                        ...m,
                        content: finalAIContent,
                        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                      }
                    : m
                ),
              }
            : s
        )
      );

      setStreamedText("");
    } catch (err: any) {
      if (err.name === "AbortError" || err.message?.includes("aborted")) {
        setIsStreaming(false);
        setStreamedText("");
        return;
      }
      // Show connection issue message in place
      setSessions((prev) =>
        prev.map((s) =>
          s.id === currentSessionId
            ? {
                ...s,
                messages: s.messages.map((m) =>
                  m.id === messageId
                    ? {
                        ...m,
                        content: `⚠️ Encountered a connectivity issue during regeneration: ${err.message}. Please check connection.`,
                        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                      }
                    : m
                ),
              }
            : s
        )
      );
    } finally {
      setIsStreaming(false);
      setRegeneratingMessageId(null);
      abortControllerRef.current = null;
    }
  };

  // Create clean new chat session
  const handleNewChat = () => {
    handleStopSpeech();
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: `AI Loop ${sessions.length + 1}`,
      messages: [],
      created_at: new Date().toISOString(),
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newId);
    setCurrentImageUrl(null);
    setCurrentImagePrompt(null);
    setCurrentAnalysis(null);
    setActiveTab("chat");
  };

  // Deletes single conversation item
  const handleDeleteSession = (id: string) => {
    handleStopSpeech();
    const remaining = sessions.filter((s) => s.id !== id);
    if (remaining.length === 0) {
      const fallbackId = `session-${Date.now()}`;
      const fallback: ChatSession = {
        id: fallbackId,
        title: "New AI Session",
        messages: [],
        created_at: new Date().toISOString(),
      };
      setSessions([fallback]);
      setCurrentSessionId(fallbackId);
      reconstructWorkspaceContext(fallback);
    } else {
      setSessions(remaining);
      if (currentSessionId === id) {
        setCurrentSessionId(remaining[0].id);
        reconstructWorkspaceContext(remaining[0]);
      }
    }
  };

  const handleSelectSession = (id: string) => {
    handleStopSpeech();
    setCurrentSessionId(id);
    const target = sessions.find((s) => s.id === id);
    if (target) reconstructWorkspaceContext(target);
  };

  // Clears completely
  const handleClearAllMemory = () => {
    handleStopSpeech();
    localStorage.removeItem("sam_gpt_sessions");
    setupInitialSession();
    setCurrentImageUrl(null);
    setCurrentImagePrompt(null);
    setCurrentAnalysis(null);
    setActiveTab("chat");
  };

  // Prompt template inject helper buttons
  const triggerQuickButtonAction = (type: string) => {
    if (type === "image") {
      setInputText("Create image of a professional futuristic neon-cyberpunk robotic hummingbird");
    } else if (type === "news") {
      setActiveTab("preview");
      setActiveWorkTab("news");
      fetchNewsFeed();
    } else if (type === "assistant") {
      setActiveTab("preview");
      setActiveWorkTab("assistant");
    } else if (type === "code") {
      setInputText("Write code for ");
    }
  };

  return (
    <div className="w-full h-full bg-[#030712] flex items-center justify-center relative select-none">
      
      {/* Desktop simulated native device viewport wrapping (Responsive layout boundaries) */}
      <div
        id="native-responsive-frame"
        className="max-w-md w-full md:border md:border-slate-800/80 md:rounded-[36px] md:shadow-2xl md:my-4 h-full md:h-[94vh] bg-slate-950 relative overflow-hidden flex flex-col pointer-events-auto"
      >
        
        {/* Dynamic Mobile top status bar design details */}
        <div className="hidden md:flex justify-between items-center px-6 py-2 border-b border-slate-900 bg-slate-900/10 text-[10px] font-mono font-bold tracking-widest text-slate-500 rounded-t-[36px]">
          <span>SAM MOBILE</span>
          <div className="flex items-center gap-1.5 bg-blue-950/40 text-blue-400 border border-blue-900/40 px-2 py-0.5 rounded-full text-[9px]">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            2026 ACTIVE
          </div>
          <span>LTE 100%</span>
        </div>

        {/* Floating Side Drawer Selector integration */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          sessions={sessions}
          currentSessionId={currentSessionId}
          onSelectSession={handleSelectSession}
          onNewChat={handleNewChat}
          onDeleteSession={handleDeleteSession}
          voiceSynthesisEnabled={voiceSynthesisEnabled}
          setVoiceSynthesisEnabled={setVoiceSynthesisEnabled}
          assistantLanguage={assistantLanguage}
          setAssistantLanguage={setAssistantLanguage}
          onClearAll={handleClearAllMemory}
        />

        {/* Navigation Navbar (Menu button, Logo branding, Dual Tab layout switcher) */}
        <header className="p-3 bg-slate-950 border-b border-slate-900 flex items-center justify-between z-10 shrink-0">
          <div className="flex items-center gap-2">
            <button
              id="sidebar-trigger-btn"
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 rounded-xl hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer shadow-md"
              title="Open Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full flex items-center justify-center relative shadow border bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow border-white/10 shrink-0">
                <div className="w-3.5 h-3.5 rounded-full bg-slate-950/85 backdrop-blur-sm flex items-center justify-center border border-white/5 shadow-inner">
                  <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                </div>
              </div>
              <span className="font-sans font-bold text-sm tracking-tight text-white">SAM GPT</span>
            </div>
          </div>

          {/* Dual Toggle between Chat view and Preview Canvas Mode */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800/60 max-w-[190px]">
            <button
              id="toggle-app-chat"
              onClick={() => setActiveTab("chat")}
              className={`px-3 py-1 rounded-lg text-xs font-bold leading-none select-none transition-all duration-300 cursor-pointer ${
                activeTab === "chat"
                  ? "bg-slate-950 border border-slate-800 text-indigo-400 glow-text-cyan shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Chat
            </button>
            <button
              id="toggle-app-preview"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 rounded-lg text-xs font-bold leading-none select-none transition-all duration-300 cursor-pointer ${
                activeTab === "preview"
                  ? "bg-slate-950 border border-slate-800 text-indigo-400 glow-text-cyan shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Preview
            </button>
          </div>
        </header>

        {/* View Layout container switch */}
        <div className="flex-1 overflow-hidden relative min-h-0 flex flex-col">
          
          {/* VIEW 1: Core Chat Screen inside responsive native frame */}
          <div
            id="chat-view-container"
            className={`absolute inset-0 flex flex-col min-h-0 ${
              activeTab === "chat" ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
            } transition-opacity duration-300`}
          >
            {/* Scrollable chat conversations list */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin"
            >
              {currentSession && currentSession.messages.length === 0 ? (
                /* Home Launch screen with center glowing Orb animation */
                <div className="h-full flex flex-col items-center justify-center space-y-6 pt-12 pb-6 animate-fadeIn select-none">
                  
                  {/* Glowing orb centering frame */}
                  <div className="relative flex items-center justify-center py-6">
                    {/* Pulsing radial background waves */}
                    <div className="absolute w-44 h-44 rounded-full bg-indigo-500/10 blur-3xl animate-pulse" />
                    <div className="absolute w-28 h-28 rounded-full bg-blue-500/10 blur-2xl animate-pulse-slow" />
                    
                    {/* Master Animated Orb sphere as clickable button */}
                    <button
                      id="sam-voice-assistant-orb-btn"
                      onClick={() => {
                        if (voiceSynthesisEnabled) {
                          setVoiceSynthesisEnabled(false);
                          handleStopSpeech();
                        } else {
                          setVoiceSynthesisEnabled(true);
                           const helloMessageMap: Record<string, string> = {
                             en: "Hello! I am SAM, your voice assistant. I am now active and ready to gab! How can I help you today?",
                             ur: "السلام علیکم! میں سیم ہوں، آپ کا صوتی معاون۔ اب میں فعال اور گفتگو کے لیے تیار ہوں۔ آج میں آپ کی کیا مدد کر سکتا ہوں؟",
                             es: "¡Hola! Soy SAM, tu asistente de voz. Ahora estoy activo y listo para conversar. ¿Cómo te puedo ayudar hoy?",
                             fr: "Bonjour ! Je suis SAM, votre assistant vocal. Je suis maintenant actif et prêt à discuter. Comment puis-je vous aider aujourd'hui ?",
                             de: "Hallo! Ich bin SAM, Ihr Sprachassistent. Ich bin jetzt aktiv und bereit zu sprechen. Wie kann ich Ihnen heute helfen?",
                             hi: "नमस्ते! मैं सैम हूँ, आपका वॉयस असिस्टेंट। मैं अब सक्रिय हूँ और बात करने के लिए तैयार हूँ। आज मैं आपकी क्या सहायता कर सकता हूँ?",
                             zh: "您好！我是 SAM，您的语音助手。我现在已启用并准备好与您交流。今天我能为您做些什么？",
                             ar: "مرحباً! أنا سام، مساعدك الصوتي. أنا الآن نشط ومستعد لمساعدتك. كيف يمكنني مساعدتك اليوم؟",
                             ja: "こんにちは！私は音声アシスタントのSAMです。現在アクティブで、お話しする準備ができています。今日はどのようなご用件でしょうか？",
                             pt: "Olá! Eu sou o SAM, seu assistente de voz. Agora estou ativo e pronto para conversar. Como posso ajudar você hoje?",
                             ru: "Здравствуйте! Я SAM, ваш голосовой помощник. Теперь я активен и готов к общению. Чем я могу помочь вам сегодня?",
                             tr: "Merhaba! Ben sesli asistanınız SAM. Şu anda aktif ve konuşmaya hazırım. Bugün size nasıl yardımcı olabilirim?",
                             it: "Ciao! Sono SAM, il tuo assistente vocale. Ora sono attivo e pronto a parlare. Come posso aiutarti oggi?",
                             bn: "হ্যালো! আমি স্যাম, আপনার ভয়েস অ্যাসিস্ট্যান্ট। আমি এখন সক্রিয় এবং কথা বলার জন্য প্রস্তুত। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
                             ko: "안녕하세요! 저는 음성 비서 SAM입니다. 이제 활성화되어 대화할 준비가 되었습니다. 오늘 어떻게 도와드릴까요?"
                           };
                           const helloMsg = helloMessageMap[assistantLanguage] || helloMessageMap["en"];
                           const textSourceMsg: Message = {
                             id: `sam-greet-${Date.now()}`,
                             role: "model",
                             content: helloMsg,
                             timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                           };
                           setSessions((prevSessions) =>
                             prevSessions.map((session) => {
                               if (session.id === currentSessionId) {
                                 return {
                                   ...session,
                                   messages: [...session.messages, textSourceMsg],
                                 };
                               }
                               return session;
                             })
                           );
                           triggerTextSpeech(helloMsg, textSourceMsg.id);
                         }
                      }}
                      className={`w-20 h-20 rounded-full flex items-center justify-center relative shadow-lg border hover:scale-105 active:scale-95 transition-transform cursor-pointer ${
                        voiceSynthesisEnabled
                          ? "bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow shadow-indigo-500/20 border-white/10"
                          : "bg-gradient-to-tr from-slate-850 to-slate-950 border-slate-800 text-slate-500"
                      }`}
                      title={voiceSynthesisEnabled ? "Click to deactivate SAM" : "Click to activate SAM"}
                    >
                      {/* Inner glimmers */}
                      <div className="w-14 h-14 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center border border-white/5 shadow-inner">
                        <Sparkles className={`w-6 h-6 animate-spin-slow ${voiceSynthesisEnabled ? "text-indigo-400" : "text-slate-600"}`} />
                      </div>
                    </button>
                  </div>

                  <div className="text-center space-y-1">
                    <h1 className="font-sans font-extrabold text-xl text-white tracking-tight glow-text-cyan">
                      Welcome to SAM GPT
                    </h1>
                    <p className="text-xs text-slate-500 max-w-[280px] leading-relaxed mx-auto font-medium">
                      Your premium, next-generation mobile virtual assistant powered by Gemini 3.5.
                    </p>
                  </div>

                  {/* Desktop Quick Pill launch buttons */}
                  <div className="grid grid-cols-2 gap-3.5 max-w-[320px] w-full pt-4">
                    <button
                      id="pill-create-image"
                      onClick={() => triggerQuickButtonAction("image")}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-800/80 hover:border-indigo-500/35 bg-slate-900/20 hover:bg-slate-900/50 transition-all duration-300 gap-1.5 shadow-md hover:shadow-indigo-500/5 cursor-pointer"
                    >
                      <ImageIcon className="w-5 h-5 text-indigo-400" />
                      <span className="text-[11px] font-bold text-slate-300">Create Image</span>
                    </button>

                    <button
                      id="pill-latest-news"
                      onClick={() => triggerQuickButtonAction("news")}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-800/80 hover:border-indigo-500/35 bg-slate-900/20 hover:bg-slate-900/50 transition-all duration-300 gap-1.5 shadow-md hover:shadow-indigo-500/5 cursor-pointer"
                    >
                      <Newspaper className="w-5 h-5 text-blue-400" />
                      <span className="text-[11px] font-bold text-slate-300">Latest News</span>
                    </button>

                    <button
                      id="pill-infocentre"
                      onClick={() => triggerQuickButtonAction("assistant")}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-800/80 hover:border-indigo-500/35 bg-slate-900/20 hover:bg-slate-900/50 transition-all duration-300 gap-1.5 shadow-md hover:shadow-indigo-500/5 cursor-pointer"
                    >
                      <div className="w-5 h-5 rounded-full flex items-center justify-center relative shadow border bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow border-white/10 shrink-0">
                        <div className="w-3.5 h-3.5 rounded-full bg-slate-950/80 flex items-center justify-center">
                          <Sparkles className="w-2 h-2 text-indigo-400 animate-spin-slow" />
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-300">AI Infocentre</span>
                    </button>

                    <button
                      id="pill-write-code"
                      onClick={() => triggerQuickButtonAction("code")}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border border-slate-800/80 hover:border-indigo-500/35 bg-slate-900/20 hover:bg-slate-900/50 transition-all duration-300 gap-1.5 shadow-md hover:shadow-indigo-500/5 cursor-pointer"
                    >
                      <Terminal className="w-5 h-5 text-indigo-400" />
                      <span className="text-[11px] font-bold text-slate-300">Write Code</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Standard dynamic dialogue timeline list render */
                <div className="space-y-4 pt-2">
                  {currentSession?.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 max-w-[85%] ${
                        msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                      }`}
                    >
                      {/* Message avatar badges */}
                      {msg.role === "user" ? (
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-slate-800 bg-slate-800 shadow-md">
                          <User className="w-3.5 h-3.5 text-slate-300" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full flex items-center justify-center relative shadow-md border bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow border-white/10 shrink-0">
                          <div className="w-5 h-5 rounded-full bg-slate-950/85 backdrop-blur-md flex items-center justify-center border border-white/5 shadow-inner">
                            <Sparkles className="w-2.5 h-2.5 text-indigo-400 animate-spin-slow" />
                          </div>
                        </div>
                      )}

                      {/* Dialogue balloon */}
                      <div className={`flex flex-col space-y-1.5 rounded-2xl p-3 text-xs leading-relaxed shadow-md border ${
                        msg.role === "user"
                          ? "bg-slate-900 border-slate-800 text-slate-200"
                          : "bg-slate-950/80 border-slate-900/80 text-slate-300"
                      }`}>
                        
                        {/* Text Message with image layouts inside */}
                        {msg.imageUrl && (
                          <div className="space-y-2 mb-2">
                            {msg.imageUrl.startsWith("data:") ? (
                              <div className="relative group max-w-sm rounded-xl overflow-hidden border border-slate-800 bg-slate-950/40 shadow-lg">
                                <img
                                  src={msg.imageUrl}
                                  alt={msg.attachedFileName || "Uploaded preview"}
                                  className="max-w-full max-h-64 rounded-xl object-contain block"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm text-[10px] text-slate-300 px-2 py-0.5 rounded-md border border-slate-800 font-mono">
                                  IMAGE
                                </div>
                              </div>
                            ) : (
                              <MarkdownImage
                                imageUrl={msg.imageUrl}
                                altText="Render output"
                              />
                            )}
                          </div>
                        )}

                        {/* Video attachments inside balloon */}
                        {msg.videoUrl && (
                          <div className="space-y-2 mb-2">
                            <div className="relative group max-w-sm rounded-xl overflow-hidden border border-slate-800 bg-slate-950/40 shadow-lg">
                              <video
                                src={msg.videoUrl}
                                controls
                                className="max-w-full max-h-64 rounded-xl object-contain block"
                              />
                              <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm text-[10px] text-slate-300 px-2 py-0.5 rounded-md border border-slate-800 font-mono">
                                VIDEO
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Document attachments inside balloon */}
                        {msg.attachedFileType === "document" && msg.attachedFileName && (
                          <div className="mb-2 p-3 bg-slate-950/60 rounded-xl border border-slate-850 flex flex-col gap-2 max-w-sm animate-fadeIn">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4 text-indigo-400" />
                              </div>
                              <div className="min-w-0 pr-2">
                                <div className="text-xs font-bold text-slate-200 truncate">{msg.attachedFileName}</div>
                                <div className="text-[10px] text-slate-500 font-mono font-medium uppercase">Document</div>
                              </div>
                            </div>
                            {msg.attachedFileContent && (
                              <div className="text-[10px] font-mono text-slate-400 bg-slate-900/50 p-2 rounded-lg max-h-24 overflow-y-auto border border-slate-850/40 leading-normal scrollbar-thin">
                                {msg.attachedFileContent.slice(0, 1000)}
                                {msg.attachedFileContent.length > 1000 && " ... (truncated)"}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Rendering Markdown snippets elegantly */}
                        <div className="space-y-1 prose prose-invert font-normal tracking-wide whitespace-pre-wrap">
                          {renderMessageContent(msg.content)}
                        </div>

                        {/* Speech Synthesis equalizer triggers on message balloons */}
                        {msg.role === "model" && (() => {
                          const imgMarkdownRegex = /!\[(.*?)\]\((https?:\/\/image\.pollinations\.ai\/[^\s\)]+)\)/;
                          let msgImageUrl = msg.imageUrl || "";
                          let msgImagePrompt = "";
                          if (msg.content) {
                            const inlineMatch = msg.content.match(imgMarkdownRegex);
                            if (inlineMatch) {
                              msgImagePrompt = inlineMatch[1];
                              msgImageUrl = inlineMatch[2];
                            }
                          }
                          const isImageMsg = !!(msg.imageUrl || msgImageUrl);

                          if (isImageMsg) {
                            return (
                              <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-900/60 mt-2 text-[10px]">
                                {/* Download Button */}
                                <button
                                  onClick={() => {
                                    if (msgImageUrl) {
                                      setDownloadingMsgId(msg.id);
                                      handleDownloadChatImage(msgImageUrl, msgImagePrompt).finally(() => {
                                        setTimeout(() => setDownloadingMsgId(null), 1500);
                                      });
                                    }
                                  }}
                                  className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center gap-1 ${
                                    downloadingMsgId === msg.id
                                      ? "bg-emerald-500/10 text-emerald-400"
                                      : "text-slate-500 hover:bg-slate-900 hover:text-indigo-400"
                                  }`}
                                  title="Download Image"
                                >
                                  {downloadingMsgId === msg.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                                      <span className="text-[9px] text-emerald-400 font-medium font-sans">Downloading...</span>
                                    </>
                                  ) : (
                                    <Download className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                {/* Like button */}
                                <button
                                  onClick={() => {
                                    setFeedbackMap(prev => ({
                                      ...prev,
                                      [msg.id]: prev[msg.id] === "like" ? undefined : "like" as any
                                    }));
                                  }}
                                  className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center ${
                                    feedbackMap[msg.id] === "like"
                                      ? "bg-indigo-500/10 text-indigo-400"
                                      : "text-slate-500 hover:bg-slate-900 hover:text-indigo-400"
                                  }`}
                                  title="Like"
                                >
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                </button>

                                {/* Dislike button */}
                                <button
                                  onClick={() => {
                                    setFeedbackMap(prev => ({
                                      ...prev,
                                      [msg.id]: prev[msg.id] === "dislike" ? undefined : "dislike" as any
                                    }));
                                    if (msgImageUrl) {
                                      handleRegenerateImageMessage(msg.id, msgImageUrl);
                                    }
                                  }}
                                  className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center ${
                                    feedbackMap[msg.id] === "dislike"
                                      ? "bg-rose-500/10 text-rose-400"
                                      : "text-slate-500 hover:bg-slate-900 hover:text-indigo-450"
                                  }`}
                                  title="Dislike and Regenerate"
                                >
                                  <ThumbsDown className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            );
                          }

                          return (
                            <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-900/60 mt-2 text-[10px]">
                              {/* Copy button */}
                              <button
                                onClick={() => {
                                  try {
                                    navigator.clipboard.writeText(msg.content);
                                    setCopiedMessageId(msg.id);
                                    setTimeout(() => {
                                      setCopiedMessageId(null);
                                    }, 1500);
                                  } catch (_) {}
                                }}
                                className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center gap-1 ${
                                  copiedMessageId === msg.id
                                    ? "bg-emerald-500/10 text-emerald-400"
                                    : "text-slate-500 hover:bg-slate-900 hover:text-indigo-400"
                                }`}
                                title="Copy response text"
                              >
                                {copiedMessageId === msg.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                                    <span className="text-[9px] text-emerald-400 font-medium font-sans">Copied!</span>
                                  </>
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>

                              {/* Like button */}
                              <button
                                onClick={() => {
                                  setFeedbackMap(prev => ({
                                    ...prev,
                                    [msg.id]: prev[msg.id] === "like" ? undefined : "like" as any
                                  }));
                                }}
                                className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center ${
                                  feedbackMap[msg.id] === "like"
                                    ? "bg-indigo-500/10 text-indigo-400"
                                    : "text-slate-500 hover:bg-slate-900 hover:text-indigo-400"
                                }`}
                                title="Like"
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                              </button>

                              {/* Dislike button */}
                              <button
                                onClick={() => {
                                  setFeedbackMap(prev => ({
                                    ...prev,
                                    [msg.id]: prev[msg.id] === "dislike" ? undefined : "dislike" as any
                                  }));
                                  if (regeneratingMessageId !== msg.id) {
                                    handleRegenerateResponse(msg.id);
                                  }
                                }}
                                disabled={regeneratingMessageId === msg.id}
                                className={`p-1.5 rounded-md transition-colors border border-transparent cursor-pointer flex items-center ${
                                  feedbackMap[msg.id] === "dislike"
                                    ? "bg-rose-500/10 text-rose-400"
                                    : "text-slate-500 hover:bg-slate-900 hover:text-rose-400"
                                } ${regeneratingMessageId === msg.id ? "opacity-50 cursor-not-allowed" : ""}`}
                                title="Dislike and Regenerate"
                              >
                                {regeneratingMessageId === msg.id ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-450" />
                                ) : (
                                  <ThumbsDown className="w-3.5 h-3.5" />
                                )}
                              </button>

                              {/* Speak readout button */}
                              <button
                                id={`speak-bubble-btn-${msg.id}`}
                                onClick={() => {
                                  if (isTTSPlaying && speakingMessageId === msg.id) {
                                    handleStopSpeech();
                                  } else {
                                    handleStopSpeech();
                                    // Slight timeout to ensure synchronous clean-up releases Web Audio context cleanly
                                    setTimeout(() => {
                                      triggerTextSpeech(msg.content, msg.id);
                                    }, 50);
                                  }
                                }}
                                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                  isTTSPlaying && speakingMessageId === msg.id
                                    ? "bg-rose-500/15 border border-rose-500/25 text-rose-400 hover:bg-rose-500/25"
                                    : "hover:bg-slate-900 border border-transparent text-slate-400 hover:text-indigo-400"
                                }`}
                                title={isTTSPlaying && speakingMessageId === msg.id ? "Stop voice readout" : "Speak text readout"}
                              >
                                {isTTSPlaying && speakingMessageId === msg.id ? (
                                  <VolumeX className="w-3.5 h-3.5 animate-pulse text-rose-450" />
                                ) : (
                                  <Volume2 className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          );
                        })()}
                      </div>
                    </div>
                  ))}

                  {/* Real-time streaming response render block */}
                  {isStreaming && streamedText && (
                    <div className="flex gap-2.5 max-w-[85%] mr-auto animate-fadeIn">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center relative shadow-md border bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow border-white/10 shrink-0">
                        <div className="w-5 h-5 rounded-full bg-slate-950/85 backdrop-blur-md flex items-center justify-center border border-white/5 shadow-inner">
                          <Sparkles className="w-2.5 h-2.5 text-indigo-400 animate-spin-slow" />
                        </div>
                      </div>
                      <div className="flex flex-col space-y-1 rounded-2xl p-3 text-xs leading-relaxed bg-slate-950 border border-slate-900 text-slate-300 shadow-md w-full">
                        <div className="font-normal tracking-wide space-y-1">
                          {renderMessageContent(streamedText)}
                          <span className="inline-block w-1.5 h-3 bg-indigo-500 animate-pulse ml-1" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Waiting shimmers */}
                  {isStreaming && !streamedText && (
                    <div className="flex gap-2.5 max-w-[85%] mr-auto animate-pulse">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center relative shadow-md border bg-gradient-to-tr from-blue-500 to-indigo-600 animate-orb-glow border-white/10 shrink-0">
                        <div className="w-5 h-5 rounded-full bg-slate-950/85 backdrop-blur-md flex items-center justify-center border border-white/5 shadow-inner">
                          <RefreshCw className="w-2.5 h-2.5 text-indigo-400 animate-spin" />
                        </div>
                      </div>
                      <div className="w-48 h-12 rounded-2xl bg-slate-900/40 border border-slate-900 animate-shimmer" />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Active Voice readout wave visualizer overlay overlay */}
            {isTTSPlaying && (
              <div className="px-5 py-2.5 bg-indigo-950/20 border-t border-b border-indigo-900/30 flex items-center animate-fadeIn shrink-0">
                <div className="flex items-center gap-3">
                  {/* Speech synthetic waves visual bars */}
                  <div className="flex gap-1 items-end h-8">
                     {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, idx) => (
                      <span
                        key={idx}
                        className="voice-bar w-0.5 bg-indigo-400 rounded-full"
                        style={{
                          animationDelay: `${idx * 0.12}s`,
                          height: `${val * 4}px`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-indigo-400 font-bold font-mono tracking-wider animate-pulse">
                    SAM GPT AUDIO VOICE READING...
                  </span>
                </div>
              </div>
            )}

            {/* App bottom message input panel */}
            <div className="p-3 bg-slate-950 border-t border-slate-900 shrink-0">
              
              {/* WhatsApp-Style Attachment Preview Bubble */}
              {attachedFile && (
                <div className="relative mb-2.5 p-2 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between gap-3 shadow-lg backdrop-blur-md animate-fadeIn">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Visual Preview */}
                    {attachedFile.type === "photo" && attachedFile.dataUrl ? (
                      <div className="relative w-12 h-12 rounded-lg border border-slate-800 overflow-hidden bg-slate-950 shrink-0 shadow-inner flex items-center justify-center">
                        <img
                          src={attachedFile.dataUrl}
                          alt="Thumbnail preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : attachedFile.type === "video" && attachedFile.dataUrl ? (
                      <div className="relative w-12 h-12 rounded-lg border border-slate-800 overflow-hidden bg-slate-950 shrink-0 shadow-inner flex items-center justify-center">
                        <video
                          src={attachedFile.dataUrl}
                          className="w-full h-full object-cover"
                          muted
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                          <Video className="w-3.5 h-3.5 text-cyan-400" />
                        </div>
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center shrink-0 shadow-sm">
                        <FileText className="w-5 h-5 text-indigo-400" />
                      </div>
                    )}

                    {/* Metadata detail names */}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-300 truncate tracking-wide">
                        {attachedFile.name}
                      </div>
                      <div className="text-[10px] text-slate-500 capitalize font-medium flex items-center gap-1">
                        {attachedFile.type === "photo" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />}
                        {attachedFile.type === "video" && <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block animate-pulse" />}
                        {attachedFile.type === "document" && <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block animate-pulse" />}
                        {attachedFile.type} Selected
                      </div>
                    </div>
                  </div>

                  {/* Detach / Clear action button */}
                  <button
                    type="button"
                    onClick={removeAttachedFile}
                    className="p-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-all cursor-pointer shadow-md"
                    title="Remove attachment"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Core bar widgets */}
              <div className="flex gap-2 items-center">
                {/* File Attachment hidden input & visual button */}
                <input
                  type="file"
                  id="uploaded-telemetry-file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleAttachmentUpload}
                />
                <div className="relative" ref={attachmentMenuRef}>
                  <button
                    id="trigger-attaching-btn"
                    type="button"
                    onClick={() => setAttachmentMenuOpen(!attachmentMenuOpen)}
                    className={`p-2 rounded-xl border transition-all duration-200 shadow-md cursor-pointer ${
                      attachmentMenuOpen 
                        ? "bg-indigo-600 border-indigo-505 text-white" 
                        : "border-slate-850 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white"
                    }`}
                    title="Attach File"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  {/* Attachment Type Selector Popover */}
                  {attachmentMenuOpen && (
                    <div className="absolute bottom-12 left-0 z-50 w-44 rounded-xl border border-slate-800 bg-slate-950 p-1.5 shadow-2xl animate-fadeIn">
                      <div className="text-[10px] font-bold text-slate-500 px-2.5 py-1 uppercase tracking-wider">
                        Attach Content
                      </div>
                      <div className="space-y-0.5 mt-1">
                        <button
                          type="button"
                          onClick={() => triggerFileSelect("photo")}
                          className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 text-xs rounded-lg text-slate-300 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                        >
                          <ImageIcon className="w-4 h-4 text-emerald-400" />
                          <span className="font-medium">Photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerFileSelect("video")}
                          className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 text-xs rounded-lg text-slate-300 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                        >
                          <Video className="w-4 h-4 text-cyan-400" />
                          <span className="font-medium">Video</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerFileSelect("document")}
                          className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 text-xs rounded-lg text-slate-300 hover:bg-slate-900 hover:text-white transition-all cursor-pointer"
                        >
                          <FileText className="w-4 h-4 text-indigo-400" />
                          <span className="font-medium">Document</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Primary input box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendPrompt();
                  }}
                  className="flex-1 flex gap-1.5 items-center relative"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Message SAM GPT or design prompts..."
                    className="w-full text-xs py-2 px-3 bg-slate-900 hover:bg-slate-900/80 focus:bg-slate-900 border border-slate-800/80 focus:border-indigo-500/50 rounded-xl text-white outline-none placeholder:text-slate-500 transition-all pr-12 font-medium"
                    disabled={isStreaming}
                  />

                  {/* Built-in responsive Microphone Voice triggers */}
                  <button
                    id="mic-listening-btn"
                    type="button"
                    onClick={handleMicrophoneListen}
                    className={`absolute right-1 px-2.5 py-1.5 rounded-lg text-slate-400 transition-all cursor-pointer ${
                      isSTTListening
                        ? "text-rose-400 bg-rose-500/10 animate-pulse scale-105"
                        : "hover:text-white"
                    }`}
                    title={isSTTListening ? "Listening - Press to stop" : "Speak to text"}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </form>

                {/* Dispatch prompt command buttons */}
                <button
                  id="send-prompt-btn"
                  onClick={() => handleSendPrompt()}
                  className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md shadow-indigo-500/20 text-white transition-all cursor-pointer hover:scale-105"
                  title="Send dialogue"
                  disabled={isStreaming}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Instruction footnotes */}
              <p className="text-[9px] text-slate-600 mt-2 text-center leading-tight">
                SAM GPT can output error fallback rendering metrics if API limits trigger.
              </p>
            </div>
          </div>

          {/* VIEW 2: Complete Workspace / Preview Panel inside container frame */}
          <div
            id="preview-view-container"
            className={`absolute inset-0 flex flex-col min-h-0 ${
              activeTab === "preview" ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
            } transition-opacity duration-300`}
          >
            <PreviewWorkspace
              currentAnalysis={currentAnalysis}
              newsItems={newsItems}
              loadingNews={loadingNews}
              onRefreshNews={fetchNewsFeed}
              activeWorkTab={activeWorkTab}
              setActiveWorkTab={setActiveWorkTab}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
