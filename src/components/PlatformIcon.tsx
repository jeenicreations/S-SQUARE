import { Youtube, Instagram, Facebook, FileVideo } from 'lucide-react';
import { SourcePlatform } from '../types';
import { SOURCE_PLATFORM_META } from '../data/constants';

interface PlatformIconProps {
  platform: SourcePlatform;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function PlatformIcon({ platform, showLabel = false, size = 'sm' }: PlatformIconProps) {
  const meta = SOURCE_PLATFORM_META[platform];
  const iconCls = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const icon = (() => {
    switch (platform) {
      case 'youtube':
        return <Youtube className={`${iconCls} text-red-400`} />;
      case 'instagram':
        return <Instagram className={`${iconCls} text-pink-400`} />;
      case 'facebook':
        return <Facebook className={`${iconCls} text-blue-400`} />;
      case 'upload':
        return <FileVideo className={`${iconCls} text-cyan-400`} />;
    }
  })();

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-900/90 border border-white/10 text-zinc-200 backdrop-blur-md"
      title={meta.label}
    >
      {icon}
      {showLabel ? <span>{meta.label}</span> : <span>{meta.shortLabel}</span>}
    </span>
  );
}
