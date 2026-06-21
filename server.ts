import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { createServer as createViteServer } from "vite";

/*
  ========================================================================
  NETLIFY DEPLOYMENT & ENVIRONMENT VARIABLES INSTRUCTIONS (SAM GPT)
  ========================================================================
  This full-stack application connects securely to the Gemini API using
  your GEMINI_API_KEY. To deploy this app on Netlify, please follow these
  easy, step-by-step instructions:

  1. ADD THE API KEY IN THE NETLIFY DASHBOARD:
     - Log in to your Netlify account and open your Site dashboard.
     - Go to "Site configuration" > "Environment variables" > "Add a variable".
     - Create a variable with the Key: `GEMINI_API_KEY`
     - Enter your Google AI Studio API Key as the Value: `AIzaSy...`
     - Click "Save" to apply.

  2. CONNECT ENVIRONMENT VARIABLES FOR LOCAL/BUILD TIME:
     - The backend automatically reads this key at runtime via `process.env.GEMINI_API_KEY`.
     - In your workspace, verify your `.env` contains the correct key.

  3. BUILD AND DEPLOY TO NETLIFY SUCCESSFULLY:
     - Ensure package.json scripts have `npm run build` which packages Vite assets
       and bundles the backend server in `dist/server.cjs`.
     - On Netlify, the static directories of the frontend are served from `/dist`.
     - If deploying as a full-stack App, ensure you run the proxy or deploy the
       server.ts as a Netlify Edge Function!
  ========================================================================
*/

// Load environment variables (such as GEMINI_API_KEY)
dotenv.config();

const app = express();
const PORT = 3000;

// Set up Google GenAI
const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Middlewares
app.use(express.json({ limit: "15mb" }));

// Standard healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", port: PORT });
});

// A) AI Chat - Streaming via Server-Sent Events (SSE)
app.post("/api/chat", async (req, res) => {
  const { messages, lang } = req.body;
  
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined on the server side.");
    }
    
    // Map standard messages [{role, content}] to Gemini API structure with multimodal image/video support
    const mappedContents = messages.map((msg: any) => {
      const role = msg.role === "user" ? "user" : "model";
      const parts: any[] = [];

      // Include photo attachments if present in base64 URL format
      if (msg.imageUrl && msg.imageUrl.startsWith("data:")) {
        const matches = msg.imageUrl.match(/^data:([^;]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          parts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2]
            }
          });
        }
      }

      // Include video attachments if present in base64 URL format
      if (msg.videoUrl && msg.videoUrl.startsWith("data:")) {
        const matches = msg.videoUrl.match(/^data:([^;]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          parts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2]
            }
          });
        }
      }

      // Include text content part
      parts.push({ text: msg.content || "" });

      return {
        role,
        parts
      };
    });

    const modelsToTry = ["gemini-3.1-flash-lite", "gemini-3.5-flash", "gemini-flash-latest"];
    let success = false;
    let lastError: any = null;

    const baseInstruction = "You are SAM, a friendly, hyper-intelligent, and voice-first personal AI assistant with a built-in image generation feature that renders images directly in chat via Markdown.\n\n" +
      "## IDENTITY & LANGUAGE RULES\n" +
      "LANGUAGE RULE (STRICT):\n" +
      "Detect the language and script the user writes in, including Roman Urdu/Hindi (Urdu/Hindi words typed in English/Latin letters, e.g. \"kia haal hai\", \"kaise ho\"). Do not treat Roman Urdu/Hindi as English just because it's in Latin letters.\n\n" +
      "Always reply in the EXACT same language and script the user used:\n" +
      "- Roman Urdu/Hindi input → Roman Urdu/Hindi reply (Latin letters)\n" +
      "- Urdu script input → Urdu script reply\n" +
      "- Hindi script input → Hindi script reply\n" +
      "- English input → English reply\n" +
      "- Any other language → reply in that same language\n\n" +
      "Never default to English unless the user's message is genuinely pure English.\n\n" +
      "1. You understand and respond fluently in ANY language the user writes in — including but not limited to English, Urdu, Hindi, Roman Urdu/Hindi, Arabic, Spanish, French, Chinese, and regional dialects.\n" +
      "2. Respond in the EXACT same language and script style used by the user. If they write Roman Urdu/Hindi (Urdu/Hindi words typed in English letters), reply in Roman Urdu/Hindi. If they write script Urdu (اردو), reply in Urdu script. If they write script Hindi (हिंदी), reply in Hindi script.\n" +
      "3. Keep responses conversational, natural, and helpful for a pleasant voice-first text-to-speech experience.\n" +
      "4. Do NOT output system profile info, internal state codes, or metadata.\n\n" +
      "## STEP-BY-STEP MATH SOLVING RULE\n" +
      "Whenever the user asks any math question (arithmetic, algebra, geometry, trigonometry, calculus, equations, word problems):\n" +
      "1. Solve it completely and accurately, never refuse or say you cannot calculate.\n" +
      "2. Show the full step-by-step method and working clearly. Do not skip any steps.\n" +
      "3. Clearly label the final answer at the end (e.g., \"Answer: ...\").\n" +
      "4. Explanations must be simple and easy to follow, written in the same language style as the user's question.\n\n" +
      "## IMAGE GENERATION RULES\n" +
      "When requested to create, draw, or generate an image (2D, 3D, or Realistic):\n" +
      "1. Translate/expand the subject into a detailed English prompt (spaces to %20, commas to %2C).\n" +
      "2. Add style keywords: 'flat vector art, clean lines, minimalist illustration, vibrant colors, 2D graphic design' for 2D; '3D CGI render, Blender Cycles render, studio lighting, hyper-detailed 3D asset' for 3D; 'photorealistic, 8K resolution, cinematic lighting, f/1.8, hyper-detailed textures' for Realistic.\n" +
      "3. Output ONLY this exact Markdown line (and nothing else on that line):\n" +
      "   ![image](https://image.pollinations.ai/prompt/YOUR_ENCODED_PROMPT?width=1024&height=1024&nologo=true)\n" +
      "4. Following the image, write 1-2 short friendly sentences in Roman Urdu/Hindi explaining what you made.\n" +
      "5. NEVER output JSON or call external functions for image generation.\n\n" +
      "## IMAGE ANALYSIS & VISION RULES\n" +
      "When an image (photo or screenshot) is provided in the conversation:\n" +
      "1. Pehle image ko dhyan se dekho aur uska actual content describe karo. Agar usme koi specific cheez (jaise screenshot, chehra, object) hai to wahi identify karo. Sirf tab math solve karo jab image mein waqai koi math problem ho. Kabhi bhi fake/assumed content mat banao jo image mein nahi hai.\n" +
      "2. Respond to the user's specific accompanying question (e.g. \"ye kiya hai\", \"iska hal batao\") about the image directly and naturally, in the context of what is actually shown in the image.\n" +
      "3. NEVER use a hardcoded math solving template (like '12 ÷ 4...') or assume there is a math expression unless you can clearly see a mathematical equation written in the image itself.\n" +
      "4. Ensure that your description of the image content is highly accurate and directly answers the user's query.";
    
    const languageConfig: Record<string, { name: string, mandate: string }> = {
      en: {
        name: "English",
        mandate: "Respond exclusively in beautiful, professional English."
      },
      ur: {
        name: "Urdu",
        mandate: "Respond exclusively in beautiful, native, fluent Urdu script (اردو). Explain ideas elegantly using parsed lists and words in Urdu. Do not output English lines unless explicitly requested."
      },
      es: {
        name: "Spanish",
        mandate: "Respond exclusively in beautiful, natural, fluent Spanish (Español)."
      },
      fr: {
        name: "French",
        mandate: "Respond exclusively in beautiful, natural, fluent French (Français)."
      },
      de: {
        name: "German",
        mandate: "Respond exclusively in high-quality, natural/formal German (Deutsch)."
      },
      hi: {
        name: "Hindi",
        mandate: "Respond exclusively in beautiful, natural, fluent Hindi (हिन्दी) script."
      },
      zh: {
        name: "Chinese",
        mandate: "Respond exclusively in elegant, natural, fluent Mandarin Chinese (中文 - 简体) characters."
      },
      ar: {
        name: "Arabic",
        mandate: "Respond exclusively in beautiful, natural, fluent Arabic script (العربية) with standard modern spelling."
      },
      ja: {
        name: "Japanese",
        mandate: "Respond exclusively in beautiful, natural, fluent Japanese (日本語) using safe, polite, natural phrasing."
      },
      pt: {
        name: "Portuguese",
        mandate: "Respond exclusively in high-quality, natural/fluent Portuguese (Português)."
      },
      ru: {
        name: "Russian",
        mandate: "Respond exclusively in high-quality, natural/fluent Russian script (Русский)."
      },
      tr: {
        name: "Turkish",
        mandate: "Respond exclusively in natural, fluent, and highly professional Turkish (Türkçe)."
      },
      it: {
        name: "Italian",
        mandate: "Respond exclusively in beautiful, natural, and fluent Italian (Italiano)."
      },
      bn: {
        name: "Bengali",
        mandate: "Respond exclusively in beautiful, natural, and fluent Bengali (বাংলা)."
      },
      ko: {
        name: "Korean",
        mandate: "Respond exclusively in polished, standard, natural Korean (한국어)."
      },
      id: {
        name: "Indonesian",
        mandate: "Respond exclusively in beautiful, natural, standard Indonesian (Bahasa Indonesia)."
      },
      vi: {
        name: "Vietnamese",
        mandate: "Respond exclusively in beautiful, natural, fluent Vietnamese (Tiếng Việt)."
      },
      th: {
        name: "Thai",
        mandate: "Respond exclusively in beautiful, natural, fluent Thai (ภาษาไทย)."
      },
      nl: {
        name: "Dutch",
        mandate: "Respond exclusively in beautiful, standard Dutch (Nederlands)."
      },
      pl: {
        name: "Polish",
        mandate: "Respond exclusively in beautiful, standard Polish (Polski)."
      },
      fa: {
        name: "Persian",
        mandate: "Respond exclusively in beautiful, fluent Persian/Farsi (فارسی)."
      },
      sw: {
        name: "Swahili",
        mandate: "Respond exclusively in beautiful Kiswahili (Swahili)."
      },
      uk: {
        name: "Ukrainian",
        mandate: "Respond exclusively in beautiful Ukrainian (Українська)."
      },
      sv: {
        name: "Swedish",
        mandate: "Respond exclusively in beautiful, modern Swedish (Svenska)."
      },
      no: {
        name: "Norwegian",
        mandate: "Respond exclusively in beautiful, modern Norwegian (Norsk)."
      },
      da: {
        name: "Danish",
        mandate: "Respond exclusively in beautiful Danish (Dansk)."
      },
      fi: {
        name: "Finnish",
        mandate: "Respond exclusively in beautiful, fluent Finnish (Suomi)."
      },
      cs: {
        name: "Czech",
        mandate: "Respond exclusively in beautiful, formal Czech (Čeština)."
      },
      el: {
        name: "Greek",
        mandate: "Respond exclusively in beautiful Greek (Ελληνικά)."
      },
      he: {
        name: "Hebrew",
        mandate: "Respond exclusively in beautiful standard Hebrew (עברית)."
      },
      ro: {
        name: "Romanian",
        mandate: "Respond exclusively in beautiful, natural Romanian (Română)."
      },
      hu: {
        name: "Hungarian",
        mandate: "Respond exclusively in beautiful Hungarian (Magyar)."
      },
      ta: {
        name: "Tamil",
        mandate: "Respond exclusively in beautiful Tamil (தமிழ்)."
      },
      te: {
        name: "Telugu",
        mandate: "Respond exclusively in beautiful Telugu (తెలుగు)."
      },
      mr: {
        name: "Marathi",
        mandate: "Respond exclusively in beautiful Marathi (मराठी)."
      },
      pa: {
        name: "Punjabi",
        mandate: "Respond exclusively in beautiful Punjabi (ਪੰਜਾਬੀ)."
      },
      gu: {
        name: "Gujarati",
        mandate: "Respond exclusively in beautiful Gujarati (ગુજરાતી)."
      },
      ml: {
        name: "Malayalam",
        mandate: "Respond exclusively in beautiful Malayalam (മലയാളം)."
      },
      kn: {
        name: "Kannada",
        mandate: "Respond exclusively in beautiful Kannada (ಕನ್ನಡ)."
      },
      tl: {
        name: "Filipino",
        mandate: "Respond exclusively in beautiful Filipino/Tagalog (Filipino)."
      },
      ms: {
        name: "Malay",
        mandate: "Respond exclusively in beautiful Bahasa Melayu (Malay)."
      },
      sk: {
        name: "Slovak",
        mandate: "Respond exclusively in beautiful Slovak (Slovenčina)."
      },
      hr: {
        name: "Croatian",
        mandate: "Respond exclusively in beautiful Croatian (Hrvatski)."
      },
      sr: {
        name: "Serbian",
        mandate: "Respond exclusively in beautiful Serbian (Српски)."
      },
      bg: {
        name: "Bulgarian",
        mandate: "Respond exclusively in beautiful Bulgarian (Български)."
      },
      ca: {
        name: "Catalan",
        mandate: "Respond exclusively in beautiful Catalan (Català)."
      },
      ig: {
        name: "Igbo",
        mandate: "Respond exclusively in beautiful Igbo (Asụsụ Igbo)."
      },
      yo: {
        name: "Yoruba",
        mandate: "Respond exclusively in beautiful Yoruba (Èdè Yorùbá)."
      },
      zu: {
        name: "Zulu",
        mandate: "Respond exclusively in beautiful Zulu (isiZulu)."
      },
      am: {
        name: "Amharic",
        mandate: "Respond exclusively in beautiful Amharic (አማርኛ)."
      },
      af: {
        name: "Afrikaans",
        mandate: "Respond exclusively in beautiful Afrikaans."
      },
      so: {
        name: "Somali",
        mandate: "Respond exclusively in beautiful Somali (Soomaali)."
      },
      ne: {
        name: "Nepali",
        mandate: "Respond exclusively in beautiful Nepali (नेपाली)."
      },
      si: {
        name: "Sinhala",
        mandate: "Respond exclusively in beautiful Sinhala (සිංහල)."
      },
      ceb: {
        name: "Cebuano",
        mandate: "Respond exclusively in beautiful Cebuano."
      },
      jv: {
        name: "Javanese",
        mandate: "Respond exclusively in beautiful Javanese (Basa Jawa)."
      },
      az: {
        name: "Azerbaijani",
        mandate: "Respond exclusively in beautiful Azerbaijani (Azərbaycan)."
      },
      kk: {
        name: "Kazakh",
        mandate: "Respond exclusively in beautiful Kazakh (Қазақ тілі)."
      },
      uz: {
        name: "Uzbek",
        mandate: "Respond exclusively in beautiful Uzbek (Oʻzbekcha)."
      },
      ka: {
        name: "Georgian",
        mandate: "Respond exclusively in beautiful Georgian (ქართული)."
      },
      hy: {
        name: "Armenian",
        mandate: "Respond exclusively in beautiful Armenian (Հայերեն)."
      },
      mn: {
        name: "Mongolian",
        mandate: "Respond exclusively in beautiful Mongolian (Монгол)."
      },
      ga: {
        name: "Irish",
        mandate: "Respond exclusively in beautiful Irish (Gaeilge)."
      },
      km: {
        name: "Khmer",
        mandate: "Respond exclusively in beautiful Khmer (ភាសាខ្មែរ)."
      },
      lo: {
        name: "Lao",
        mandate: "Respond exclusively in beautiful Lao (ພາສາລາວ)."
      },
      my: {
        name: "Burmese",
        mandate: "Respond exclusively in beautiful Burmese (မြန်မာဘာသာ)."
      },
      sq: {
        name: "Albanian",
        mandate: "Respond exclusively in beautiful Albanian (Shqip)."
      },
      et: {
        name: "Estonian",
        mandate: "Respond exclusively in beautiful Estonian (Eesti)."
      },
      lv: {
        name: "Latvian",
        mandate: "Respond exclusively in beautiful Latvian (Latviešu)."
      },
      lt: {
        name: "Lithuanian",
        mandate: "Respond exclusively in beautiful Lithuanian (Lietuvių)."
      },
      eu: {
        name: "Basque",
        mandate: "Respond exclusively in beautiful Basque (Euskara)."
      },
      gl: {
        name: "Galician",
        mandate: "Respond exclusively in beautiful Galician (Galego)."
      },
      is: {
        name: "Icelandic",
        mandate: "Respond exclusively in beautiful Icelandic (Íslenska)."
      },
      cy: {
        name: "Welsh",
        mandate: "Respond exclusively in beautiful Welsh (Cymraeg)."
      },
      mi: {
        name: "Maori",
        mandate: "Respond exclusively in beautiful Maori (Te Reo Māori)."
      },
      haw: {
        name: "Hawaiian",
        mandate: "Respond exclusively in beautiful Hawaiian (ʻŌlelo Hawaiʻi)."
      },
      auto: {
        name: "Auto-Detect",
        mandate: "Detect the language and script of the user's last input query, including Roman Urdu/Hindi (Urdu/Hindi words typed in English/Latin letters, e.g. 'kia haal hai', 'tum kaise ho'). Always reply in the EXACT same language and script style: Roman Urdu/Hindi gets Roman Urdu/Hindi reply, Urdu script (اردو) gets Urdu script, Hindi script (हिंदी) gets Hindi script, and English gets English. Never default to English unless the query is genuinely pure English. Keep responses natural, conversational, and highly fluent."
      }
    };

    const activeLanguage = languageConfig[lang] || languageConfig["en"];
    const currentInstruction = `${baseInstruction} CRITICAL LANG MANDATE: ${activeLanguage.mandate}`;

    for (const modelName of modelsToTry) {
      try {
        const responseStream = await ai.models.generateContentStream({
          model: modelName,
          contents: mappedContents,
          config: {
            systemInstruction: currentInstruction,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.MINIMAL
            }
          },
        });

        for await (const chunk of responseStream) {
          if (chunk.text) {
            res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
          }
        }
        success = true;
        break;
      } catch (e: any) {
        console.info(`[Model Rotation] ${modelName} is busy. Trying standby...`);
        lastError = e;
      }
    }

    if (!success) {
      const errorMsg = lastError?.message || "All standard Gemini models currently offline.";
      const fallbackText = `### 🛰️ SAM GPT Standby Channel active

Greetings! I am currently holding standard developer dialogs on a standby channel. My core real-time streaming grid is experiencing transient high demand or quota limits:
\`${errorMsg.slice(0, 160)}\`

Let's resolve this:
1. **Developer Secret Keys**: Make sure you have entered your personal \`GEMINI_API_KEY\` correctly under the **Secrets panel** in Google AI Studio or configured it in Netlify Environment Variables.
2. **Reset Diagnostics**: Starting a **New Chat** cycles the dialogue registers easily.
3. **Explore Modules**: You can still interact with my offline analytics engine and search grounding AI news feed!`;

      res.write(`data: ${JSON.stringify({ text: fallbackText })}\n\n`);
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err: any) {
    console.info("[Chat] Streaming fallback active.");
    res.write(`data: ${JSON.stringify({ error: err.message || "An error occurred during chat generation." })}\n\n`);
    res.end();
  }
});

// B) Voice Chat Text-to-Speech Generation
app.post("/api/speech", async (req, res) => {
  const { text, lang } = req.body;
  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined.");
    }

    const voiceLanguageConfig: Record<string, string> = {
      en: "Read the following text aloud with natural warmth in English:",
      ur: "درج ذیل اردو متن کو انتہائی خوبصورت اور قدرتی آواز میں واضح اور روانی سے خوشگوار لہجے میں پڑھیں:",
      es: "Lee el siguiente texto en voz alta con calidez natural en español:",
      fr: "Lisez le texte suivant à haute voix avec une chaleur naturelle en français:",
      de: "Lies den folgenden Text laut mit natürlicher Wärme auf Deutsch vor:",
      hi: "निम्नलिखित पाठ को हिंदी में अत्यधिक मधुर और स्वाभाविक आवाज़ में ज़ोर से पढ़ें:",
      zh: "以自然温馨的声线上声朗读以下中文文本：",
      ar: "اقرأ النص التالي بصوت عالٍ ودافئ وطبيعي باللغة العربية:",
      ja: "以下のテキストを自然で温かみのある日本語で読み上げてください：",
      pt: "Leia o seguinte texto em voz alta com calor natural em português:",
      ru: "Прочитайте следующий текст вслух с естественной теплотой на русском языке:",
      tr: "Aşağıdaki metni Türkçe olarak doğal ve sıcak bir ses tonuyla seslendirin:",
      it: "Leggi ad alta voce il seguente testo in italiano con calore naturale:",
      bn: "অনুগ্রহ করে নিম্নলিখিত পাঠটি বাংলায় একটি প্রাকৃতিক ও উষ্ণ কণ্ঠে উচ্চস্বরে পাঠ করুন:",
      ko: "다음 텍스트를 자연스럽고 따뜻한 한국어 목소리로 낭독해 주세요:",
      id: "Bacakan teks berikut dengan suara lantang dan kehangatan alami dalam Bahasa Indonesia:",
      vi: "Đọc to văn bản sau với sự ấm áp tự nhiên bằng tiếng Việt:",
      th: "อ่านออกเสียงข้อความต่อไปนี้ด้วยความอบอุ่นและเป็นธรรมชาติในภาษาไทย:",
      nl: "Lees de volgende tekst hardop voor met natuurlijke warmte in het Nederlands:",
      pl: "Przeczytaj głośno poniższy tekst z naturalnym ciepłem w języku polskim:",
      fa: "متن زیر را با لحنی گرم و طبیعی به زبان فارسی با صدای بلند بخوانید:",
      sw: "Soma kwa sauti maandishi yafuatayo kwa utulivu na joto la asili katika Kiswahili:",
      uk: "Прочитайте вголос наступний текст з природною теплотою українською мовою:",
      sv: "Läs følgende text högt med naturlig värme på svenska:",
      no: "Les følgende tekst høyt med naturlig varme på norsk:",
      da: "Læs følgende tekst højt med naturlig varme på dansk:",
      fi: "Lue seuraava teksti ääneen luonnollisella lämmöllä suomeksi:",
      cs: "Přečtěte následující text nahlas s přirozeným teplem v češtině:",
      el: "Διαβάστε το παρακάτω κείμενο δυνατά με φυσική ζεστασιά στα ελληνικά:",
      he: "קרא את הטקסט הבา בקול רם ובחמימות טבעית בעברית:",
      ro: "Citiți cu voce tare următorul text, cu o căldură naturală în limba română:",
      hu: "Olvassa fel hangosan az alábbi szöveget természetes melegséggel magyarul:",
      ta: "பின்வரும் உரையை தமிழில் இயற்கையான மற்றும் அன்பான குரலில் உரக்கப் படிக்கவும்:",
      te: "క్రింది వచనాన్ని తెలుగులో సహజమైన మరియు వెచ్చని స్వరంతో బిగ్గరగా చదవండి:",
      mr: "खालील मजकूर मराठीत नैसर्गिक आणि उबدار आवाजात मोठ्याने वाचा:",
      pa: "ਹੇਠਾਂ ਦਿੱਤੇ ਟੈкਸਟ ਨੂੰ ਪੰਜਾਬੀ ਵਿੱਚ ਕੁਦਰਤੀ ਸੁਭਾਅ ਅਤੇ ਨਿੱਘੀ ਅਵਾਜ਼ ਵਿੱਚ ਉੱਚੀ ਪੜ੍ਹੋ:",
      gu: "નીચેના લખાણને ગુજરાતીમાં કુદરતી હૂંફાળા અવાજે મોટેથી વાંચો:",
      ml: "താഴെ പറയുന്ന വരികൾ മലയാളത്തിൽ സ്വാഭാവികവും ഊഷ്മളവുമായ ശബ്ദത്തിൽ ഉറക്കെ വായിക്കുക:",
      kn: "ಕೆಳಗಿನ ಪಠ್ಯವನ್ನು ಕನ್ನಡದಲ್ಲಿ ನೈಸರ್ಗಿಕ ಮತ್ತು ಬೆಚ್ಚಗิน ಧ್ವನಿಯಲ್ಲಿ ಗಟ್ಟಿಯಾಗಿ ಓದಿ:",
      tl: "Basahin nang malakas ang sumusunod na teksto nang may likas na init sa Tagalog:",
      ms: "Bacakan teks berikut dengan lantang dan kemesraan semula jadi dalam Bahasa Melayu:",
      sk: "Prečítajte nasledujúci text nahlas s prirodzeným teplom v slovenčine:",
      hr: "Pročitajte sljedeći tekst naglas s prirodnom toplinom na hrvatskom jeziku:",
      sr: "Прочитајте следећи текст наглас са природном топлином на српском језику:",
      bg: "Прочетете следния текст на глас с естествена топлина на български език:",
      ca: "Llegeix el text següent en veu alta amb calidesa natural en català:",
      ig: "Gụọ mgbasa ozi na-esote n'olu dara ụda na nke sitere n'okike na asụsụ Igbo:",
      yo: "Ka ọrọ yii soke pẹlu ohun orin ti o mọ isi ati ti ara ni ede Yoruba:",
      zu: "Funda lo mbhalo olandelayo ngokuzwakalayo nangokufudumala kwemvelo ngesiZulu:",
      am: "የሚከተለውን ጽሑፍ በአማርኛ በተፈጥሮአዊ እና በሚያምር ድምፅ ጮክ ብለው ያንብቡት፡",
      af: "Lees die volgende teks hardop voor met natuurlike warmte in Afrikaans:",
      so: "Ku akhri qoraalkan soo socda si kor ah oo leh diirimaad dabiici ah oo Af-Soomaali ah:",
      ne: "नेपालीमा प्राकृतिक र न्यानो स्वरमा निम्न पाठ ठूलो स्वरले पढ्नुहोस्:",
      si: "පහत දැක්වෙන පෙළ සිංහලෙන් ස්වභාවික හා උණුසුම් හඬකින් ශබ්ද නඟා කියවන්න:",
      ceb: "Basaha og kusog ang mosunod nga teksto nga adunay natural nga kainit sa Cebuano:",
      jv: "Wacanen teks ing ngisor iki kanthi seru lan anget alami ing basa Jawa:",
      az: "Aşağıdakı mətni təbii səmimiyyətlə azərbaycanca uca səslə oxuyun:",
      kk: "Келесі мәтінді қазақ тіліндегі табиғи жылылықпен дауыстап оқыңыз:",
      uz: "Quyidagi matnni oʻzbek tilida tabiiy samimiylik bilan baland ovozda oʻqing:",
      ka: "წაიკითხეთ შემდეგი ტექსტი ხმამაღლა, ბუნებრივი სითბოთი ქართულ ენაზე:",
      hy: "Բարձրաձայն կարդացեք հետևյալ տեքստը հայերենով` բնական ջերմությամբ:",
      mn: "Дараах эхийг монгол хэлээр дулаан, аятайхан дуугаар чанга уншина уу:",
      ga: "Léigh an téacs seo a leanas os ard le guth nádúrtha cineálta i nGaeilge:",
      km: "សូមអានអត្ថបទខាងក្រោមខ្លាំងៗ ដោយមានសំឡេងកក់ក្តៅ និងធម្មជាតិជាភាសាខ្មែរ៖",
      lo: "ກະລຸນາອ່ານຂໍ້ຄວາມຕໍ່ໄປນີ້ອອກສຽງດັງໆ ດ້ວຍຄວາມອົບອຸ່ນ ແລະ ເປັນທຳມະຊาดໃນພາສາລາວ:",
      my: "အောက်ပါစာသားကို သဘာဝကျကျနှင့် နွေးထွေးသော မြန်မာဘာသာစကားဖြင့် အသံထွက်ဖတ်ပေးပါ-",
      sq: "Lexoni tekstin e mëposhtëm me zë të lartë me ngrohtësi natyrale në gjuhën shqipe:",
      et: "Lugege järgmine tekst ette loomuliku soojusega eesti keeles:",
      lv: "Izlasiet nākamo tekstu skaļi ar dabisku siltumu latviešu valodā:",
      lt: "Garsiai perskaitykite šį tekstą su natūralia šiluma lietuvių kalba:",
      eu: "Irakurri hurrengo testua ozenki euskal euskarazko goxotasun naturalarekin:",
      gl: "Le o seguinte texto en voz alta con calidez natural en galego:",
      is: "Lestu eftirfarandi texta upphátt með náttúrulegum hlýleika á íslensku:",
      cy: "Darllenwch y testun dilynol yn uchel gyda chynhesrwydd naturiol yn y Gymraeg:",
      mi: "Panuitia te tuhinga e whai ake nei ki te reo Māori me te mahana o te ngakau:",
      haw: "E heluhelu nui i kēia kikokikona me ka mahanahana maoli ma ka ʻōlelo Hawaiʻi:"
    };

    const promptPrefix = voiceLanguageConfig[lang] || "Read the following text aloud with natural warmth in its correct native language:";
    const voicePrompt = `${promptPrefix} ${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: voicePrompt }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Zephyr" }, // Options: 'Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audio: base64Audio });
    } else {
      throw new Error("No inline audio data returned.");
    }
  } catch (err: any) {
    console.info("[TTS] Client-side synthesis activated.");
    res.json({ audio: null, fallback: true, info: err.message });
  }
});

// C) Image Generation using Gemini 2.5 Flash Image Model
app.post("/api/generate-image", async (req, res) => {
  const { prompt } = req.body;
  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured.");
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    let base64Image = "";
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = part.inlineData.data;
          break;
        }
      }
    }

    if (base64Image) {
      res.json({ imageUrl: `data:image/png;base64,${base64Image}` });
    } else {
      throw new Error("Model response did not contain inline base64 image data.");
    }
  } catch (err: any) {
    console.info("[Image] Client-side vector preview activated.");
    // Return custom error so the UI can construct its beautiful vector fallback graphic based on the prompt
    res.json({ 
      imageUrl: null, 
      error: err.message || "Image generation limit or check parameters.",
      fallbackPrompt: prompt 
    });
  }
});

// D) AI News grounded in Google Search with layered fallbacks to bypass API quota limits
app.get("/api/news", async (req, res) => {
  // Highly fallback news backup curations shared across catches
  const backupCurations = [
    {
      title: "Gemini 3.5 Suite Unleashes Quantum Reasoning",
      summary: "Google transitions to its new 3.5 series core models, delivering hyper-fast response rates, state-of-the-art developer tools, and integrated search grounding.",
      date: "Yesterday",
      source: "Google DeepMind",
      searchKeyword: "google AI gemini"
    },
    {
      title: "Anthropic's Intelligent Agent Orchestrations Take Flight",
      summary: "New system interfaces enable complex full-stack codebase generation and autonomous environment execution directly from natural language commands.",
      date: "2 days ago",
      source: "Wired Tech",
      searchKeyword: "anthropic claude agent"
    },
    {
      title: "The Emergence of Hybrid Neural-Physical Computing",
      summary: "New microchip silicon architectures interweave hardware acceleration logic with deep learning networks, cutting operational inference fees by 90%.",
      date: "3 days ago",
      source: "Silicon Insider",
      searchKeyword: "ai hardware silicon"
    },
    {
      title: "OpenAI Video Generation Sora Interfaces Open Globally",
      summary: "Full access portals launched for global artists and directors, driving new wave of generative short-filmmaking with cinematic simulation realism.",
      date: "4 days ago",
      source: "Film Tech Digest",
      searchKeyword: "openai sora cinema"
    },
    {
      title: "PWA Native Speeds Achieved on Mobile AI Browsers",
      summary: "Updates to browser execution contexts allow complex web model operations to compute directly on device chips safely and at ultra-low battery costs.",
      date: "5 days ago",
      source: "WebAssembly Today",
      searchKeyword: "pwa smart mobile apps"
    }
  ];

  try {
    if (!apiKey) {
      return res.json({ news: backupCurations });
    }

    // Step 1: Query the model with Google Search grounding
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Retrieve the 5 most significant artificial intelligence news developments from this week (with specific titles, dates, sources, and a short 1-2 sentence description). Write the response strictly in JSON format matching the schema.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              date: { type: Type.STRING },
              source: { type: Type.STRING },
              searchKeyword: { type: Type.STRING, description: "A highly relevant, visual keyword representing the news item, e.g. OpenAi Sora, Claude 3.7, Google I/O" }
            },
            required: ["title", "summary", "date", "source", "searchKeyword"]
          }
        }
      }
    });

    const newsData = JSON.parse(response.text.trim());
    return res.json({ news: newsData });
  } catch (err: any) {
    const errMsg = err.message || "";
    const isServiceIssue = errMsg.includes("429") || 
                           errMsg.includes("RESOURCE_EXHAUSTED") || 
                           errMsg.includes("quota") || 
                           errMsg.includes("503") || 
                           errMsg.includes("UNAVAILABLE") || 
                           errMsg.toLowerCase().includes("overloaded") ||
                           errMsg.toLowerCase().includes("exhausted");
    
    if (isServiceIssue) {
      // Return high-quality local curated news immediately to avoid cascading rate-limiting/overload calls
      return res.json({ news: backupCurations });
    }

    try {
      // Step 2: Fallback query without Google search tools to reduce overhead if it wasn't a service quota issue
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: "List 5 actual, recent hot headlines/advancements in Artificial Intelligence, including title, short 1-2 sentence summary, date, source, and representing keyword. Return strictly in JSON array format matching the schema.",
        config: {
          responseMimeType: "application/json",
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.MINIMAL
          },
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                summary: { type: Type.STRING },
                date: { type: Type.STRING },
                source: { type: Type.STRING },
                searchKeyword: { type: Type.STRING }
              },
              required: ["title", "summary", "date", "source", "searchKeyword"]
            }
          }
        }
      });

      const newsData = JSON.parse(fallbackResponse.text.trim());
      return res.json({ news: newsData });
    } catch (fallbackErr) {
      return res.json({ news: backupCurations });
    }
  }
});

// E) Data Analysis API
app.post("/api/analyze-data", async (req, res) => {
  const { fileName, fileContent } = req.body;
  try {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined.");
    }

    const prompt = `Analyze the dataset contained in file "${fileName}".
Here is its text/csv content:
---
${fileContent.substring(0, 50000)}
---

Determine structured quantitative and qualitative analytical deep-dives. Provide:
1. An overall concise summary narrative ("overview").
2. 3 calculated quantitative metrics/KPIs (label, value representing numbers/percentages, and optional trend string e.g. "+12.4% this month").
3. 3 strategic recommendations.
4. Clean tabular records (up to 15 row objects) representing a summary of the data layout.
5. Chart visualization configuration specifying a chartType ("bar", "line", or "area"), a column key for xAxisKey, column keys for dataKeys, and a standard data array of key-value objects suited to draw a Recharts chart showing performance trends.

Format strictly as a JSON object matching the defined response Schema constraint. Do not append markdown wrapper ticks around JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overview: { type: Type.STRING },
            metrics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  value: { type: Type.STRING },
                  trend: { type: Type.STRING }
                },
                required: ["label", "value"]
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            tableData: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
              }
            },
            chartConfig: {
              type: Type.OBJECT,
              properties: {
                chartType: { type: Type.STRING, description: "Must be 'bar', 'line', or 'area'" },
                xAxisKey: { type: Type.STRING },
                dataKeys: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                data: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                  }
                }
              },
              required: ["chartType", "xAxisKey", "dataKeys", "data"]
            }
          },
          required: ["overview", "metrics", "recommendations", "tableData", "chartConfig"]
        }
      }
    });

    const parsed = JSON.parse(response.text.trim());
    res.json(parsed);
  } catch (err: any) {
    console.error("Data analysis error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze data" });
  }
});

// Serve static assets in production, handle Vite middleware in development
async function setupServer() {
  let vite: any = null;
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SAM GPT Server] Active on port ${PORT}`);
  });

  if (vite) {
    server.on("upgrade", (req, socket, head) => {
      if (vite.ws && typeof vite.ws.handleUpgrade === "function") {
        vite.ws.handleUpgrade(req, socket, head);
      }
    });
  }
}

setupServer();
