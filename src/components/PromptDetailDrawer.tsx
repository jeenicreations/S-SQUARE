import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Copy,
  Check,
  Save,
  Trash2,
  ExternalLink,
  Layers,
  Sparkles,
  Image as ImageIcon,
  Type,
  Palette,
  FileCode2,
} from 'lucide-react';
import { ProjectType, PromptEntry } from '../types';
import {
  AI_PROVIDER_META,
  BUSINESS_SECTORS,
  PROJECT_TYPES,
} from '../data/constants';
import { PlatformIcon } from './PlatformIcon';

interface PromptDetailDrawerProps {
  entry: PromptEntry | null;
  onClose: () => void;
  onSave: (updated: PromptEntry) => void;
  onDelete: (id: string) => void;
  onCopy: (text: string, label?: string) => void;
}

export function PromptDetailDrawer({
  entry,
  onClose,
  onSave,
  onDelete,
  onCopy,
}: PromptDetailDrawerProps) {
  const [draft, setDraft] = useState<PromptEntry | null>(null);
  const [copiedMaster, setCopiedMaster] = useState(false);

  useEffect(() => {
    setDraft(entry ? structuredClone(entry) : null);
    setCopiedMaster(false);
  }, [entry]);

  const handleSave = () => {
    if (!draft) return;
    onSave({ ...draft, updatedAt: new Date().toISOString() });
    onClose();
  };

  const handleCopyMaster = () => {
    if (!draft) return;
    onCopy(draft.structured.masterPrompt, draft.title);
    setCopiedMaster(true);
    window.setTimeout(() => setCopiedMaster(false), 1800);
  };

  return (
    <AnimatePresence>
      {draft && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-2xl h-full glass-panel border-y-0 border-r-0 border-l border-white/10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3 bg-black/30">
              <div className="flex items-center gap-2.5 min-w-0">
                <PlatformIcon platform={draft.sourcePlatform} showLabel />
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] border ${AI_PROVIDER_META[draft.aiUsed].badge}`}
                >
                  {draft.aiModelLabel}
                </span>
                <span className="text-[10px] font-mono text-emerald-300 hidden sm:inline">
                  {draft.thumbnailSizeKB} KB • Video purged
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Thumbnail Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-zinc-950">
                <img
                  src={draft.thumbnailDataUrl}
                  alt={draft.title}
                  className="w-full h-full object-cover"
                />
                {draft.sourceUrl && (
                  <a
                    href={draft.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/75 hover:bg-black text-xs text-white border border-white/15 backdrop-blur-md transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Open Source</span>
                  </a>
                )}
              </div>

              {/* Metadata Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl glass-input text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                    Project Type
                  </label>
                  <select
                    value={draft.type}
                    onChange={(e) =>
                      setDraft({ ...draft, type: e.target.value as ProjectType })
                    }
                    className="w-full h-10 px-3 rounded-xl glass-input text-sm bg-zinc-950"
                  >
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t} className="bg-zinc-950">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                    Business Sector (Top 30)
                  </label>
                  <select
                    value={draft.sector}
                    onChange={(e) => setDraft({ ...draft, sector: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl glass-input text-sm bg-zinc-950"
                  >
                    {BUSINESS_SECTORS.map((s) => (
                      <option key={s} value={s} className="bg-zinc-950">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[11px] font-medium text-zinc-400 block mb-1">
                    Summary Description
                  </label>
                  <textarea
                    rows={2}
                    value={draft.description}
                    onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs leading-relaxed resize-none"
                  />
                </div>
              </div>

              {/* Extracted Color Palette & Typography */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 mb-2.5">
                    <Palette className="w-3.5 h-3.5 text-cyan-400" />
                    Color Palette
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {draft.structured.colorPalette.map((hex, i) => (
                      <button
                        key={`${hex}-${i}`}
                        type="button"
                        onClick={() => onCopy(hex, `Color ${hex}`)}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/40 border border-white/10 hover:border-cyan-400/40 text-[11px] font-mono text-zinc-300 transition-colors"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                        {hex}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 mb-2.5">
                    <Type className="w-3.5 h-3.5 text-indigo-400" />
                    Typography Pairing
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">
                    <span className="text-zinc-500">Display:</span> {draft.structured.typography.display}
                  </p>
                  <p className="text-[11px] text-zinc-300 leading-relaxed mt-1">
                    <span className="text-zinc-500">Body:</span> {draft.structured.typography.body}
                  </p>
                </div>
              </div>

              {/* Master Antigravity Prompt Editor */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-cyan-200 flex items-center gap-1.5">
                    <FileCode2 className="w-4 h-4 text-cyan-400" />
                    Google Antigravity Master Prompt
                  </label>
                  <button
                    onClick={handleCopyMaster}
                    className={`px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-all ${
                      copiedMaster
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                        : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/30'
                    }`}
                  >
                    {copiedMaster ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedMaster ? 'Copied!' : 'Copy Master Prompt'}</span>
                  </button>
                </div>
                <textarea
                  rows={12}
                  value={draft.structured.masterPrompt}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      structured: { ...draft.structured, masterPrompt: e.target.value },
                    })
                  }
                  className="w-full p-3.5 rounded-xl glass-input font-mono text-xs leading-relaxed text-zinc-200"
                />
              </div>

              {/* Structured Sub-Sections */}
              <div className="space-y-3">
                <EditableSection
                  icon={<Layers className="w-3.5 h-3.5 text-cyan-400" />}
                  label="Exact Layout & Sections"
                  value={draft.structured.layoutAndSections}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      structured: { ...draft.structured, layoutAndSections: v },
                    })
                  }
                />
                <EditableSection
                  icon={<Sparkles className="w-3.5 h-3.5 text-indigo-400" />}
                  label="3D & Motion Details"
                  value={draft.structured.motionAnd3D}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      structured: { ...draft.structured, motionAnd3D: v },
                    })
                  }
                />
                <EditableSection
                  icon={<ImageIcon className="w-3.5 h-3.5 text-emerald-400" />}
                  label="Media Placeholders (Auto-Generate Instructions)"
                  value={draft.structured.mediaPlaceholders}
                  onChange={(v) =>
                    setDraft({
                      ...draft,
                      structured: { ...draft.structured, mediaPlaceholders: v },
                    })
                  }
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-white/[0.08] bg-black/40 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  onDelete(draft.id);
                  onClose();
                }}
                className="h-10 px-3.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-400/25 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="h-10 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 text-xs font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="h-10 px-5 rounded-xl neon-btn text-xs inline-flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function EditableSection({
  icon,
  label,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-3">
      <label className="text-[11px] font-semibold text-zinc-300 flex items-center gap-1.5 mb-2">
        {icon}
        {label}
      </label>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2.5 rounded-lg glass-input text-xs leading-relaxed text-zinc-300"
      />
    </div>
  );
}
