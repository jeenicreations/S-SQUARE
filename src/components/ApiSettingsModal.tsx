import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  KeyRound,
  Cpu,
  Database,
  ShieldCheck,
  Eye,
  EyeOff,
  Save,
} from 'lucide-react';
import { ApiSettings } from '../types';

interface ApiSettingsModalProps {
  open: boolean;
  settings: ApiSettings;
  onClose: () => void;
  onSave: (settings: ApiSettings) => void;
}

export function ApiSettingsModal({ open, settings, onClose, onSave }: ApiSettingsModalProps) {
  const [draft, setDraft] = useState<ApiSettings>(settings);
  const [showKeys, setShowKeys] = useState(false);

  useEffect(() => {
    if (open) setDraft(structuredClone(settings));
  }, [open, settings]);

  const inputType = showKeys ? 'text' : 'password';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-xl glass-panel rounded-2xl border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between bg-black/30">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                  <KeyRound className="w-4 h-4 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white font-display">
                    API Routing &amp; Storage Settings
                  </h2>
                  <p className="text-[11px] text-zinc-400">
                    Keys are stored locally in your browser &amp; never sent to third-party servers.
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 overflow-y-auto space-y-5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Leave blank to use instant built-in synthesizer
                </span>
                <button
                  type="button"
                  onClick={() => setShowKeys((v) => !v)}
                  className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
                >
                  {showKeys ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showKeys ? 'Hide keys' : 'Show keys'}
                </button>
              </div>

              {/* AI Provider Keys */}
              <div className="space-y-3.5">
                <div className="rounded-xl bg-cyan-500/[0.04] border border-cyan-400/20 p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-cyan-200 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      Google Gemini API Key
                    </label>
                    <span className="text-[10px] font-mono text-cyan-300/90">
                      Default • YouTube &amp; Video
                    </span>
                  </div>
                  <input
                    type={inputType}
                    value={draft.geminiApiKey}
                    onChange={(e) => setDraft({ ...draft, geminiApiKey: e.target.value })}
                    placeholder="AIzaSy..."
                    className="w-full h-9 px-3 rounded-lg glass-input text-xs font-mono"
                  />
                </div>

                <div className="rounded-xl bg-indigo-500/[0.04] border border-indigo-400/20 p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-indigo-200 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                      Meta AI / Llama API Key
                    </label>
                    <span className="text-[10px] font-mono text-indigo-300/90">
                      Instagram &amp; Facebook
                    </span>
                  </div>
                  <input
                    type={inputType}
                    value={draft.metaApiKey}
                    onChange={(e) => setDraft({ ...draft, metaApiKey: e.target.value })}
                    placeholder="LLM|... or meta-..."
                    className="w-full h-9 px-3 rounded-lg glass-input text-xs font-mono"
                  />
                </div>

                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-400/20 p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-emerald-200 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                      OpenAI (ChatGPT) API Key
                    </label>
                    <span className="text-[10px] font-mono text-emerald-300/90">
                      Uploaded Videos &amp; Copy
                    </span>
                  </div>
                  <input
                    type={inputType}
                    value={draft.openaiApiKey}
                    onChange={(e) => setDraft({ ...draft, openaiApiKey: e.target.value })}
                    placeholder="sk-proj-..."
                    className="w-full h-9 px-3 rounded-lg glass-input text-xs font-mono"
                  />
                </div>
              </div>

              {/* Optional Firebase Firestore Sync */}
              <div className="rounded-xl bg-white/[0.025] border border-white/[0.08] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Firebase Firestore Sync (Optional)
                      </p>
                      <p className="text-[10px] text-zinc-400">
                        Automatically falls back to LocalStorage if disabled or offline.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draft.useFirebase}
                    onClick={() => setDraft({ ...draft, useFirebase: !draft.useFirebase })}
                    className={`w-10 h-5 rounded-full transition-colors p-0.5 ${
                      draft.useFirebase ? 'bg-cyan-500' : 'bg-zinc-700'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                        draft.useFirebase ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {draft.useFirebase && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {(
                      [
                        ['apiKey', 'API Key'],
                        ['projectId', 'Project ID'],
                        ['authDomain', 'Auth Domain'],
                        ['appId', 'App ID'],
                      ] as const
                    ).map(([field, label]) => (
                      <div key={field}>
                        <label className="text-[10px] text-zinc-400 block mb-1">{label}</label>
                        <input
                          type="text"
                          value={draft.firebaseConfig[field]}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              firebaseConfig: {
                                ...draft.firebaseConfig,
                                [field]: e.target.value,
                              },
                            })
                          }
                          placeholder={label}
                          className="w-full h-8 px-2.5 rounded-lg glass-input text-[11px] font-mono"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-white/[0.08] bg-black/40 flex items-center justify-end gap-2">
              <button
                onClick={onClose}
                className="h-9 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSave(draft);
                  onClose();
                }}
                className="h-9 px-5 rounded-xl neon-btn text-xs inline-flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Settings</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
