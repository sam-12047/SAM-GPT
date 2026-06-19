/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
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
  Bot,
  User,
  ExternalLink,
  MessageSquare,
  RefreshCw,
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

// Global helper to parse and render text converting URLs to clickable links
const renderMessageContent = (content: string) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = content.split(urlRegex);
  return parts.map((part, index) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-cyan-300 hover:underline font-semibold font-mono break-all inline-flex items-center gap-0.5"
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

export default function App() {
  // Navigation & UI Layout state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "preview">("chat");
  const [activeWorkTab, setActiveWorkTab] = useState<"image" | "news" | "hacking" | "math" | "assistant">("assistant");

  // Chat Memory persistence
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [inputText, setInputText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");

  // Input Attaching text/csv telemetry
  const [attachedFile, setAttachedFile] = useState<{ name: string; content: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  // Extract previews from message history to setup active Preview panels
  const reconstructWorkspaceContext = (session: ChatSession) => {
    if (!session || !session.messages) return;
    const reversedMsg = [...session.messages].reverse();
    // Seek image messages
    const imageMsg = reversedMsg.find((m) => m.isImage && m.imageUrl);
    if (imageMsg) {
      setCurrentImageUrl(imageMsg.imageUrl || null);
      setCurrentImagePrompt(imageMsg.content);
    } else {
      setCurrentImageUrl(null);
      setCurrentImagePrompt(null);
    }
    // Seek CSV/text data analyst summaries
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
    abortSpeechRef.current = false;
    setIsTTSPlaying(true);
    if (messageId) {
      setSpeakingMessageId(messageId);
    } else {
      setSpeakingMessageId(null);
    }

    try {
      // First try our advanced server-side speech generation API
      const response = await fetch("/api/speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text, lang: assistantLanguage }),
      });
      const data = await response.json();

      if (data.audio) {
        // Stop any currently playing audio before starting a new one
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

        // Decode and play PCM audio via Web Audio API browser client
        const audioData = atob(data.audio);
        const arrayBuffer = new ArrayBuffer(audioData.length);
        const view = new Uint8Array(arrayBuffer);
        for (let i = 0; i < audioData.length; i++) {
          view[i] = audioData.charCodeAt(i);
        }

        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({
          sampleRate: 24000,
        });
        activeAudioCtxRef.current = audioCtx;

        const buffer = audioCtx.createBuffer(1, view.length / 2, 24000);
        const channelData = buffer.getChannelData(0);
        
        // Convert little-endian 16-bit PCM to float values
        const dataView = new DataView(arrayBuffer);
        for (let i = 0; i < channelData.length; i++) {
          channelData[i] = dataView.getInt16(i * 2, true) / 32768.0;
        }

        const source = audioCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(audioCtx.destination);
        
        activeAudioSourceRef.current = source;
        source.start();

        return new Promise<void>((resolve) => {
          source.onended = () => {
            setIsTTSPlaying(false);
            setSpeakingMessageId(null);
            if (activeAudioSourceRef.current === source) {
              activeAudioSourceRef.current = null;
            }
            resolve();
          };
        });
      }
    } catch (e) {
      console.warn("Express server TTS endpoint error. Initiating browser voice synth fallback:", e);
    }

    // Secondary local fallback synthesis with zero latency overhead
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      // Remove Markdown ticks & brackets for pleasant listening
      const voiceFriendly = text
        .replace(/[*_#`\[\]]/g, "");

      const utterance = new SpeechSynthesisUtterance(voiceFriendly);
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
      utterance.lang = localLangMap[assistantLanguage] || "en-US";
      utterance.rate = 1.15;
      utterance.pitch = 1.0;

      return new Promise<void>((resolve) => {
        utterance.onend = () => {
          setIsTTSPlaying(false);
          setSpeakingMessageId(null);
          resolve();
        };
        utterance.onerror = () => {
          setIsTTSPlaying(false);
          setSpeakingMessageId(null);
          resolve();
        };
        window.speechSynthesis.speak(utterance);
      });
    } else {
      setIsTTSPlaying(false);
      setSpeakingMessageId(null);
      return Promise.resolve();
    }
  };

  const handleStopSpeech = () => {
    abortSpeechRef.current = true;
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

  // Hidden attachment handler (Loads local structural analytics CSVs/text)
  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setAttachedFile({
        name: file.name,
        content: text,
      });
      // Alert confirmation to look native
      setInputText(`Analyze Data inside the uploaded file: "${file.name}"`);
    };
    reader.readAsText(file);
  };

  // Clear attached data
  const removeAttachedFile = () => {
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setInputText("");
  };

  // Generate unique ID
  const generateId = () => `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Core Send/Dispatch query logic (Bridges AI routes)
  const handleSendPrompt = async (forcedPrompt?: string) => {
    const textQuery = forcedPrompt || inputText;
    if (!textQuery.trim() && !attachedFile) return;

    const lowerQuery = textQuery.toLowerCase();
    const isImageQuery = lowerQuery.startsWith("create image") ||
                        lowerQuery.startsWith("generate image") ||
                        lowerQuery.startsWith("create a image") ||
                        lowerQuery.startsWith("create an image") ||
                        lowerQuery.startsWith("create picture") ||
                        lowerQuery.startsWith("create a picture") ||
                        lowerQuery.startsWith("generate picture") ||
                        lowerQuery.startsWith("generate a picture") ||
                        lowerQuery.includes("create image of") ||
                        lowerQuery.includes("generate image of") ||
                        lowerQuery.includes("create a image of") ||
                        lowerQuery.includes("create an image of") ||
                        lowerQuery.includes("create picture of") ||
                        lowerQuery.includes("create a picture of") ||
                        lowerQuery.includes("generate picture of") ||
                        lowerQuery.includes("generate a picture of") ||
                        lowerQuery.startsWith("draw ") ||
                        lowerQuery.startsWith("paint ") ||
                        lowerQuery.startsWith("picture of ") ||
                        lowerQuery.startsWith("image of ");
    let finalContent = textQuery;
    if (attachedFile) {
      finalContent = `${textQuery}\n\n[Injected Attached Content: "${attachedFile.name}"]\n${attachedFile.content}`;
    }

    setInputText("");
    const userMsgId = generateId();

    const newUserMessage: Message = {
      id: userMsgId,
      role: "user",
      content: finalContent,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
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
      setActiveTab("preview");
      setActiveWorkTab("image");
      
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
      if (lowerParsed.includes("2d")) {
        targetStyle = "2d";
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

        if (voiceSynthesisEnabled) {
          triggerTextSpeech(`I have completed creating the image in ${styleText} style based on your prompt.`, modelMsgId);
        }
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
            messages: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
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

        // Words / sentence queue for real-time streaming speech
        let lastSpokenIndex = 0;
        let speechQueue: string[] = [];
        let processingQueue = false;

        const speakNextFromQueue = async () => {
          if (processingQueue) return;
          processingQueue = true;
          while (speechQueue.length > 0) {
            if (abortSpeechRef.current) {
              speechQueue = [];
              break;
            }
            const nextText = speechQueue.shift();
            if (nextText) {
              await triggerTextSpeech(nextText, "streaming-speech");
            }
          }
          processingQueue = false;
        };

        const checkSpeechSentence = () => {
          if (!voiceSynthesisEnabled) return;
          if (abortSpeechRef.current) return;
          const remainingText = finalAIContent.substring(lastSpokenIndex);
          // Split ONLY on actual sentence boundaries (. ! ? \n) to prevent tiny choppy fragments
          const sentenceRegex = /[^.!?\n]+[.!?\n]+/g;
          let match;
          let lastMatchEnd = 0;
          while ((match = sentenceRegex.exec(remainingText)) !== null) {
            const sentence = match[0].trim();
            if (sentence.length > 1) {
              speechQueue.push(sentence);
              lastMatchEnd = match.index + match[0].length;
            }
          }
          if (lastMatchEnd > 0) {
            lastSpokenIndex += lastMatchEnd;
            speakNextFromQueue();
          }
        };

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
                  checkSpeechSentence();
                }
              } catch (err) {
                // Skips parsing error for non-complete slices
              }
            }
          }
        }

        // Wait briefly for any ongoing queue or speak leftover
        if (voiceSynthesisEnabled && !abortSpeechRef.current) {
          const remainingText = finalAIContent.substring(lastSpokenIndex).trim();
          if (remainingText.length > 0) {
            speechQueue.push(remainingText);
          }
          speakNextFromQueue();
        }

        // Add final finalized streamed response message
        const modelMsgId = generateId();
        const finalModelMessage: Message = {
          id: modelMsgId,
          role: "model",
          content: finalAIContent,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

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

  // Create clean new chat session
  const handleNewChat = () => {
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
    setCurrentSessionId(id);
    const target = sessions.find((s) => s.id === id);
    if (target) reconstructWorkspaceContext(target);
  };

  // Clears completely
  const handleClearAllMemory = () => {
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
            <div className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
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
                      <Bot className="w-5 h-5 text-indigo-400" />
                      <span className="text-[11px] font-bold text-slate-300">AI Infocentre</span>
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
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-slate-800 shadow-md ${
                        msg.role === "user" ? "bg-slate-800" : "bg-gradient-to-tr from-indigo-950/60 to-slate-950"
                      }`}>
                        {msg.role === "user" ? (
                          <User className="w-3.5 h-3.5 text-slate-300" />
                        ) : (
                          <Bot className="w-3.5 h-3.5 text-indigo-400" />
                        )}
                      </div>

                      {/* Dialogue balloon */}
                      <div className={`flex flex-col space-y-1.5 rounded-2xl p-3 text-xs leading-relaxed shadow-md border ${
                        msg.role === "user"
                          ? "bg-slate-900 border-slate-800 text-slate-200"
                          : "bg-slate-950/80 border-slate-900/80 text-slate-300"
                      }`}>
                        
                        {/* Text Message with image layouts inside */}
                        {msg.imageUrl && (
                          <div className="space-y-2 mb-2">
                            <div className="rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 max-w-[200px] aspect-square flex items-center justify-center">
                              <img
                                src={msg.imageUrl}
                                alt="Render output"
                                className="object-cover w-full h-full cursor-zoom-in"
                                onClick={() => {
                                  setActiveTab("preview");
                                  setActiveWorkTab("image");
                                  reconstructWorkspaceContext(currentSession);
                                }}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        )}

                        {/* Rendering Markdown snippets elegantly */}
                        <div className="space-y-1 prose prose-invert font-normal tracking-wide whitespace-pre-wrap">
                          {renderMessageContent(msg.content)}
                        </div>

                        {/* Speech Synthesis equalizer triggers on message balloons */}
                        {msg.role === "model" && (
                          <div className="flex items-center justify-between pt-2 border-t border-slate-900/60 mt-2 text-[10px]">
                            <span className="text-slate-500 font-mono">
                              SAM Voice Assistant
                            </span>
                            <div className="flex items-center gap-1.5">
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
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Real-time streaming response render block */}
                  {isStreaming && streamedText && (
                    <div className="flex gap-2.5 max-w-[85%] mr-auto animate-fadeIn">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-slate-800 bg-gradient-to-tr from-indigo-950/60 to-slate-950 shadow-md">
                        <Bot className="w-3.5 h-3.5 text-indigo-400 animate-spin-slow" />
                      </div>
                      <div className="flex flex-col space-y-1 rounded-2xl p-3 text-xs leading-relaxed bg-slate-950 border border-slate-900 text-slate-300 shadow-md">
                        <div className="whitespace-pre-wrap font-normal tracking-wide">
                          {streamedText}
                          <span className="inline-block w-1.5 h-3.5 ml-1 bg-indigo-500 animate-pulse" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Waiting shimmers */}
                  {isStreaming && !streamedText && (
                    <div className="flex gap-2.5 max-w-[85%] mr-auto animate-pulse">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-slate-800 bg-gradient-to-tr from-indigo-950/60 to-slate-950 shadow-md">
                        <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                      </div>
                      <div className="w-48 h-12 rounded-2xl bg-slate-900/40 border border-slate-900 animate-shimmer" />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Active Voice readout wave visualizer overlay overlay */}
            {isTTSPlaying && (
              <div className="px-5 py-2.5 bg-indigo-950/20 border-t border-b border-indigo-900/30 flex items-center justify-between animate-fadeIn shrink-0">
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
                <button
                  id="stop-audio-speech-btn"
                  onClick={handleStopSpeech}
                  className="p-1 px-2.5 rounded-lg border border-indigo-800/60 bg-slate-950 hover:bg-rose-950 hover:text-rose-400 hover:border-transparent text-slate-300 transition-all text-[10px] font-bold cursor-pointer"
                >
                  Mute Voice
                </button>
              </div>
            )}

            {/* App bottom message input panel */}
            <div className="p-3 bg-slate-950 border-t border-slate-900 shrink-0">
              
              {/* Telemetry attachment metadata indicators */}
              {attachedFile && (
                <div className="p-2 mb-2 rounded-xl bg-slate-900 flex items-center justify-between border border-slate-800 animate-fadeIn">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-indigo-400 shrink-0 animate-pulse" />
                    <span className="text-xs font-mono font-medium text-slate-300 truncate">
                      {attachedFile.name}
                    </span>
                  </div>
                  <button
                    id="clear-attachment-btn"
                    onClick={removeAttachedFile}
                    className="p-1 text-slate-500 hover:text-white rounded hover:bg-slate-800 transition-colors cursor-pointer"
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
                  accept=".txt,.json"
                  onChange={handleAttachmentUpload}
                />
                <button
                  id="trigger-attaching-btn"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-xl border border-slate-850 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white shadow-md cursor-pointer transition-all"
                  title="Attach text or JSON file"
                >
                  <Paperclip className="w-4 h-4" />
                </button>

                {/* Voice mute / unmute speech button */}
                <button
                  id="voice-mute-toggle-btn"
                  type="button"
                  onClick={() => {
                    const nextVal = !voiceSynthesisEnabled;
                    setVoiceSynthesisEnabled(nextVal);
                    if (!nextVal) {
                      handleStopSpeech();
                    }
                  }}
                  className={`p-2 rounded-xl border shadow-md cursor-pointer transition-all ${
                    voiceSynthesisEnabled
                      ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20 animate-pulse"
                  }`}
                  title={voiceSynthesisEnabled ? "Mute automatic speech output" : "Unmute automatic speech output"}
                >
                  {voiceSynthesisEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>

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
              currentImageUrl={currentImageUrl}
              currentImagePrompt={currentImagePrompt}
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
