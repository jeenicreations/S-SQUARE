import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  Firestore,
} from 'firebase/firestore';
import { ApiSettings, PromptEntry } from '../types';
import { EMPTY_FIREBASE_CONFIG } from '../data/constants';
import { MOCK_PROMPTS } from '../data/mockPrompts';

const PROMPTS_KEY = 'promptvault_ai_entries_v1';
const SETTINGS_KEY = 'promptvault_ai_settings_v1';
const COLLECTION_NAME = 'promptvault_prompts';

export const DEFAULT_API_SETTINGS: ApiSettings = {
  geminiApiKey: '',
  metaApiKey: '',
  openaiApiKey: '',
  useFirebase: false,
  firebaseConfig: { ...EMPTY_FIREBASE_CONFIG },
};

let cachedApp: FirebaseApp | null = null;
let cachedDb: Firestore | null = null;

function getDb(settings: ApiSettings): Firestore | null {
  if (!settings.useFirebase || !settings.firebaseConfig.apiKey || !settings.firebaseConfig.projectId) {
    return null;
  }
  try {
    if (!cachedApp) {
      const existing = getApps();
      cachedApp = existing.length > 0 ? existing[0] : initializeApp(settings.firebaseConfig);
    }
    if (!cachedDb) {
      cachedDb = getFirestore(cachedApp);
    }
    return cachedDb;
  } catch {
    return null;
  }
}

export function loadApiSettings(): ApiSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_API_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_API_SETTINGS,
      ...parsed,
      firebaseConfig: {
        ...EMPTY_FIREBASE_CONFIG,
        ...(parsed.firebaseConfig || {}),
      },
    };
  } catch {
    return DEFAULT_API_SETTINGS;
  }
}

export function saveApiSettings(settings: ApiSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  // Reset cached firebase instance on config change
  cachedDb = null;
}

export async function loadPrompts(settings: ApiSettings): Promise<{
  entries: PromptEntry[];
  source: 'firebase' | 'local';
}> {
  const db = getDb(settings);
  if (db) {
    try {
      const snap = await getDocs(collection(db, COLLECTION_NAME));
      if (!snap.empty) {
        const items = snap.docs
          .map((d) => d.data() as PromptEntry)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        return { entries: items, source: 'firebase' };
      }
    } catch {
      // Fallback seamlessly to LocalStorage
    }
  }

  try {
    const raw = localStorage.getItem(PROMPTS_KEY);
    if (!raw) {
      localStorage.setItem(PROMPTS_KEY, JSON.stringify(MOCK_PROMPTS));
      return { entries: MOCK_PROMPTS, source: 'local' };
    }
    const parsed = JSON.parse(raw) as PromptEntry[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { entries: MOCK_PROMPTS, source: 'local' };
    }
    return { entries: parsed, source: 'local' };
  } catch {
    return { entries: MOCK_PROMPTS, source: 'local' };
  }
}

export async function persistPrompt(entry: PromptEntry, settings: ApiSettings): Promise<void> {
  const current = readLocalPrompts();
  const next = [entry, ...current.filter((item) => item.id !== entry.id)];
  localStorage.setItem(PROMPTS_KEY, JSON.stringify(next));

  const db = getDb(settings);
  if (db) {
    try {
      await setDoc(doc(db, COLLECTION_NAME, entry.id), entry);
    } catch {
      // LocalStorage already saved
    }
  }
}

export async function removePrompt(id: string, settings: ApiSettings): Promise<void> {
  const current = readLocalPrompts();
  const next = current.filter((item) => item.id !== id);
  localStorage.setItem(PROMPTS_KEY, JSON.stringify(next));

  const db = getDb(settings);
  if (db) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch {
      // LocalStorage already updated
    }
  }
}

export function resetToMockLibrary(): PromptEntry[] {
  localStorage.setItem(PROMPTS_KEY, JSON.stringify(MOCK_PROMPTS));
  return MOCK_PROMPTS;
}

function readLocalPrompts(): PromptEntry[] {
  try {
    const raw = localStorage.getItem(PROMPTS_KEY);
    if (!raw) return [...MOCK_PROMPTS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...MOCK_PROMPTS];
  } catch {
    return [...MOCK_PROMPTS];
  }
}
