import { useMemo, useState } from 'react';
import {
  Sparkles,
  LayoutGrid,
  Settings,
  Database,
  Search,
  Layers,
  HardDrive,
  X,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS_SECTORS } from '../data/constants';
import { PromptEntry } from '../types';

interface SidebarProps {
  entries: PromptEntry[];
  selectedSector: string | 'All';
  onSelectSector: (sector: string | 'All') => void;
  onOpenSettings: () => void;
  onResetLibrary: () => void;
  storageSource: 'firebase' | 'local';
  hasApiKeysCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  entries,
  selectedSector,
  onSelectSector,
  onOpenSettings,
  onResetLibrary,
  storageSource,
  hasApiKeysCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [sectorQuery, setSectorQuery] = useState('');

  const sectorCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of entries) {
      map[item.sector] = (map[item.sector] || 0) + 1;
    }
    return map;
  }, [entries]);

  const filteredSectors = useMemo(() => {
    const q = sectorQuery.trim().toLowerCase();
    if (!q) return BUSINESS_SECTORS;
    return BUSINESS_SECTORS.filter((s) => s.toLowerCase().includes(q));
  }, [sectorQuery]);

  const totalThumbnailKB = useMemo(
    () => entries.reduce((sum, item) => sum + (item.thumbnailSizeKB || 0), 0),
    [entries]
  );

  const sidebarContent = (
    <aside className="flex flex-col h-full w-72 shrink-0 glass-panel border-y-0 border-l-0 border-r border-white/[0.08]">
      {/* Brand Header */}
      <div className="px-5 pt-5 pb-4 flex items-center justify-between border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-neonCyan">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-base tracking-tight text-white">
                PromptVault
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                AI
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-none mt-0.5">
              Antigravity Prompt Library
            </p>
          </div>
        </div>
        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Navigation */}
      <div className="px-3 py-3 space-y-1 border-b border-white/[0.06]">
        <button
          onClick={() => {
            onSelectSector('All');
            onCloseMobile();
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
            selectedSector === 'All'
              ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/25 shadow-sm'
              : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white border border-transparent'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <LayoutGrid className="w-4 h-4" />
            All Prompts
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/[0.07] text-zinc-300">
            {entries.length}
          </span>
        </button>

        <button
          onClick={() => {
            onOpenSettings();
            onCloseMobile();
          }}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-white transition-all border border-transparent"
        >
          <span className="flex items-center gap-2.5">
            <Settings className="w-4 h-4" />
            API Routing Keys
          </span>
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
              hasApiKeysCount > 0
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                : 'bg-zinc-800/80 text-zinc-400 border-white/10'
            }`}
          >
            {hasApiKeysCount}/3 Live
          </span>
        </button>
      </div>

      {/* Top 30 Business Sectors */}
      <div className="flex-1 flex flex-col min-h-0 px-3 pt-3">
        <div className="px-2 mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            Top 30 Sectors
          </span>
          {selectedSector !== 'All' && (
            <button
              onClick={() => onSelectSector('All')}
              className="text-[11px] text-cyan-400 hover:text-cyan-300"
            >
              Clear
            </button>
          )}
        </div>

        <div className="px-1 mb-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={sectorQuery}
              onChange={(e) => setSectorQuery(e.target.value)}
              placeholder="Filter 30 industries..."
              className="w-full glass-input rounded-lg pl-8 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-0.5 pr-1 pb-3">
          {filteredSectors.map((sector) => {
            const count = sectorCounts[sector] || 0;
            const active = selectedSector === sector;
            const idx = BUSINESS_SECTORS.indexOf(sector) + 1;
            return (
              <button
                key={sector}
                onClick={() => {
                  onSelectSector(sector);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-white border border-cyan-400/30'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span className="truncate flex items-center gap-2">
                  <span className="font-mono text-[10px] text-zinc-500 w-4 shrink-0">
                    {String(idx).padStart(2, '0')}
                  </span>
                  <span className="truncate">{sector}</span>
                </span>
                {count > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md shrink-0 ${
                      active
                        ? 'bg-cyan-400/20 text-cyan-200'
                        : 'bg-white/[0.06] text-zinc-300'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
          {filteredSectors.length === 0 && (
            <p className="text-xs text-zinc-500 text-center py-6">No matching sectors</p>
          )}
        </div>
      </div>

      {/* Storage Efficiency Footer */}
      <div className="p-3 border-t border-white/[0.06] space-y-2.5 bg-black/20">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
              <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
              Vault Footprint
            </span>
            <span className="font-mono text-emerald-300 text-[11px]">
              {totalThumbnailKB} KB
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(4, (totalThumbnailKB / 2048) * 100))}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500">
            <span className="flex items-center gap-1">
              <Database className="w-3 h-3" />
              {storageSource === 'firebase' ? 'Firestore Sync' : 'LocalStorage Mode'}
            </span>
            <span>Raw video deleted</span>
          </div>
        </div>

        <button
          onClick={onResetLibrary}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Restore Sample Prompts
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block sticky top-0 h-screen">{sidebarContent}</div>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
