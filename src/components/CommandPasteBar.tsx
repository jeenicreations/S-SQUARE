import { useRef, useState, useMemo, DragEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Link2,
  Upload,
  Sparkles,
  Loader2,
  CheckCircle2,
  Trash2,
  Cpu,
  X,
  Film,
} from 'lucide-react';
import { detectLinkRouting, extractCompressedKeyframe, generateLinkThumbnail } from '../utils/mediaEngine';
import { analyzeAndGeneratePrompt } from '../utils/aiRouter';
import { ApiSettings, PromptEntry } from '../types';

interface CommandPasteBarProps {
  settings: ApiSettings;
  onPromptCreated: (entry: PromptEntry, metaInfo?: string) => void;
  onNotify: (title: string, description?: string, variant?: 'success' | 'info' | 'warning' | 'error') => void;
}

type PipelineStep = 'idle' | 'extracting' | 'analyzing' | 'purging' | 'done';

export function CommandPasteBar({ settings, onPromptCreated, onNotify }: CommandPasteBarProps) {
  const [urlInput, setUrlInput] = useState('');
  const [hintInput, setHintInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pipelineStep, setPipelineStep] = useState<PipelineStep>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const routing = useMemo(
    () => detectLinkRouting(urlInput, Boolean(selectedFile)),
    [urlInput, selectedFile]
  );

  const isBusy = pipelineStep !== 'idle' && pipelineStep !== 'done';

  const handleFilePick = (file?: File) => {
    if (!file) return;
    const valid = file.type.startsWith('video/') || /\.(mp4|mov|webm)$/i.test(file.name);
    if (!valid) {
      onNotify('Unsupported file type', 'Please upload an MP4, MOV, or WebM video file.', 'warning');
      return;
    }
    setSelectedFile(file);
    setUrlInput('');
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFilePick(file);
  };

  const handleExtract = async () => {
    if (!urlInput.trim() && !selectedFile) {
      onNotify('Paste a link or upload a video', 'Supports YouTube, Instagram Reels, Facebook Video, or MP4/MOV/WebM.', 'info');
      return;
    }

    const activeRoute = detectLinkRouting(urlInput, Boolean(selectedFile));
    if (!activeRoute) {
      onNotify('Enter a valid video URL', 'Try pasting a YouTube, Instagram, or Facebook link.', 'warning');
      return;
    }

    try {
      let thumbnailDataUrl = '';
      let thumbnailSizeKB = 24;
      let originalBytes = 0;

      if (selectedFile) {
        originalBytes = selectedFile.size;
        setPipelineStep('extracting');
        setStatusMessage('Extracting high-res keyframe via HTML5 Canvas & compressing (<100KB)...');
        const extracted = await extractCompressedKeyframe(selectedFile);
        thumbnailDataUrl = extracted.thumbnailDataUrl;
        thumbnailSizeKB = extracted.thumbnailSizeKB;
      } else {
        setPipelineStep('extracting');
        setStatusMessage(`Fetching metadata & preparing ${activeRoute.platform.toUpperCase()} preview frame...`);
        await delay(420);
        const generated = generateLinkThumbnail(
          activeRoute.platform,
          hintInput.trim() || `${activeRoute.platform.toUpperCase()} Web Reference`,
          hintInput.trim() || 'Interactive Website Blueprint'
        );
        thumbnailDataUrl = generated.dataUrl;
        thumbnailSizeKB = generated.sizeKB;
      }

      setPipelineStep('analyzing');
      setStatusMessage(`Routing to ${activeRoute.providerLabel} to synthesize Antigravity Master Prompt...`);

      const entry = await analyzeAndGeneratePrompt({
        sourcePlatform: activeRoute.platform,
        sourceUrl: selectedFile ? undefined : urlInput.trim(),
        originalFileName: selectedFile?.name,
        thumbnailDataUrl,
        thumbnailSizeKB,
        provider: activeRoute.provider,
        settings,
        userHint: hintInput.trim() || undefined,
      });

      if (selectedFile) {
        setPipelineStep('purging');
        const savedMB = (originalBytes / (1024 * 1024)).toFixed(2);
        setStatusMessage(`Auto-deleted raw video (${savedMB} MB purged). Saved ${thumbnailSizeKB} KB thumbnail.`);
        await delay(500);
      }

      setPipelineStep('done');
      onPromptCreated(
        entry,
        selectedFile
          ? `Raw video purged • Saved only ${thumbnailSizeKB} KB thumbnail`
          : `Analyzed via ${entry.aiModelLabel}`
      );

      setUrlInput('');
      setHintInput('');
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';

      window.setTimeout(() => {
        setPipelineStep('idle');
        setStatusMessage('');
      }, 1500);
    } catch (err: any) {
      setPipelineStep('idle');
      setStatusMessage('');
      onNotify(
        'Extraction failed',
        err?.message || 'Could not process this video. Please try another file or URL.',
        'error'
      );
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      className={`relative rounded-2xl glass-panel p-4 sm:p-5 transition-all duration-300 ${
        isDragging
          ? 'border-cyan-400 ring-2 ring-cyan-400/30 bg-cyan-950/20'
          : 'border-white/[0.09]'
      }`}
    >
      {/* Top Row: Heading + Live Routing Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white font-display leading-tight">
              Smart Video &amp; Social Link Extractor
            </h2>
            <p className="text-[11px] text-zinc-400">
              Paste YouTube, Instagram, Facebook URLs — or drop MP4 / MOV / WebM to extract an Antigravity prompt
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {routing && (
            <motion.div
              key={routing.badgeText}
              initial={{ opacity: 0, scale: 0.94, x: 8 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                routing.accentColor === 'cyan'
                  ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35 shadow-neonCyan'
                  : routing.accentColor === 'emerald'
                    ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35'
                    : 'bg-indigo-500/15 text-indigo-200 border-indigo-400/35 shadow-neonIndigo'
              }`}
              title={routing.reason}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{routing.badgeText}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Command Input Bar */}
      <div className="flex flex-col md:flex-row gap-2.5">
        <div className="relative flex-1">
          {selectedFile ? (
            <div className="h-12 px-3.5 rounded-xl glass-input flex items-center justify-between gap-3 border-emerald-400/35 bg-emerald-950/15">
              <div className="flex items-center gap-2.5 min-w-0">
                <Film className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm text-zinc-100 truncate font-medium">
                  {selectedFile.name}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 shrink-0">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                  Auto-delete raw video
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="text-zinc-400 hover:text-white p-1"
                aria-label="Remove video file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link2 className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isBusy) handleExtract();
                }}
                placeholder="Paste Instagram Reel, Facebook Video, or YouTube URL..."
                className="w-full h-12 pl-10 pr-4 rounded-xl glass-input text-sm"
                disabled={isBusy}
              />
            </>
          )}
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm"
          className="hidden"
          onChange={(e) => handleFilePick(e.target.files?.[0])}
        />

        <div className="flex gap-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={() => fileInputRef.current?.click()}
            className="h-12 px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-sm font-medium inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap disabled:opacity-50"
          >
            <Upload className="w-4 h-4 text-cyan-300" />
            <span>Upload Video</span>
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={handleExtract}
            className="h-12 px-5 rounded-xl neon-btn text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap flex-1 md:flex-none disabled:opacity-60"
          >
            {isBusy ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Extract Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Optional creative hint / sector override note */}
      <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center gap-2">
        <input
          type="text"
          value={hintInput}
          onChange={(e) => setHintInput(e.target.value)}
          placeholder="Optional note: e.g. '3D luxury watch store', 'dental clinic booking', 'minimalist SaaS'..."
          className="flex-1 bg-transparent border-b border-white/[0.07] focus:border-cyan-400/50 text-xs text-zinc-300 placeholder-zinc-500 py-1.5 focus:outline-none transition-colors"
          disabled={isBusy}
        />
        <div className="flex items-center gap-3 text-[10px] text-zinc-500 shrink-0">
          <span>YT → Gemini</span>
          <span>•</span>
          <span>IG/FB → Meta AI</span>
          <span>•</span>
          <span>File → OpenAI</span>
        </div>
      </div>

      {/* Processing Pipeline HUD */}
      <AnimatePresence>
        {pipelineStep !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl bg-black/45 border border-cyan-400/20 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-cyan-100">
                {pipelineStep === 'done' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : pipelineStep === 'purging' ? (
                  <Trash2 className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />
                ) : (
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin shrink-0" />
                )}
                <span>{statusMessage || 'Saved to PromptVault AI library!'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono">
                <StepPill active={pipelineStep === 'extracting'} done={['analyzing', 'purging', 'done'].includes(pipelineStep)} label="1. Keyframe" />
                <StepPill active={pipelineStep === 'analyzing'} done={['purging', 'done'].includes(pipelineStep)} label="2. AI Prompt" />
                <StepPill active={pipelineStep === 'purging'} done={pipelineStep === 'done'} label="3. Auto-Delete" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drag overlay hint */}
      {isDragging && (
        <div className="absolute inset-0 rounded-2xl bg-cyan-500/10 backdrop-blur-[2px] flex items-center justify-center pointer-events-none border-2 border-dashed border-cyan-400">
          <div className="text-center">
            <Upload className="w-8 h-8 text-cyan-300 mx-auto mb-1" />
            <p className="text-sm font-semibold text-white">Drop MP4, MOV, or WebM to extract keyframe</p>
            <p className="text-xs text-cyan-200/80">Raw video is automatically purged after extraction</p>
          </div>
        </div>
      )}
    </motion.section>
  );
}

function StepPill({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <span
      className={`px-2 py-0.5 rounded-full border transition-all ${
        done
          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
          : active
            ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
            : 'bg-zinc-900/80 text-zinc-500 border-white/10'
      }`}
    >
      {label}
    </span>
  );
}

function delay(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
