import { useState } from 'react';
import { Copy, Check, Pencil, Trash2 } from 'lucide-react';
import { ProjectType, PromptEntry } from '../types';
import {
  AI_PROVIDER_META,
  PROJECT_TYPES,
  TYPE_BADGE_STYLES,
} from '../data/constants';
import { PlatformIcon } from './PlatformIcon';

interface PromptTableProps {
  entries: PromptEntry[];
  onCopy: (entry: PromptEntry) => void;
  onEdit: (entry: PromptEntry) => void;
  onDelete: (id: string) => void;
  onMoveType: (id: string, type: ProjectType) => void;
}

export function PromptTable({
  entries,
  onCopy,
  onEdit,
  onDelete,
  onMoveType,
}: PromptTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (entry: PromptEntry) => {
    onCopy(entry);
    setCopiedId(entry.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 1500);
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-white/[0.08]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr className="border-b border-white/[0.08] bg-white/[0.02] text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              <th className="py-3 pl-4 pr-3 w-24">Thumb</th>
              <th className="py-3 px-3">Title</th>
              <th className="py-3 px-3 w-40">Type</th>
              <th className="py-3 px-3 w-52">Sector</th>
              <th className="py-3 px-3 w-28">Source</th>
              <th className="py-3 px-3 w-32">AI Used</th>
              <th className="py-3 px-3 w-28">Date</th>
              <th className="py-3 pl-3 pr-4 w-44 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06] text-xs">
            {entries.map((entry) => {
              const aiMeta = AI_PROVIDER_META[entry.aiUsed];
              const isCopied = copiedId === entry.id;
              return (
                <tr
                  key={entry.id}
                  className="hover:bg-white/[0.03] transition-colors group"
                >
                  <td className="py-2.5 pl-4 pr-3">
                    <button
                      onClick={() => onEdit(entry)}
                      className="block w-16 h-10 rounded-lg overflow-hidden border border-white/10 bg-zinc-950"
                    >
                      <img
                        src={entry.thumbnailDataUrl}
                        alt={entry.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  </td>
                  <td className="py-2.5 px-3">
                    <button
                      onClick={() => onEdit(entry)}
                      className="text-left font-semibold text-zinc-100 hover:text-cyan-300 transition-colors line-clamp-1"
                    >
                      {entry.title}
                    </button>
                    <p className="text-[11px] text-zinc-500 line-clamp-1 mt-0.5">
                      {entry.thumbnailSizeKB} KB compressed • {entry.tags.slice(0, 3).join(', ')}
                    </p>
                  </td>
                  <td className="py-2.5 px-3">
                    <select
                      value={entry.type}
                      onChange={(e) => onMoveType(entry.id, e.target.value as ProjectType)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-medium border bg-zinc-950/90 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400/50 ${TYPE_BADGE_STYLES[entry.type]}`}
                      aria-label={`Change category for ${entry.title}`}
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-zinc-950 text-zinc-100">
                          {t}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2.5 px-3 text-zinc-300">{entry.sector}</td>
                  <td className="py-2.5 px-3">
                    <PlatformIcon platform={entry.sourcePlatform} showLabel />
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] border ${aiMeta.badge}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${aiMeta.dot}`} />
                      {aiMeta.name}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-zinc-400">
                    {new Date(entry.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: '2-digit',
                    })}
                  </td>
                  <td className="py-2.5 pl-3 pr-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleCopy(entry)}
                        className={`h-8 px-2.5 rounded-lg text-[11px] font-medium inline-flex items-center gap-1 border transition-all ${
                          isCopied
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35'
                            : 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border-cyan-400/30'
                        }`}
                        title="Copy Antigravity Master Prompt"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                      <button
                        onClick={() => onEdit(entry)}
                        className="h-8 w-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center"
                        title="Edit Prompt"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(entry.id)}
                        className="h-8 w-8 rounded-lg bg-white/[0.04] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/35 text-zinc-400 hover:text-rose-300 flex items-center justify-center"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
