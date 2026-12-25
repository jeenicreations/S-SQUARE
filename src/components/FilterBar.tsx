import { motion } from 'framer-motion';
import {
  Search,
  LayoutGrid,
  Table2,
  X,
} from 'lucide-react';
import { PROJECT_TYPES } from '../data/constants';
import { ProjectType, PromptEntry } from '../types';

export type TypeFilter = 'All' | ProjectType;
export type ViewMode = 'grid' | 'table';

interface FilterBarProps {
  entries: PromptEntry[];
  selectedType: TypeFilter;
  onSelectType: (type: TypeFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  selectedSector: string | 'All';
  onClearSector: () => void;
}

export function FilterBar({
  entries,
  selectedType,
  onSelectType,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  selectedSector,
  onClearSector,
}: FilterBarProps) {
  const tabs: Array<{ key: TypeFilter; label: string }> = [
    { key: 'All', label: 'All Projects' },
    ...PROJECT_TYPES.map((t) => ({ key: t, label: t })),
  ];

  const countFor = (key: TypeFilter) => {
    const base = selectedSector === 'All' ? entries : entries.filter((e) => e.sector === selectedSector);
    if (key === 'All') return base.length;
    return base.filter((e) => e.type === key).length;
  };

  return (
    <div className="space-y-3">
      {/* Type Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 -mx-1 px-1">
        {tabs.map((tab) => {
          const active = selectedType === tab.key;
          const count = countFor(tab.key);
          return (
            <button
              key={tab.key}
              onClick={() => onSelectType(tab.key)}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-2 border ${
                active
                  ? 'text-white border-cyan-400/35'
                  : 'text-zinc-400 hover:text-zinc-100 border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeTypeTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 -z-10"
                />
              )}
              <span>{tab.label}</span>
              <span
                className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                  active ? 'bg-cyan-400/20 text-cyan-200' : 'bg-white/[0.06] text-zinc-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Active Sector Chip + View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search prompts, sectors, tags, AI model..."
              className="w-full h-10 glass-input rounded-xl pl-9 pr-8 text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {selectedSector !== 'All' && (
            <button
              onClick={onClearSector}
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-medium hover:bg-indigo-500/25 transition-colors shrink-0"
              title="Remove sector filter"
            >
              <span className="truncate max-w-[160px]">{selectedSector}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Grid / Table View Toggle */}
        <div className="inline-flex items-center p-1 rounded-xl glass-panel border border-white/[0.08] self-start sm:self-auto">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === 'grid'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                : 'text-zinc-400 hover:text-zinc-100 border border-transparent'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Cards</span>
          </button>
          <button
            onClick={() => onViewModeChange('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === 'table'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                : 'text-zinc-400 hover:text-zinc-100 border border-transparent'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>Table</span>
          </button>
        </div>
      </div>
    </div>
  );
}
