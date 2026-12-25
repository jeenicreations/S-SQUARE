import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Copy,
  Check,
  Trash2,
  FolderInput,
  Pencil,
  Sparkles,
} from 'lucide-react';
import { PromptEntry, ProjectType } from '../types';
import {
  AI_PROVIDER_META,
  PROJECT_TYPES,
  TYPE_BADGE_STYLES,
} from '../data/constants';
import { PlatformIcon } from './PlatformIcon';

interface PromptCardProps {
  entry: PromptEntry;
  index: number;
  onCopy: (entry: PromptEntry) => void;
  onEdit: (entry: PromptEntry) => void;
  onDelete: (id: string) => void;
  onMoveType: (id: string, type: ProjectType) => void;
}

export function PromptCard({
  entry,
  index,
  onCopy,
  onEdit,
  onDelete,
  onMoveType,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [showMoveMenu, setShowMoveMenu] = useState(false);
  const aiMeta = AI_PROVIDER_META[entry.aiUsed];

  const handleCopy = () => {
    onCopy(entry);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      className="group glass-card-hover rounded-2xl overflow-hidden flex flex-col relative"
    >
      {/* Thumbnail */}
      <button
        type="button"
        onClick={() => onEdit(entry)}
        className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 text-left focus:outline-none"
      >
        <img
          src={entry.thumbnailDataUrl}
          alt={entry.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-[#09090B]/30" />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-md ${TYPE_BADGE_STYLES[entry.type]}`}
          >
            {entry.type}
          </span>
          <PlatformIcon platform={entry.sourcePlatform} />
        </div>

        {/* Bottom Storage Saved Tag */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px]">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/65 border border-white/10 text-zinc-200 backdrop-blur-md">
            <span className={`w-1.5 h-1.5 rounded-full ${aiMeta.dot}`} />
            {aiMeta.name}
          </span>
          <span className="font-mono px-2 py-0.5 rounded-full bg-black/65 border border-white/10 text-emerald-300 backdrop-blur-md">
            {entry.thumbnailSizeKB} KB
          </span>
        </div>
      </button>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1 gap-2.5">
        <div>
          <span className="text-[11px] font-medium text-indigo-300/90 line-clamp-1">
            {entry.sector}
          </span>
          <h3
            onClick={() => onEdit(entry)}
            className="text-sm font-semibold text-white mt-0.5 leading-snug line-clamp-1 cursor-pointer hover:text-cyan-300 transition-colors font-display"
          >
            {entry.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
            {entry.description}
          </p>
        </div>

        {/* Color Palette Dots */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1">
            {entry.structured.colorPalette.slice(0, 5).map((hex, i) => (
              <span
                key={`${hex}-${i}`}
                title={hex}
                className="w-3.5 h-3.5 rounded-full border border-white/20"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-zinc-500">
            {new Date(entry.createdAt).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>

        {/* Actions Footer */}
        <div className="mt-auto pt-2.5 border-t border-white/[0.06] flex items-center gap-1.5 relative">
          <button
            onClick={handleCopy}
            className={`flex-1 h-9 px-3 rounded-xl text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all ${
              copied
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                : 'neon-btn'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied Prompt</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Prompt</span>
              </>
            )}
          </button>

          <button
            onClick={() => onEdit(entry)}
            className="h-9 w-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
            title="Edit Prompt & Details"
            aria-label="Edit Prompt"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowMoveMenu((v) => !v)}
              className="h-9 w-9 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-cyan-300 flex items-center justify-center transition-colors"
              title="Move Category"
              aria-label="Move Category"
            >
              <FolderInput className="w-3.5 h-3.5" />
            </button>

            {showMoveMenu && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setShowMoveMenu(false)}
                />
                <div className="absolute bottom-11 right-0 z-30 w-44 rounded-xl glass-panel border border-white/15 p-1.5 shadow-2xl">
                  <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    Move to Type
                  </div>
                  {PROJECT_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        onMoveType(entry.id, t);
                        setShowMoveMenu(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                        entry.type === t
                          ? 'bg-cyan-500/20 text-cyan-200'
                          : 'text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            onClick={() => onDelete(entry.id)}
            className="h-9 w-9 rounded-xl bg-white/[0.04] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/35 text-zinc-400 hover:text-rose-300 flex items-center justify-center transition-colors"
            title="Delete Prompt"
            aria-label="Delete Prompt"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
