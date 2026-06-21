import React, { useState, useRef } from "react";
import { MessageSquare, Plus, Trash2, X, Settings, Volume2, VolumeX, Sparkles, Database } from "lucide-react";
import { ChatSession } from "../types";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  voiceSynthesisEnabled: boolean;
  setVoiceSynthesisEnabled: (enabled: boolean) => void;
  assistantLanguage: string;
  setAssistantLanguage: (lang: string) => void;
  onClearAll: () => void;
}

export default function Sidebar({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  voiceSynthesisEnabled,
  setVoiceSynthesisEnabled,
  assistantLanguage,
  setAssistantLanguage,
  onClearAll,
}: SidebarProps) {
  const [showSettings, setShowSettings] = useState(false);

  // States for delete confirmation modal triggered by clicks or hover/presses
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [deleteTargetTitle, setDeleteTargetTitle] = useState<string>("");

  // Refs for tracking long-press and tap sequences with absolute precision
  const pressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const pressStartTimeRef = useRef<number>(0);
  const isLongPressActiveRef = useRef<boolean>(false);
  const isMovedRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);

  const startPress = (id: string, title: string, e: React.PointerEvent) => {
    // Only handle primary click
    if (e.pointerType === "mouse" && e.button !== 0) return;
    
    isMovedRef.current = false;
    isLongPressActiveRef.current = false;
    pressStartTimeRef.current = Date.now();
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;

    if (pressTimerRef.current) clearTimeout(pressTimerRef.current);

    pressTimerRef.current = setTimeout(() => {
      if (!isMovedRef.current) {
        isLongPressActiveRef.current = true;
        setDeleteTargetId(id);
        setDeleteTargetTitle(title);
      }
    }, 600); // 600ms hold time for long press
  };

  const movePress = (e: React.PointerEvent) => {
    if (isMovedRef.current) return;
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;
    if (Math.sqrt(dx * dx + dy * dy) > 10) {
      isMovedRef.current = true;
      if (pressTimerRef.current) {
        clearTimeout(pressTimerRef.current);
        pressTimerRef.current = null;
      }
    }
  };

  const cancelPress = () => {
    if (pressTimerRef.current) {
      clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 transition-opacity duration-300 pointer-events-auto"
          onClick={onClose}
        />
      )}

      {/* Slide-out Panel */}
      <div
        id="sidebar-container"
        className={`fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-slate-950/95 border-r border-slate-800/80 z-50 flex flex-col transition-transform duration-300 ease-out transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div>
              <h2 className="font-sans font-bold text-gray-100 tracking-tight leading-tight">SAM GPT</h2>
              <p className="text-[10px] font-mono text-cyan-400">v3.5 Quantum</p>
            </div>
          </div>
          <button
            id="close-sidebar-button"
            className="p-1 px-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action button */}
        <div className="p-3">
          <button
            id="new-chat-sidebar-btn"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500 hover:to-blue-600 outline-none text-slate-200 hover:text-white font-medium text-sm py-2 px-4 rounded-xl border border-cyan-500/30 hover:border-transparent transition-all duration-300 shadow-md hover:shadow-cyan-500/20 cursor-pointer"
            onClick={() => {
              onNewChat();
              onClose();
            }}
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5 scrollbar-thin">
          <div className="px-3 py-1">
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Recent Dialogues</p>
          </div>

          {sessions.length === 0 ? (
            <div className="p-4 text-center rounded-xl bg-slate-900/20 border border-slate-800/40">
              <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-1 opacity-50" />
              <p className="text-xs text-slate-500">No chat history found.</p>
            </div>
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all duration-200 border select-none relative overflow-hidden active:scale-[0.985] ${
                  session.id === currentSessionId
                    ? "bg-slate-900 border-slate-700/80 shadow-inner"
                    : "bg-transparent border-transparent hover:bg-slate-900/40"
                }`}
                onPointerDown={(e) => startPress(session.id, session.title || "Untitled Conversation", e)}
                onPointerUp={() => cancelPress()}
                onPointerCancel={() => cancelPress()}
                onPointerLeave={() => cancelPress()}
                onPointerMove={(e) => movePress(e)}
                onClick={(e) => {
                  if (isLongPressActiveRef.current) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                  }
                  onSelectSession(session.id);
                  onClose();
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <MessageSquare className={`w-4 h-4 shrink-0 ${
                    session.id === currentSessionId ? "text-cyan-400 animate-pulse" : "text-slate-400"
                  }`} />
                  <span className="text-xs truncate font-medium text-slate-200 group-hover:text-white">
                    {session.title || "Untitled Conversation"}
                  </span>
                </div>
                <button
                  id={`delete-btn-${session.id}`}
                  className="p-1.5 rounded opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:bg-slate-800 text-slate-400 hover:text-rose-450 transition-all cursor-pointer z-10 shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTargetId(session.id);
                    setDeleteTargetTitle(session.title || "Untitled Conversation");
                  }}
                  title="Delete conversation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Settings Area */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950 flex flex-col gap-2">
          {showSettings && (
            <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl space-y-3 mb-2 animate-fadeIn">
              <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Settings className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
                Configure Speech
              </h4>
              
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Real-time Voice Voicebacks:</span>
                <button
                  id="toggle-voice-backs-btn"
                  onClick={() => setVoiceSynthesisEnabled(!voiceSynthesisEnabled)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    voiceSynthesisEnabled ? "bg-cyan-500" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      voiceSynthesisEnabled ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-col gap-1.5 pt-1.5 border-t border-slate-800/60">
                <span className="text-slate-400 text-[11px] font-sans">Voice assistant Language:</span>
                <select
                  id="language-select"
                  value={assistantLanguage}
                  onChange={(e) => setAssistantLanguage(e.target.value)}
                  className="bg-slate-950 text-xs text-slate-300 font-medium py-1.5 px-2 rounded-lg border border-slate-800/80 focus:border-indigo-500/50 outline-none cursor-pointer transition-all w-full"
                >
                  <option value="auto">🌐 Auto-Detect Language</option>
                  <option value="en">🇺🇸 EN - English</option>
                  <option value="ur">🇵🇰 UR - اردو (Urdu)</option>
                  <option value="es">🇪🇸 ES - Español (Spanish)</option>
                  <option value="fr">🇫🇷 FR - Français (French)</option>
                  <option value="de">🇩🇪 DE - Deutsch (German)</option>
                  <option value="hi">🇮🇳 HI - हिन्दी (Hindi)</option>
                  <option value="zh">🇨🇳 ZH - 中文 (Chinese)</option>
                  <option value="ar">🇦🇪 AR - العربية (Arabic)</option>
                  <option value="ja">🇯🇵 JA - 日本語 (Japanese)</option>
                  <option value="pt">🇧🇷 PT - Português (Portuguese)</option>
                  <option value="ru">🇷🇺 RU - Русский (Russian)</option>
                  <option value="tr">🇹🇷 TR - Türkçe (Turkish)</option>
                  <option value="it">🇮🇹 IT - Italiano (Italian)</option>
                  <option value="bn">🇧🇩 BN - বাংলা (Bengali)</option>
                  <option value="ko">🇰🇷 KO - 한국어 (Korean)</option>
                  <option value="id">🇮🇩 ID - Bahasa Indonesia</option>
                  <option value="vi">🇻🇳 VI - Tiếng Việt</option>
                  <option value="th">🇹🇭 TH - ภาษาไทย (Thai)</option>
                  <option value="nl">🇳🇱 NL - Nederlands (Dutch)</option>
                  <option value="pl">🇵🇱 PL - Polski (Polish)</option>
                  <option value="fa">🇮🇷 FA - فارسی (Persian)</option>
                  <option value="sw">🇰🇪 SW - Kiswahili (Swahili)</option>
                  <option value="uk">🇺🇦 UK - Українська (Ukrainian)</option>
                  <option value="sv">🇸🇪 SV - Svenska (Swedish)</option>
                  <option value="no">🇳🇴 NO - Norsk (Norwegian)</option>
                  <option value="da">🇩🇰 DA - Dansk (Danish)</option>
                  <option value="fi">🇫🇮 FI - Suomi (Finnish)</option>
                  <option value="cs">🇨🇿 CS - Čeština (Czech)</option>
                  <option value="el">🇬🇷 EL - Ελληνικά (Greek)</option>
                  <option value="he">🇮🇱 HE - עברית (Hebrew)</option>
                  <option value="ro">🇷🇴 RO - Română (Romanian)</option>
                  <option value="hu">🇭🇺 HU - Magyar (Hungarian)</option>
                  <option value="ta">🇮🇳 TA - தமிழ் (Tamil)</option>
                  <option value="te">🇮🇳 TE - తెలుగు (Telugu)</option>
                  <option value="mr">🇮🇳 MR - मराठी (Marathi)</option>
                  <option value="pa">🇮🇳 PA - ਪੰਜਾਬੀ (Punjabi)</option>
                  <option value="gu">🇮🇳 GU - ગુજરાતી (Gujarati)</option>
                  <option value="ml">🇮🇳 ML - മലയാളം (Malayalam)</option>
                  <option value="kn">🇮🇳 KN - ಕನ್ನಡ (Kannada)</option>
                  <option value="tl">🇵🇭 Fil - Filipino / Tagalog</option>
                  <option value="ms">🇲🇾 MS - Bahasa Melayu (Malay)</option>
                  <option value="sk">🇸🇰 SK - Slovenčina (Slovak)</option>
                  <option value="hr">🇭🇷 HR - Hrvatski (Croatian)</option>
                  <option value="sr">🇷🇸 SR - Српски (Serbian)</option>
                  <option value="bg">🇧🇬 BG - Български (Bulgarian)</option>
                  <option value="ca">🇪🇸 CA - Català (Catalan)</option>
                  <option value="ig">🇳🇬 IG - Asụsụ Igbo (Igbo)</option>
                  <option value="yo">🇳🇬 YO - Èdè Yorùbá (Yoruba)</option>
                  <option value="zu">🇿🇦 ZU - isiZulu (Zulu)</option>
                  <option value="am">🇪🇹 AM - አማርኛ (Amharic)</option>
                  <option value="af">🇿🇦 AF - Afrikaans</option>
                  <option value="so">🇸🇴 SO - Soomaali (Somali)</option>
                  <option value="ne">🇳🇵 NE - नेपाली (Nepali)</option>
                  <option value="si">🇱🇰 SI - සිංහල (Sinhala)</option>
                  <option value="ceb">🇵🇭 CEB - Cebuano</option>
                  <option value="jv">🇮🇩 JV - Basa Jawa (Javanese)</option>
                  <option value="az">🇦🇿 AZ - Azərbaycan (Azerbaijani)</option>
                  <option value="kk">🇰🇿 KK - Қазақ тілі (Kazakh)</option>
                  <option value="uz">🇺🇿 UZ - Oʻzbekcha (Uzbek)</option>
                  <option value="ka">🇬🇪 KA - ქართული (Georgian)</option>
                  <option value="hy">🇦🇲 HY - Հայերեն (Armenian)</option>
                  <option value="mn">🇲🇳 MN - Монгол (Mongolian)</option>
                  <option value="ga">🇮🇪 GA - Gaeilge (Irish)</option>
                  <option value="km">🇰🇭 KM - ភាសាខ្មែរ (Khmer)</option>
                  <option value="lo">🇱🇦 LO - ພາສາລາວ (Lao)</option>
                  <option value="my">🇲🇲 MY - မြန်မာဘာသာ (Burmese)</option>
                  <option value="sq">🇦🇱 SQ - Shqip (Albanian)</option>
                  <option value="et">🇪🇪 ET - Eesti (Estonian)</option>
                  <option value="lv">🇱🇻 LV - Latviešu (Latvian)</option>
                  <option value="lt">🇱🇹 LT - Lietuvių (Lithuanian)</option>
                  <option value="eu">🇪🇸 EU - Euskara (Basque)</option>
                  <option value="gl">🇪🇸 GL - Galego (Galician)</option>
                  <option value="is">🇮🇸 IS - Íslenska (Icelandic)</option>
                  <option value="cy">🇬🇧 CY - Cymraeg (Welsh)</option>
                  <option value="mi">🇳🇿 MI - Te Reo Māori (Maori)</option>
                  <option value="haw">🇺🇸 HAW - ʻŌlelo Hawaiʻi (Hawaiian)</option>
                </select>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[10px] text-slate-400 space-y-2">
                <p>💡 <strong className="text-slate-300">Prompt Note:</strong> When enabled, SAM GPT speaks all text responses automatically.</p>
                <p>🎤 Web voice synthesis operates locally as a fallback if Gemini TTS experiences rate limits.</p>
                <div className="pt-2 border-t border-slate-800/50 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold block">Language Rule (Strict)</span>
                  <p className="text-[10px] text-slate-300 leading-normal">
                    Automatically detects and matches the exact language and script style:
                  </p>
                  <ul className="list-disc list-inside space-y-0.5 pl-1 text-[10px] text-slate-400">
                    <li>Roman Urdu/Hindi (e.g. <span className="text-slate-300 italic">"kaise ho"</span>) gets Roman response.</li>
                    <li>Urdu script (<span className="text-slate-300">اردو</span>) gets Urdu script.</li>
                    <li>Hindi script (<span className="text-slate-300">हिंदी</span>) gets Hindi script.</li>
                    <li>English stays in elegant pure English.</li>
                  </ul>
                  <p className="text-[9px] text-slate-500 italic mt-1 font-mono">Never defaults to English unless the query is pure English.</p>
                </div>
              </div>
              
              <button
                id="clear-all-sessions-btn"
                className="w-full text-center text-[11px] font-medium py-1.5 rounded-lg border border-rose-500/20 hover:border-rose-500/50 hover:bg-rose-500/10 text-rose-400/80 hover:text-rose-400 transition-all cursor-pointer"
                onClick={() => {
                  if (confirm("Are you absolutely sure you want to delete all local sessions and conversations?")) {
                    onClearAll();
                  }
                }}
              >
                Clear All Memory
              </button>
            </div>
          )}

          <div className="flex items-center justify-between">
            <button
              id="sidebar-config-toggle-btn"
              className="flex items-center gap-1.5 p-1 rounded-lg text-slate-400 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
              onClick={() => setShowSettings(!showSettings)}
            >
              <Settings className="w-4 h-4 text-slate-400" />
              Settings
            </button>

            <button
              id="voice-toggle-footer-btn"
              onClick={() => setVoiceSynthesisEnabled(!voiceSynthesisEnabled)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                voiceSynthesisEnabled
                  ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
              title={voiceSynthesisEnabled ? "Mute automatic speech" : "Unmute automatic speech"}
            >
              {voiceSynthesisEnabled ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Dialogue Session Delete Confirmation Modal Overlay */}
      {deleteTargetId && (
        <div 
          id="delete-confirmation-overlay"
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fadeIn"
        >
          <div 
            id="delete-confirmation-dialog"
            className="bg-slate-900 border border-slate-800/85 rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center space-y-4 font-sans animate-scaleIn"
          >
            {/* Danger alert badge */}
            <div className="mx-auto w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <Trash2 className="w-5 h-5 animate-pulse" />
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-gray-100 tracking-tight uppercase font-mono">Delete Dialogue?</h3>
              <p className="text-[11px] text-slate-400 leading-normal font-sans">
                You are about to delete this dialogue track. This will permanently erase all associated intelligence logs and saved details.
              </p>
            </div>

            {/* Targeted title */}
            <div className="bg-slate-950/80 border border-slate-850 p-3 rounded-xl max-w-full">
              <p className="text-xs font-mono font-bold text-cyan-400 truncate leading-tight">
                "{deleteTargetTitle}"
              </p>
            </div>

            {/* Context/Warning note */}
            <p className="text-[10px] text-slate-550 leading-normal font-sans italic">
              Note: This workspace operation is local and irreversible.
            </p>

            {/* Action buttons */}
            <div className="flex gap-2.5 pt-1.5">
              <button
                id="delete-confirm-cancel-btn"
                onClick={() => {
                  setDeleteTargetId(null);
                  setDeleteTargetTitle("");
                }}
                className="flex-1 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-850 hover:bg-slate-800 border border-slate-800/80 rounded-xl cursor-pointer transition-all animate-none"
              >
                Cancel
              </button>
              <button
                id="delete-confirm-action-btn"
                onClick={() => {
                  if (deleteTargetId) {
                    onDeleteSession(deleteTargetId);
                    setDeleteTargetId(null);
                    setDeleteTargetTitle("");
                  }
                }}
                className="flex-1 py-2 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 shadow-lg hover:shadow-rose-500/20 rounded-xl cursor-pointer transition-all animate-none"
              >
                Delete Dialogue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
