import { useEffect, useMemo, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  KeyRound,
  Sparkles,
  Database,
  FolderOpen,
  ShieldCheck,
} from 'lucide-react';
import { ApiSettings, ProjectType, PromptEntry, ToastItem } from './types';
import {
  loadApiSettings,
  loadPrompts,
  persistPrompt,
  removePrompt,
  resetToMockLibrary,
  saveApiSettings,
} from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { CommandPasteBar } from './components/CommandPasteBar';
import { FilterBar, TypeFilter, ViewMode } from './components/FilterBar';
import { PromptCard } from './components/PromptCard';
import { PromptTable } from './components/PromptTable';
import { PromptDetailDrawer } from './components/PromptDetailDrawer';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import { ToastStack } from './components/Toast';

export default function App() {
  const [settings, setSettings] = useState<ApiSettings>(() => loadApiSettings());
  const [entries, setEntries] = useState<PromptEntry[]>([]);
  const [storageSource, setStorageSource] = useState<'firebase' | 'local'>('local');
  const [loading, setLoading] = useState(true);

  const [selectedSector, setSelectedSector] = useState<string | 'All'>('All');
  const [selectedType, setSelectedType] = useState<TypeFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const [editingEntry, setEditingEntry] = useState<PromptEntry | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback(
    (
      title: string,
      description?: string,
      variant: ToastItem['variant'] = 'success'
    ) => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadPrompts(settings).then(({ entries: loaded, source }) => {
      if (!active) return;
      setEntries(loaded);
      setStorageSource(source);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [settings]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      if (selectedSector !== 'All' && item.sector !== selectedSector) return false;
      if (selectedType !== 'All' && item.type !== selectedType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.aiModelLabel.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [entries, selectedSector, selectedType, searchQuery]);

  const hasApiKeysCount = useMemo(() => {
    let n = 0;
    if (settings.geminiApiKey.trim()) n++;
    if (settings.metaApiKey.trim()) n++;
    if (settings.openaiApiKey.trim()) n++;
    return n;
  }, [settings]);

  const handleCopyText = async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(
        'Copied to clipboard!',
        label ? `Ready to paste "${label}" into Google Antigravity.` : undefined,
        'success'
      );
    } catch {
      notify('Copy failed', 'Please select and copy the prompt manually.', 'warning');
    }
  };

  const handleCopyEntry = (entry: PromptEntry) => {
    handleCopyText(entry.structured.masterPrompt, entry.title);
  };

  const handlePromptCreated = async (entry: PromptEntry, metaInfo?: string) => {
    setEntries((prev) => [entry, ...prev]);
    await persistPrompt(entry, settings);
    notify(`Prompt extracted: ${entry.title}`, metaInfo || `Classified under ${entry.sector}`, 'success');
    setSelectedType('All');
    setSelectedSector('All');
  };

  const handleSaveEntry = async (updated: PromptEntry) => {
    setEntries((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    await persistPrompt(updated, settings);
    notify('Changes saved', `"${updated.title}" updated in your vault.`, 'success');
  };

  const handleDeleteEntry = async (id: string) => {
    const target = entries.find((e) => e.id === id);
    setEntries((prev) => prev.filter((item) => item.id !== id));
    await removePrompt(id, settings);
    notify('Deleted prompt', target ? `Removed "${target.title}" from library.` : undefined, 'info');
  };

  const handleMoveType = async (id: string, type: ProjectType) => {
    const target = entries.find((e) => e.id === id);
    if (!target || target.type === type) return;
    const updated = { ...target, type, updatedAt: new Date().toISOString() };
    setEntries((prev) => prev.map((item) => (item.id === id ? updated : item)));
    await persistPrompt(updated, settings);
    notify('Category updated', `Moved "${target.title}" → ${type}`, 'info');
  };

  const handleSaveSettings = (next: ApiSettings) => {
    setSettings(next);
    saveApiSettings(next);
    notify('API settings saved', 'Routing preferences updated locally.', 'success');
  };

  const handleResetLibrary = () => {
    const restored = resetToMockLibrary();
    setEntries(restored);
    setSelectedSector('All');
    setSelectedType('All');
    setSearchQuery('');
    notify('Sample library restored', 'Loaded curated 3D, E-Commerce & SaaS examples.', 'info');
  };

  return (
    <div className="min-h-screen bg-[#09090B] ambient-bg bg-grid-pattern text-zinc-100 flex">
      {/* Left Sidebar */}
      <Sidebar
        entries={entries}
        selectedSector={selectedSector}
        onSelectSector={setSelectedSector}
        onOpenSettings={() => setSettingsOpen(true)}
        onResetLibrary={handleResetLibrary}
        storageSource={storageSource}
        hasApiKeysCount={hasApiKeysCount}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 border-b border-white/[0.06] bg-[#09090B]/75 backdrop-blur-xl">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-200 hover:bg-white/[0.1]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-base sm:text-lg text-white truncate flex items-center gap-2">
                <span>{selectedSector === 'All' ? 'Prompt Library' : selectedSector}</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-zinc-300">
                  {filteredEntries.length} {filteredEntries.length === 1 ? 'prompt' : 'prompts'}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-white/[0.04] border border-white/[0.08] text-zinc-400">
              <Database className="w-3.5 h-3.5 text-cyan-400" />
              {storageSource === 'firebase' ? 'Firestore' : 'LocalStorage'}
            </span>
            <button
              onClick={() => setSettingsOpen(true)}
              className="h-9 px-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-medium text-zinc-100 inline-flex items-center gap-2 transition-all"
            >
              <KeyRound className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">API Settings</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  hasApiKeysCount > 0 ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-zinc-500'
                }`}
              />
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6 max-w-[1600px] w-full mx-auto">
          {/* Hero Command / Paste Bar */}
          <CommandPasteBar
            settings={settings}
            onPromptCreated={handlePromptCreated}
            onNotify={notify}
          />

          {/* Compact Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <StatCard
              label="Total Prompts"
              value={String(entries.length)}
              sub="Antigravity-ready blueprints"
              accent="cyan"
            />
            <StatCard
              label="Active Sectors"
              value={String(new Set(entries.map((e) => e.sector)).size)}
              sub="Out of 30 industries"
              accent="indigo"
            />
            <StatCard
              label="3D & SaaS Specs"
              value={String(
                entries.filter((e) => e.type === '3D Website' || e.type === 'Software / SaaS').length
              )}
              sub="Interactive WebGL & OS UI"
              accent="cyan"
            />
            <StatCard
              label="Storage Saved"
              value={`${entries.reduce((s, e) => s + e.thumbnailSizeKB, 0)} KB`}
              sub="Raw videos auto-deleted"
              accent="emerald"
              icon={<ShieldCheck className="w-4 h-4 text-emerald-400" />}
            />
          </div>

          {/* Type Filter Tabs + Search + Grid/Table Toggle */}
          <FilterBar
            entries={entries}
            selectedType={selectedType}
            onSelectType={setSelectedType}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            selectedSector={selectedSector}
            onClearSector={() => setSelectedSector('All')}
          />

          {/* Library View */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl glass-card animate-pulse border border-white/[0.06]"
                />
              ))}
            </div>
          ) : filteredEntries.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel rounded-2xl py-16 px-6 text-center border border-dashed border-white/15"
            >
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mx-auto mb-3">
                <FolderOpen className="w-6 h-6 text-cyan-300" />
              </div>
              <h3 className="text-base font-semibold text-white font-display">
                No matching prompts found
              </h3>
              <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
                Try clearing your filters, or paste a YouTube / Instagram / Facebook link above to extract a new website prompt.
              </p>
              <button
                onClick={() => {
                  setSelectedSector('All');
                  setSelectedType('All');
                  setSearchQuery('');
                }}
                className="mt-4 h-9 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-cyan-200 transition-colors"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-8">
              <AnimatePresence mode="popLayout">
                {filteredEntries.map((entry, idx) => (
                  <PromptCard
                    key={entry.id}
                    entry={entry}
                    index={idx}
                    onCopy={handleCopyEntry}
                    onEdit={setEditingEntry}
                    onDelete={handleDeleteEntry}
                    onMoveType={handleMoveType}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="pb-8">
              <PromptTable
                entries={filteredEntries}
                onCopy={handleCopyEntry}
                onEdit={setEditingEntry}
                onDelete={handleDeleteEntry}
                onMoveType={handleMoveType}
              />
            </div>
          )}
        </main>
      </div>

      {/* Edit Prompt Drawer */}
      <PromptDetailDrawer
        entry={editingEntry}
        onClose={() => setEditingEntry(null)}
        onSave={handleSaveEntry}
        onDelete={handleDeleteEntry}
        onCopy={handleCopyText}
      />

      {/* API Settings Modal */}
      <ApiSettingsModal
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveSettings}
      />

      {/* Toast Notifications */}
      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
  icon,
}: {
  label: string;
  value: string;
  sub: string;
  accent: 'cyan' | 'indigo' | 'emerald';
  icon?: React.ReactNode;
}) {
  const accentText =
    accent === 'cyan'
      ? 'text-cyan-300'
      : accent === 'indigo'
        ? 'text-indigo-300'
        : 'text-emerald-300';

  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col justify-between border border-white/[0.07]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-400">{label}</span>
        {icon || <Sparkles className={`w-3.5 h-3.5 ${accentText} opacity-75`} />}
      </div>
      <div className="mt-2">
        <p className={`text-xl sm:text-2xl font-bold font-display ${accentText}`}>{value}</p>
        <p className="text-[11px] text-zinc-500 mt-0.5">{sub}</p>
      </div>
    </div>
  );
}
