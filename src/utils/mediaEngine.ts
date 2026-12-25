import { RoutingDecision, SourcePlatform } from '../types';

/**
 * Detects source platform from a URL string and returns the exact AI routing rule.
 */
export function detectLinkRouting(rawInput: string, hasUploadedFile = false): RoutingDecision | null {
  if (hasUploadedFile) {
    return {
      platform: 'upload',
      provider: 'openai',
      badgeText: 'Video File Detected → Routing to OpenAI GPT-4o',
      providerLabel: 'OpenAI GPT',
      reason: 'Uploaded videos use HTML5 keyframe extraction + OpenAI structure refinement.',
      accentColor: 'emerald',
    };
  }

  const trimmed = rawInput.trim().toLowerCase();
  if (!trimmed) return null;

  if (
    trimmed.includes('youtube.com') ||
    trimmed.includes('youtu.be') ||
    trimmed.includes('youtube') ||
    trimmed.includes('shorts/')
  ) {
    return {
      platform: 'youtube',
      provider: 'gemini',
      badgeText: 'YouTube Detected → Routing to Gemini AI',
      providerLabel: 'Gemini AI',
      reason: 'YouTube URLs & Shorts route directly to Google Gemini multimodal analysis.',
      accentColor: 'cyan',
    };
  }

  if (
    trimmed.includes('instagram.com') ||
    trimmed.includes('instagr.am') ||
    trimmed.includes('instagram') ||
    trimmed.includes('reel/')
  ) {
    return {
      platform: 'instagram',
      provider: 'meta',
      badgeText: 'Instagram Detected → Routing to Meta AI',
      providerLabel: 'Meta AI',
      reason: 'Instagram Reels route to Meta AI / Llama Vision with fallback frame analyzer.',
      accentColor: 'indigo',
    };
  }

  if (
    trimmed.includes('facebook.com') ||
    trimmed.includes('fb.watch') ||
    trimmed.includes('fb.com') ||
    trimmed.includes('facebook')
  ) {
    return {
      platform: 'facebook',
      provider: 'meta',
      badgeText: 'Facebook Detected → Routing to Meta AI',
      providerLabel: 'Meta AI',
      reason: 'Facebook Videos route to Meta AI / Llama Vision with fallback frame analyzer.',
      accentColor: 'indigo',
    };
  }

  // Generic URL fallback routes to Gemini
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.includes('.')) {
    return {
      platform: 'youtube',
      provider: 'gemini',
      badgeText: 'Video Link Detected → Routing to Gemini AI',
      providerLabel: 'Gemini AI',
      reason: 'Default intelligent router sends general video URLs to Google Gemini.',
      accentColor: 'cyan',
    };
  }

  return null;
}

export interface ExtractedVideoResult {
  thumbnailDataUrl: string;
  thumbnailSizeKB: number;
  durationSec: number;
  width: number;
  height: number;
  rawVideoDeleted: true;
  originalBytes: number;
}

/**
 * Storage-Saving Media Engine:
 * 1. Loads the uploaded video into an offscreen HTML5 <video> element.
 * 2. Seeks to ~20% into the video (usually avoids black intro frames).
 * 3. Renders to an HTML5 <canvas> and compresses iteratively to WebP/JPEG under 100KB.
 * 4. Immediately revokes the Object URL & drops references to auto-delete the heavy video blob.
 */
export async function extractCompressedKeyframe(file: File): Promise<ExtractedVideoResult> {
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.crossOrigin = 'anonymous';
  video.src = objectUrl;

  try {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('Video load timed out')), 12000);
      video.onloadedmetadata = () => {
        window.clearTimeout(timeout);
        resolve();
      };
      video.onerror = () => {
        window.clearTimeout(timeout);
        reject(new Error('Unsupported video codec or corrupted file'));
      };
    });

    const durationSec = Number.isFinite(video.duration) ? video.duration : 0;
    const seekTarget = durationSec > 1.5 ? Math.min(durationSec * 0.22, 4.0) : 0.1;

    await new Promise<void>((resolve) => {
      const timeout = window.setTimeout(resolve, 4000);
      video.onseeked = () => {
        window.clearTimeout(timeout);
        resolve();
      };
      try {
        video.currentTime = seekTarget;
      } catch {
        window.clearTimeout(timeout);
        resolve();
      }
    });

    const srcW = video.videoWidth || 1280;
    const srcH = video.videoHeight || 720;
    const maxW = 720;
    const scale = srcW > maxW ? maxW / srcW : 1;
    const targetW = Math.max(320, Math.round(srcW * scale));
    const targetH = Math.max(180, Math.round(srcH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable');

    ctx.drawImage(video, 0, 0, targetW, targetH);

    // Subtle dark vignette watermark-free finish for clean card contrast
    const grad = ctx.createLinearGradient(0, targetH * 0.6, 0, targetH);
    grad.addColorStop(0, 'rgba(9,9,11,0)');
    grad.addColorStop(1, 'rgba(9,9,11,0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, targetW, targetH);

    // Compress under 100KB (WebP preferred, JPEG fallback)
    let quality = 0.78;
    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    let sizeKB = estimateDataUrlKB(dataUrl);
    while (sizeKB > 96 && quality > 0.32) {
      quality -= 0.1;
      dataUrl = dataUrl.startsWith('data:image/webp')
        ? canvas.toDataURL('image/webp', quality)
        : canvas.toDataURL('image/jpeg', quality);
      sizeKB = estimateDataUrlKB(dataUrl);
    }

    return {
      thumbnailDataUrl: dataUrl,
      thumbnailSizeKB: Math.max(1, Math.round(sizeKB)),
      durationSec,
      width: targetW,
      height: targetH,
      rawVideoDeleted: true,
      originalBytes: file.size,
    };
  } finally {
    // Auto-delete raw video blob from memory immediately
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}

export function estimateDataUrlKB(dataUrl: string): number {
  const base64Part = dataUrl.split(',')[1] || '';
  return (base64Part.length * 0.75) / 1024;
}

/**
 * Generates a sleek compressed SVG preview thumbnail for URL-based imports
 * where CORS prevents reading raw video frames directly in the browser.
 */
export function generateLinkThumbnail(platform: SourcePlatform, title: string, sector: string): {
  dataUrl: string;
  sizeKB: number;
} {
  const palette: Record<SourcePlatform, { a1: string; a2: string; tag: string }> = {
    youtube: { a1: '#22D3EE', a2: '#EF4444', tag: 'YOUTUBE' },
    instagram: { a1: '#EC4899', a2: '#6366F1', tag: 'INSTAGRAM' },
    facebook: { a1: '#3B82F6', a2: '#22D3EE', tag: 'FACEBOOK' },
    upload: { a1: '#34D399', a2: '#22D3EE', tag: 'UPLOAD' },
  };
  const { a1, a2, tag } = palette[platform];
  const safeTitle = title.replace(/[<>&'"]/g, '').slice(0, 26);
  const safeSector = sector.replace(/[<>&'"]/g, '').slice(0, 28).toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 405" width="720" height="405">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#09090B"/>
        <stop offset="100%" stop-color="#13141F"/>
      </linearGradient>
      <radialGradient id="rg" cx="78%" cy="32%" r="55%">
        <stop offset="0%" stop-color="${a1}" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#09090B" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="720" height="405" fill="url(#g)"/>
    <rect width="720" height="405" fill="url(#rg)"/>
    <rect x="40" y="42" width="122" height="26" rx="13" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
    <text x="101" y="59" fill="${a1}" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="700" text-anchor="middle" letter-spacing="1">${tag}</text>
    <rect x="415" y="96" width="260" height="205" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/>
    <circle cx="545" cy="186" r="46" fill="${a2}" opacity="0.22" stroke="${a1}" stroke-width="1.5"/>
    <polygon points="535,168 568,186 535,204" fill="${a1}"/>
    <rect x="440" y="256" width="130" height="10" rx="5" fill="rgba(255,255,255,0.25)"/>
    <rect x="440" y="274" width="84" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
    <text x="40" y="176" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700">${safeTitle}</text>
    <text x="40" y="210" fill="#A1A1AA" font-family="Inter, Arial, sans-serif" font-size="12" letter-spacing="1.2">${safeSector}</text>
    <rect x="40" y="252" width="150" height="36" rx="10" fill="${a1}"/>
    <text x="115" y="274" fill="#09090B" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" text-anchor="middle">ANTIGRAVITY PROMPT</text>
  </svg>`;

  const dataUrl = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  return {
    dataUrl,
    sizeKB: Math.max(2, Math.round(dataUrl.length / 1024)),
  };
}
