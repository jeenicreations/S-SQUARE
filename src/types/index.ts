export type ProjectType =
  | '3D Website'
  | '2D Website'
  | 'Static Website'
  | 'E-Commerce'
  | 'Mobile App'
  | 'Software / SaaS';

export type SourcePlatform = 'youtube' | 'instagram' | 'facebook' | 'upload';

export type AIProvider = 'gemini' | 'meta' | 'openai';

export interface StructuredPromptSections {
  layoutAndSections: string;
  motionAnd3D: string;
  mediaPlaceholders: string;
  colorPalette: string[];
  typography: {
    display: string;
    body: string;
    mono?: string;
  };
  masterPrompt: string;
}

export interface PromptEntry {
  id: string;
  title: string;
  description: string;
  type: ProjectType;
  sector: string;
  sourcePlatform: SourcePlatform;
  sourceUrl?: string;
  originalFileName?: string;
  aiUsed: AIProvider;
  aiModelLabel: string;
  thumbnailDataUrl: string;
  thumbnailSizeKB: number;
  rawVideoDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  structured: StructuredPromptSections;
  isMock?: boolean;
}

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface ApiSettings {
  geminiApiKey: string;
  metaApiKey: string;
  openaiApiKey: string;
  useFirebase: boolean;
  firebaseConfig: FirebaseConfig;
}

export interface RoutingDecision {
  platform: SourcePlatform;
  provider: AIProvider;
  badgeText: string;
  providerLabel: string;
  reason: string;
  accentColor: string;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}
