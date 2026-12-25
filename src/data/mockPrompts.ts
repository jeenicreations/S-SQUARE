import { PromptEntry } from '../types';

function createThumbnailSvg(config: {
  bg1: string;
  bg2: string;
  accent1: string;
  accent2: string;
  label: string;
  headline: string;
  motif: 'rings' | 'grid' | 'cards' | 'arch' | 'wave' | 'editorial';
}): string {
  const { bg1, bg2, accent1, accent2, label, headline, motif } = config;

  let artwork = '';
  if (motif === 'rings') {
    artwork = `
      <circle cx="480" cy="210" r="115" fill="none" stroke="${accent1}" stroke-width="2" opacity="0.55"/>
      <circle cx="480" cy="210" r="82" fill="none" stroke="${accent2}" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.7"/>
      <circle cx="480" cy="210" r="46" fill="${accent1}" opacity="0.18"/>
      <polygon points="480,148 518,210 480,272 442,210" fill="none" stroke="${accent1}" stroke-width="2.5"/>
    `;
  } else if (motif === 'grid') {
    artwork = `
      <rect x="350" y="95" width="90" height="190" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)"/>
      <rect x="456" y="120" width="90" height="190" rx="12" fill="rgba(255,255,255,0.09)" stroke="${accent1}" stroke-opacity="0.5"/>
      <rect x="562" y="85" width="90" height="190" rx="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)"/>
      <circle cx="501" cy="185" r="24" fill="${accent1}" opacity="0.35"/>
    `;
  } else if (motif === 'cards') {
    artwork = `
      <rect x="330" y="105" width="320" height="185" rx="14" fill="rgba(12,12,18,0.8)" stroke="rgba(255,255,255,0.14)"/>
      <rect x="350" y="125" width="110" height="14" rx="4" fill="${accent1}" opacity="0.75"/>
      <rect x="350" y="155" width="280" height="62" rx="8" fill="rgba(255,255,255,0.05)"/>
      <path d="M365 202 L415 178 L460 190 L515 162 L565 174 L612 148" fill="none" stroke="${accent1}" stroke-width="3" stroke-linecap="round"/>
      <rect x="350" y="232" width="84" height="36" rx="8" fill="${accent2}" opacity="0.35"/>
      <rect x="448" y="232" width="84" height="36" rx="8" fill="rgba(255,255,255,0.08)"/>
      <rect x="546" y="232" width="84" height="36" rx="8" fill="rgba(255,255,255,0.08)"/>
    `;
  } else if (motif === 'arch') {
    artwork = `
      <path d="M360 300 L430 130 L500 300 Z" fill="${accent1}" opacity="0.22" stroke="${accent1}" stroke-width="1.5"/>
      <path d="M450 300 L525 100 L610 300 Z" fill="${accent2}" opacity="0.26" stroke="${accent2}" stroke-width="1.5"/>
      <rect x="340" y="298" width="300" height="3" fill="rgba(255,255,255,0.25)"/>
    `;
  } else if (motif === 'wave') {
    artwork = `
      <rect x="425" y="72" width="130" height="256" rx="22" fill="rgba(10,10,15,0.9)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      <path d="M442 215 Q465 165 490 195 T538 160" fill="none" stroke="${accent1}" stroke-width="3"/>
      <circle cx="490" cy="135" r="24" fill="none" stroke="${accent2}" stroke-width="4" stroke-dasharray="110 40"/>
      <rect x="455" y="255" width="70" height="22" rx="11" fill="${accent1}" opacity="0.7"/>
    `;
  } else {
    artwork = `
      <circle cx="515" cy="195" r="88" fill="${accent1}" opacity="0.22"/>
      <rect x="360" y="130" width="180" height="140" rx="4" fill="rgba(255,255,255,0.06)" stroke="${accent2}" stroke-opacity="0.4"/>
      <line x1="382" y1="168" x2="510" y2="168" stroke="rgba(255,255,255,0.6)" stroke-width="2"/>
      <line x1="382" y1="196" x2="486" y2="196" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>
      <line x1="382" y1="224" x2="452" y2="224" stroke="${accent1}" stroke-width="3"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 405" width="720" height="405">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="glow" cx="72%" cy="48%" r="45%">
        <stop offset="0%" stop-color="${accent1}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${bg2}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="720" height="405" fill="url(#bg)"/>
    <rect width="720" height="405" fill="url(#glow)"/>
    <g opacity="0.16">
      <line x1="0" y1="80" x2="720" y2="80" stroke="#fff" stroke-width="0.6"/>
      <line x1="0" y1="160" x2="720" y2="160" stroke="#fff" stroke-width="0.6"/>
      <line x1="0" y1="240" x2="720" y2="240" stroke="#fff" stroke-width="0.6"/>
      <line x1="0" y1="320" x2="720" y2="320" stroke="#fff" stroke-width="0.6"/>
      <line x1="120" y1="0" x2="120" y2="405" stroke="#fff" stroke-width="0.6"/>
      <line x1="240" y1="0" x2="240" y2="405" stroke="#fff" stroke-width="0.6"/>
    </g>
    ${artwork}
    <rect x="40" y="54" width="128" height="24" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)"/>
    <text x="104" y="70" fill="${accent1}" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" text-anchor="middle" letter-spacing="1.2">${label}</text>
    <text x="40" y="182" fill="#FFFFFF" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="700">${headline}</text>
    <rect x="40" y="210" width="190" height="8" rx="4" fill="rgba(255,255,255,0.22)"/>
    <rect x="40" y="228" width="142" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
    <rect x="40" y="264" width="118" height="34" rx="10" fill="${accent1}"/>
    <text x="99" y="285" fill="#09090B" font-family="Inter, Arial, sans-serif" font-size="12" font-weight="700" text-anchor="middle">EXPLORE 3D</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const MOCK_PROMPTS: PromptEntry[] = [
  {
    id: 'mock-jewelry-3d-01',
    title: 'Aurelia Chrono — 3D Luxury Tourbillon Vault',
    description:
      'Ultra-luxury watch & diamond jewelry showcase featuring an interactive WebGL tourbillon centerpiece, gold specular reflections, and scroll-pinned heritage storytelling.',
    type: '3D Website',
    sector: 'Jewelry & Luxury Watches',
    sourcePlatform: 'instagram',
    sourceUrl: 'https://www.instagram.com/reel/C8xAurelia3D/',
    aiUsed: 'meta',
    aiModelLabel: 'Llama 3.2 Vision',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#09090B',
      bg2: '#1C160C',
      accent1: '#F5C451',
      accent2: '#E5E7EB',
      label: '3D WEBGL',
      headline: 'AURELIA',
      motif: 'rings',
    }),
    thumbnailSizeKB: 38,
    rawVideoDeleted: true,
    createdAt: '2026-12-24T10:15:00.000Z',
    updatedAt: '2026-12-24T10:15:00.000Z',
    tags: ['Three.js', 'Luxury', 'Tourbillon', 'GSAP'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Floating translucent Navbar with centered serif wordmark, minimal links (Collections, Atelier, Craft, Private Viewing), and magnetic Cart drawer trigger.
2. Full-bleed 100vh 3D Hero with real-time rotating tourbillon watch model, subtle bottom-left editorial headline, and "Book Private Salon" CTA.
3. Pinned Macro Craftsmanship Band (3 scroll-scrubbed camera angles inspecting sapphire crystal, 18k rose gold bezel, and balance wheel).
4. Curated Vault Grid showcasing 6 limited-edition timepieces with hover glare shaders and instant spec popover.
5. Bespoke Atelier Section featuring split-screen engraving preview and concierge appointment booking form.
6. Minimal Obsidian Footer with newsletter vault signup, boutique locations (Geneva, Paris, Dubai), and authenticity certification badges.`,
      motionAnd3D: `- Three.js / React Three Fiber scene with HDR studio lighting and brushed-gold PBR materials (metalness: 0.96, roughness: 0.18).
- GSAP ScrollTrigger camera orbit scrubbed across the Craftsmanship section with smooth damping.
- Micro-particle dust motes drifting across volumetric spotlight cones in the hero canvas.
- Framer Motion staggered clip-path text reveals and magnetic pill buttons.`,
      mediaPlaceholders: `- [HERO_3D_ASSET]: Auto-generate a dark-studio photorealistic macro render of a skeletonized rose-gold tourbillon watch floating over obsidian velvet.
- [PRODUCT_CARDS_x6]: Generate cohesive 4:5 luxury studio shots of diamond rings, chronograph watches, and emerald necklaces with dramatic rim lighting.
- [ATELIER_VIDEO_LOOP]: Generate a slow-motion 8s muted background loop of watchmaker hands placing a sapphire gear under warm tungsten light.`,
      colorPalette: ['#09090B', '#18140E', '#F5C451', '#D4AF37', '#F4F4F5'],
      typography: {
        display: 'Cormorant Garamond / Playfair Display (Light, wide tracking)',
        body: 'Inter (300/400, airy line-height)',
        mono: 'JetBrains Mono (for caliber serial specs)',
      },
      masterPrompt: `Build a high-fashion, ultra-luxury 3D Website for "Aurelia Chrono" (Jewelry & Luxury Watches) using React, Tailwind CSS, Three.js / React Three Fiber, and GSAP ScrollTrigger.

DESIGN SYSTEM & VISUAL AESTHETIC:
- Theme: Obsidian dark mode (#09090B) paired with warm champagne gold (#F5C451 / #D4AF37) and crisp alabaster text (#F4F4F5).
- Glass Surfaces: Ultra-thin borders (rgba(255,255,255,0.08)) with frosted backdrop blur.
- Typography: Display in Cormorant Garamond (editorial serif, subtle wide tracking), Body in Inter, Caliber Specs in JetBrains Mono.

EXACT LAYOUT & SECTIONS:
1. Minimal Floating Navbar (Collections, Atelier, Craft, Private Viewing + Cart badge).
2. 100vh 3D Hero featuring a centered interactive WebGL luxury timepiece/gemstone sculpture with subtle mouse-parallax and dramatic studio rim lighting.
3. Scroll-Pinned Macro Craftsmanship Section (3 camera angles revealing beveling, sapphire dome, and diamond settings).
4. Vault Collection Grid (6 pieces with hover sheen, price, edition number, and quick-view drawer).
5. Private Salon Booking Section with sleek form validation and concierge confirmation state.
6. Luxury Footer with boutique cities and authenticity seal.

3D & MOTION SPECIFICATIONS:
- Smooth HDR environment reflections, gentle idle rotation, ScrollTrigger-scrubbed camera transitions, and subtle floating gold dust particles.
- Ensure 60fps mobile fallback with graceful static hero render when reduced motion is enabled.

MEDIA PLACEHOLDERS (AUTO-GENERATE):
- Generate high-contrast dark studio hero visuals of a luxury skeleton tourbillon watch and matching product photography with consistent gold rim light.
- Include an atmospheric slow-motion atelier craft background banner placeholder.`,
    },
  },
  {
    id: 'mock-fashion-ecom-02',
    title: 'NOIR/ATELIER — Editorial Streetwear Flagship',
    description:
      'High-converting fashion e-commerce storefront with lookbook split-screen hero, interactive size-fit drawer, instant color swatches, and slide-over glass cart.',
    type: 'E-Commerce',
    sector: 'Clothing & Fashion Apparel',
    sourcePlatform: 'youtube',
    sourceUrl: 'https://www.youtube.com/watch?v=noirAtelierStore',
    aiUsed: 'gemini',
    aiModelLabel: 'Gemini 2.5 Flash',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#0A0A0D',
      bg2: '#181822',
      accent1: '#22D3EE',
      accent2: '#A855F7',
      label: 'E-COMMERCE',
      headline: 'NOIR/ATEL',
      motif: 'grid',
    }),
    thumbnailSizeKB: 42,
    rawVideoDeleted: true,
    createdAt: '2026-12-23T16:40:00.000Z',
    updatedAt: '2026-12-23T16:40:00.000Z',
    tags: ['Lookbook', 'Fashion', 'Cart Drawer', 'Editorial'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Announcement Ticker Bar ("FREE EXPRESS WORLDWIDE SHIPPING — DROP 09 LIVE").
2. Sticky Glass Navbar with Mega-Menu categories (Outerwear, Heavyweight Tees, Cargo, Accessories), live search modal, and Cart bag counter.
3. Asymmetric Split Lookbook Hero featuring tall editorial imagery, oversized brutalist headline, and "Shop Drop 09" primary CTA.
4. Horizontal Category Carousel with magnetic drag scroll and quick-filter pills.
5. Product Grid (8 items) with instant front/back hover image swap, fabric weight badge (480 GSM), color dots, and one-click Quick Add size bar.
6. Campaign Video Strip (full-width muted editorial reel overlay with shoppable hotspot tags).
7. Slide-over Glass Cart Drawer with free-shipping progress bar, upsell pair suggestions, and mock checkout flow.`,
      motionAnd3D: `- Framer Motion layoutId transitions for category filter underlines and size selector pills.
- Smooth Lenis-style parallax offset on lookbook editorial photography.
- Spring-physics slide-over Cart Drawer with backdrop dim and crisp item quantity ticks.
- Hover cross-fade between studio flat-lay and on-model campaign shot.`,
      mediaPlaceholders: `- [HERO_LOOKBOOK]: Generate a moody high-fashion studio editorial photograph of a model wearing an oversized charcoal technical trench coat with cool cyan edge lighting.
- [PRODUCT_GRID_x8]: Generate consistent studio apparel renders (heavyweight hoodie, pleated cargo pant, leather crossbody, bomber jacket) on dark slate backgrounds.
- [CAMPAIGN_REEL_STILL]: Generate a wide 21:9 concrete rooftop fashion campaign frame suitable for a subtle parallax video slot.`,
      colorPalette: ['#09090B', '#18181B', '#22D3EE', '#E4E4E7', '#71717A'],
      typography: {
        display: 'Space Grotesk (Bold, tight -0.03em tracking)',
        body: 'Inter (400/500)',
        mono: 'JetBrains Mono (prices, GSM weights, SKUs)',
      },
      masterPrompt: `Build a sleek dark-mode E-Commerce flagship website for "NOIR/ATELIER" (Clothing & Fashion Apparel) using React, Tailwind CSS, Lucide Icons, and Framer Motion.

DESIGN SYSTEM:
- Palette: Obsidian canvas (#09090B), charcoal product surfaces (#18181B), neon cyan highlight (#22D3EE), crisp white typography (#E4E4E7).
- Aesthetic: High-contrast editorial streetwear meets frosted glass UI controls.
- Typography: Space Grotesk for bold drop titles, Inter for UI copy, JetBrains Mono for pricing/SKU/GSM specs.

EXACT LAYOUT & SECTIONS:
1. Thin top announcement marquee for Drop 09.
2. Sticky translucent Navbar with mega-dropdown categories, instant search trigger, and slide-over Cart drawer trigger.
3. Asymmetric Split Editorial Hero with full-height model photography slot, oversized collection headline, and quick drop countdown.
4. Category Filter Bar (All, Outerwear, Knitwear, Trousers, Accessories) with animated active indicator.
5. Responsive 4-Column Product Grid featuring fabric weight tags, live color swatch switching, hover Quick-Add size picker (XS–XL), and wishlist heart toggle.
6. Shoppable Campaign Banner with interactive product hotspot dots.
7. Slide-over Cart Drawer with quantity steppers, dynamic subtotal, free-shipping progress bar, and sleek checkout preview.

MOTION & INTERACTION:
- Framer Motion staggered card entries, smooth layoutId filter transitions, and spring-animated Cart Drawer.

MEDIA PLACEHOLDERS:
- Auto-generate moody editorial streetwear photography on clean dark slate backdrops with subtle cool rim lighting for hero, 8 products, and campaign banner.`,
    },
  },
  {
    id: 'mock-saas-os-03',
    title: 'NexusFlow OS — AI Automation SaaS Platform',
    description:
      'High-trust developer & enterprise SaaS landing page with interactive node-graph preview, live pricing toggle, bento feature architecture, and glassmorphic dashboard mock.',
    type: 'Software / SaaS',
    sector: 'SaaS & Tech Startups',
    sourcePlatform: 'upload',
    originalFileName: 'nexusflow-launch-demo.mp4',
    aiUsed: 'openai',
    aiModelLabel: 'GPT-4o Vision',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#070914',
      bg2: '#11162E',
      accent1: '#6366F1',
      accent2: '#22D3EE',
      label: 'SAAS / OS',
      headline: 'NEXUSFLOW',
      motif: 'cards',
    }),
    thumbnailSizeKB: 35,
    rawVideoDeleted: true,
    createdAt: '2026-12-22T09:05:00.000Z',
    updatedAt: '2026-12-22T09:05:00.000Z',
    tags: ['Bento Grid', 'Analytics', 'Pricing', 'AI SaaS'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Compact Glass Pill Navbar floating at top center with Product, Integrations, Pricing, Docs, and glowing "Start Free Trial" button.
2. Centered SaaS Hero with subtle radial indigo aura, changelog pill badge, punchy H1 headline, dual CTAs, and interactive tilted 3D dashboard preview frame.
3. Monochrome Enterprise Logo Cloud (subtle horizontal marquee).
4. Asymmetric Bento Feature Grid (6 cards): Real-time Workflow Builder, Latency Sparkline Card, Multi-Agent Permissions, Webhook Debugger, SOC2 Security Vault, and Instant API Playground.
5. Interactive Pricing Section with Monthly / Annual (-20%) animated toggle across Starter, Pro, and Enterprise tiers.
6. Developer Code Switcher (TypeScript / Python / cURL) with one-click copy snippet.
7. High-contrast CTA Banner & Structured 4-column SaaS Footer.`,
      motionAnd3D: `- Perspective CSS 3D tilt on the hero product dashboard responding subtly to scroll depth.
- Animated SVG gradient beams connecting workflow nodes inside the Bento grid.
- Framer Motion AnimatePresence transitions for code tabs and billing toggle price rollups.
- Subtle radial spotlight hover effect tracking the cursor across Bento cards.`,
      mediaPlaceholders: `- [DASHBOARD_HERO_PREVIEW]: Render an interactive live React dashboard mockup with real-time SVG charts, status pills, and node activity log (no flat static screenshot required).
- [INTEGRATION_ICONS]: Use crisp monochrome vector icons representing Slack, GitHub, Stripe, Postgres, and OpenAI.
- [FOUNDER_AVATARS_x3]: Generate 3 clean dark-background studio portraits for customer testimonial cards.`,
      colorPalette: ['#070914', '#11162E', '#6366F1', '#22D3EE', '#F8FAFC'],
      typography: {
        display: 'Space Grotesk / Plus Jakarta Sans (SemiBold, tight tracking)',
        body: 'Inter (400/500)',
        mono: 'JetBrains Mono (code snippets, metrics, API keys)',
      },
      masterPrompt: `Build a world-class dark-mode Software / SaaS landing page for "NexusFlow OS" (SaaS & Tech Startups) using React, Tailwind CSS, Lucide Icons, and Framer Motion.

VISUAL AESTHETIC:
- Deep obsidian-indigo canvas (#070914) with layered translucent glass panels (rgba(255,255,255,0.08) borders).
- Accents: Electric Indigo (#6366F1) blended with Neon Cyan (#22D3EE).
- Subtle architectural background grid with radial ambient top glow.

EXACT LAYOUT & SECTIONS:
1. Floating centered Pill Navbar (Product, Docs, Pricing, Sign In, "Start Free").
2. Hero Section with "v2.4 Autonomous Agents Live" badge, bold value proposition headline, dual CTA buttons, and an interactive tilted browser-frame dashboard preview featuring live SVG metric charts.
3. Trusted By infinite monochrome logo strip.
4. 6-Card Bento Grid showcasing workflow automation, latency monitoring, live API logs, multi-region edge sync, RBAC security, and instant webhooks—with cursor-tracking radial border glow.
5. Interactive Code Integration Section with tab switcher (TypeScript / Python / cURL) and one-click Copy button.
6. Pricing Matrix with animated Monthly / Annual toggle (save 20% badge) and highlighted Pro tier.
7. FAQ Accordion + Final CTA Panel + 4-column Footer.

MOTION & INTERACTION:
- Smooth scroll-linked hero perspective flatten, animated node pulse beams, Framer Motion tab indicators, and crisp micro-interactions on every button and toggle.`,
    },
  },
  {
    id: 'mock-realestate-3d-04',
    title: 'Vespera Towers — Sky Penthouse 3D Explorer',
    description:
      'Architectural real estate showcase featuring floor-by-floor interactive selector, golden-hour ambient lighting shift, and private broker tour scheduling.',
    type: '3D Website',
    sector: 'Real Estate & Architecture',
    sourcePlatform: 'youtube',
    sourceUrl: 'https://www.youtube.com/watch?v=vesperaTowers3D',
    aiUsed: 'gemini',
    aiModelLabel: 'Gemini 2.5 Flash',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#090C10',
      bg2: '#141B26',
      accent1: '#38BDF8',
      accent2: '#F59E0B',
      label: 'ARCHITECTURE',
      headline: 'VESPERA',
      motif: 'arch',
    }),
    thumbnailSizeKB: 36,
    rawVideoDeleted: true,
    createdAt: '2026-12-20T14:22:00.000Z',
    updatedAt: '2026-12-20T14:22:00.000Z',
    tags: ['Real Estate', '3D Floorplan', 'WebGL', 'Luxury'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Ultra-clean fixed Header with architectural emblem, Floor Selector jump link, Amenities, and "Schedule Private Tour" CTA.
2. Full-viewport 3D Tower Hero with interactive Day / Golden Hour / Night sky lighting toggle.
3. Interactive Floorplate Explorer allowing visitors to filter units by Bedroom count, Square Footage, and View Direction.
4. Full-bleed Amenity Gallery (Infinity Sky Pool, Private Cinema, Valet Lounge) with horizontal scroll.
5. Neighborhood Proximity Map card highlighting distance to airport, marina, and financial hub.
6. Private Inquiry Drawer with instant brochure download option.`,
      motionAnd3D: `- Interactive 3D architectural massing viewer or layered parallax elevation stack with lighting shader transitions.
- GSAP horizontal scroll section for panoramic amenity photography.
- Smooth numeric counter animations for elevation height, unit sq ft, and completion year.`,
      mediaPlaceholders: `- [TOWER_HERO_RENDER]: Generate an ultra-realistic architectural dusk photograph of a curved glass skyscraper overlooking a tranquil marina.
- [INTERIOR_RESIDENCES_x4]: Generate sunlit penthouse living room, marble chef kitchen, infinity terrace, and master suite renders.
- [FLOORPLAN_DIAGRAMS]: Create crisp minimalist dark-mode architectural line diagrams for 2BR, 3BR, and Penthouse layouts.`,
      colorPalette: ['#090C10', '#141B26', '#38BDF8', '#F59E0B', '#F1F5F9'],
      typography: {
        display: 'Space Grotesk (Medium, uppercase architectural labels)',
        body: 'Inter (300/400)',
        mono: 'JetBrains Mono (dimensions & elevation data)',
      },
      masterPrompt: `Build a luxury 3D Architectural Real Estate website for "Vespera Towers" (Real Estate & Architecture) using React, Tailwind CSS, Framer Motion, and Three.js / parallax elevation scenes.

Include:
1. Full-viewport hero with dusk skyscraper visual and interactive Day / Golden Hour / Night lighting mood toggle.
2. Interactive Floor & Unit Explorer with bedroom filter, sq ft specs, price tier, and SVG dark-mode floorplan preview.
3. Horizontal panoramic Amenities showcase (Sky Pool, Wellness Spa, Private Lounge).
4. Neighborhood Distance Grid with crisp iconography.
5. Private Tour booking modal/drawer with instant confirmation.

Palette: Deep slate (#090C10), glass cards, sky blue (#38BDF8), and warm architectural amber (#F59E0B). Generate matching dusk architectural and penthouse interior image placeholders.`,
    },
  },
  {
    id: 'mock-fitness-app-05',
    title: 'PulseTrack Pro — Biometric Fitness Mobile UI',
    description:
      'Dark-mode mobile app showcase & web preview featuring circular strain rings, live workout timer, recovery telemetry charts, and streak gamification.',
    type: 'Mobile App',
    sector: 'Fitness, Gym & Wellness',
    sourcePlatform: 'facebook',
    sourceUrl: 'https://www.facebook.com/watch/?v=9928410221',
    aiUsed: 'meta',
    aiModelLabel: 'Llama 3.2 Vision',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#09090B',
      bg2: '#0B1D1B',
      accent1: '#34D399',
      accent2: '#22D3EE',
      label: 'MOBILE APP',
      headline: 'PULSETRACK',
      motif: 'wave',
    }),
    thumbnailSizeKB: 32,
    rawVideoDeleted: true,
    createdAt: '2026-12-19T11:30:00.000Z',
    updatedAt: '2026-12-19T11:30:00.000Z',
    tags: ['Mobile UI', 'Health', 'Wearables', 'Charts'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Top Brand Header with App Store / Play Store download CTAs and interactive live preview switcher.
2. Interactive Dual-Phone Hero showcasing Home Recovery Ring and Active HIIT Workout screen.
3. Feature Carousel covering HRV Sleep Analysis, AI Coach Adjustments, and Apple/Garmin Sync.
4. Social Leaderboard & Streak Challenge interactive widget.
5. Coach & Athlete Testimonials grid.
6. Membership Pricing Cards (Monthly vs Annual Pro).`,
      motionAnd3D: `- Animated circular SVG progress rings with spring stroke-dashoffset entry.
- Interactive phone tilt carousel with Framer Motion drag gestures.
- Real-time pulsing heart-rate waveform graph inside the active workout mockup.`,
      mediaPlaceholders: `- [ATHLETE_HERO_BG]: Generate a moody high-contrast gym silhouette photo with emerald neon accent lighting.
- [APP_SCREENS_x3]: Render live React UI inside realistic dark titanium phone frames instead of flat static images.`,
      colorPalette: ['#09090B', '#0B1D1B', '#34D399', '#22D3EE', '#F4F4F5'],
      typography: {
        display: 'Space Grotesk (Bold)',
        body: 'Inter (400/500)',
        mono: 'JetBrains Mono (BPM, pace, calories)',
      },
      masterPrompt: `Build a dark-mode Mobile App product website and interactive phone preview for "PulseTrack Pro" (Fitness, Gym & Wellness) using React, Tailwind CSS, Lucide Icons, and Framer Motion.

Include:
1. Hero with interactive dark titanium phone mockups displaying animated Recovery Score rings and live pulsing heart-rate SVG waveforms.
2. Tabbed screen explorer (Today, Workouts, Sleep HRV, Nutrition).
3. Wearable Integration strip (Apple Watch, Garmin, Oura, Whoop).
4. Membership tier comparison with annual discount toggle.
5. Crisp emerald (#34D399) and cyan (#22D3EE) biometric accents on #09090B obsidian surfaces.`,
    },
  },
  {
    id: 'mock-cafe-2d-06',
    title: 'Kuro Matcha House — Editorial Tasting Bar',
    description:
      'Atmospheric Kyoto-inspired cafe & hospitality site featuring slow typographic reveals, interactive tasting menu tabs, and reservation drawer.',
    type: '2D Website',
    sector: 'Restaurants, Cafes & Hospitality',
    sourcePlatform: 'instagram',
    sourceUrl: 'https://www.instagram.com/reel/KuroMatchaHouse/',
    aiUsed: 'meta',
    aiModelLabel: 'Llama 3.2 Vision',
    thumbnailDataUrl: createThumbnailSvg({
      bg1: '#0C0D0B',
      bg2: '#1A1F16',
      accent1: '#86EFAC',
      accent2: '#D6D3D1',
      label: 'EDITORIAL 2D',
      headline: 'KURO BAR',
      motif: 'editorial',
    }),
    thumbnailSizeKB: 30,
    rawVideoDeleted: true,
    createdAt: '2026-12-18T19:10:00.000Z',
    updatedAt: '2026-12-18T19:10:00.000Z',
    tags: ['Hospitality', 'Menu', 'Booking', 'Minimal'],
    isMock: true,
    structured: {
      layoutAndSections: `1. Ultra-minimal Header with Japanese subtitle mark, Menu, Philosophy, Location, and "Reserve Table" pill.
2. Cinematic Full-bleed Hero with gentle zoom settle and calm serif typography.
3. Heritage Story two-column editorial spread.
4. Tabbed Tasting Menu (Ceremonial Matcha, Single-Origin Pour Overs, Wagashi Pastries) with tasting notes and origin badges.
5. Reserve a Counter Seat interactive date/time picker drawer.
6. Hours, Address & Map card Footer.`,
      motionAnd3D: `- Slow zen opacity/translate reveals with custom ease curve [0.22, 1, 0.36, 1].
- Smooth crossfade transitions between menu categories.
- Subtle film-grain overlay for tactile warmth.`,
      mediaPlaceholders: `- [HERO_TEA_RITUAL]: Generate a moody overhead dark ceramic bowl shot of vibrant whisked ceremonial matcha with delicate steam.
- [MENU_PHOTOS_x4]: Generate warm low-key studio food photography of matcha latte, hojicha flight, and minimalist wagashi sweets.`,
      colorPalette: ['#0C0D0B', '#1A1F16', '#86EFAC', '#D6D3D1', '#78716C'],
      typography: {
        display: 'Cormorant Garamond / Instrument Serif',
        body: 'Inter (300/400)',
      },
      masterPrompt: `Build a refined dark-mode editorial 2D Website for "Kuro Matcha House" (Restaurants, Cafes & Hospitality) using React, Tailwind CSS, and Framer Motion.

DESIGN & LAYOUT:
1. Calm minimal navbar with "Reserve Counter" action drawer.
2. Moody full-screen hero showcasing ceremonial matcha preparation with crisp serif typography.
3. Asymmetric Craft & Sourcing philosophy section.
4. Interactive tabbed Tasting Menu (Matcha, Pour Over, Seasonal Sweets) with flavor note tags and pricing.
5. Counter Seat reservation drawer with guest count, date/time slots, and instant confirmation.
6. Aesthetic: Deep charcoal-moss obsidian (#0C0D0B / #1A1F16), soft matcha green accent (#86EFAC), warm stone typography (#D6D3D1).`,
    },
  },
];
