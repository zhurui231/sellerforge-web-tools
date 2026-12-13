# SellerForge Web Tools

[![CI](https://github.com/zhurui231/sellerforge-web-tools/actions/workflows/ci.yml/badge.svg)](https://github.com/zhurui231/sellerforge-web-tools/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Privacy-first, zero-signup browser utilities, subtitle/media packages, and edge streaming workers built for developers, creators, and indie e-commerce operators.

Live hosted suite: **[nuhuang.com/snapvee](https://nuhuang.com/snapvee)** · **[nuhuang.com/diagram](https://nuhuang.com/diagram)**

---

## Repository Structure

```text
sellerforge-web-tools/
├── tools/                                # Standalone zero-build browser apps (open directly in any browser)
│   ├── text-to-diagram/index.html        # Mermaid 11 + Plain-Text Arrow Studio (watermark-free SVG & 2x PNG)
│   ├── watermark-free-invoice/index.html # Client-side PDF/Print invoice builder
│   ├── cross-border-margin-calc/         # Landed-cost & marketplace margin calculator
│   ├── trading-risk-calc/                # Position sizing, R-multiple & break-even win-rate calculator
│   └── paylink-builder/                  # Zero-backend payment link sheet generator
├── packages/                             # Reusable JS, Edge Worker & Python modules
│   ├── subtitle-utils/vtt-parser.mjs     # Zero-dependency WebVTT/SRT parser, bilingual exporter & SSRF URL guard
│   ├── cloudflare-edge-media-proxy/      # SSRF-allowlisted Cloudflare Pages streaming proxy (HTTP 206 Range)
│   └── whisper-subtitle-cli/             # Local offline faster-whisper audio-to-JSON/SRT CLI
├── tests/                                # Native Node.js test suite (node:test)
└── .github/workflows/ci.yml              # Continuous integration (Node 20 + Python 3.11)
```

---

## Quick Start

### 1. Run Any Browser Tool Locally (Zero Dependencies)
Open any tool under `tools/` directly in Chrome, Safari, or Firefox — no bundler, build step, or backend required:

```bash
git clone https://github.com/zhurui231/sellerforge-web-tools.git
cd sellerforge-web-tools
open tools/text-to-diagram/index.html
```

### 2. Use the Subtitle & URL Sanitizer Module (Node.js >= 18)
```js
import { parseSubtitles, exportSubtitles, extractSafePublicUrl } from './packages/subtitle-utils/vtt-parser.mjs';

const cues = parseSubtitles(rawVttString);
const srt = exportSubtitles(cues, { format: 'srt', mode: 'both' });
const safeUrl = extractSafePublicUrl(userSharedText);
```

### 3. Run Local Offline Whisper Transcription CLI (Python >= 3.9)
```bash
pip install faster-whisper
python3 packages/whisper-subtitle-cli/transcribe_audio.py sample.wav
```

### 4. Run Tests & Lint
```bash
npm run lint
npm test
```

---

## Companion Chrome Extensions
- **AIChat2Doc Pro** ([Chrome Web Store](https://chromewebstore.google.com/detail/gmfmmaecbnpooabplgampgbabgkmbeic)) — Export ChatGPT, Claude & Gemini chats cleanly to PDF, Word & Markdown.
- **EcomAsset Pro** ([Chrome Web Store](https://chromewebstore.google.com/detail/gmfmmaecbnpooabplgampgbabgkmbeic)) — Batch extract clean product images & assets for e-commerce operators.

## License
Released under the [MIT License](./LICENSE).
