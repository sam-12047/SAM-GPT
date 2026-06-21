export interface KPI {
  label: string;
  value: string;
  trend?: string;
}

export interface ChartConfig {
  chartType: "bar" | "line" | "area";
  xAxisKey: string;
  dataKeys: string[];
  data: Array<Record<string, any>>;
}

export interface AnalysisResult {
  overview: string;
  metrics: KPI[];
  recommendations: string[];
  tableData: Array<Record<string, any>>;
  chartConfig: ChartConfig;
  fileName?: string;
}

export interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  isImage?: boolean;
  isAnalysis?: boolean;
  analysisData?: AnalysisResult;
  imageUrl?: string;
  audioBase64?: string;
  isVoiceActive?: boolean;
  videoUrl?: string;
  attachedFileName?: string;
  attachedFileType?: "photo" | "video" | "document";
  attachedFileContent?: string;
}

export interface NewsItem {
  title: string;
  summary: string;
  date: string;
  source: string;
  searchKeyword: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  created_at: string;
}
