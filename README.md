# SellerForge Web Tools & SnapVee Studio

[![CI](https://github.com/zhurui231/sellerforge-web-tools/actions/workflows/ci.yml/badge.svg)](https://github.com/zhurui231/sellerforge-web-tools/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Privacy-first creator utilities, multi-platform watermark-free video/subtitle tools, AI watermark remover, and zero-build browser tools built for developers, content creators, and cross-border e-commerce sellers.

### Live Hosted Suite (Online · Zero Install)
| Tool | What It Does | Live URL |
|---|---|---|
| **SnapVee Studio** | Watermark-free HD video & MP3 downloader (Douyin / Xiaohongshu / YouTube / Bilibili / TikTok / 100+ sites) + AI bilingual subtitles, mindmaps, 7-platform social formatter (WeChat / XHS / Douyin / X) & 2K AI cover generator | **[nuhuang.com/snapvee](https://nuhuang.com/snapvee)** |
| **AI Watermark Remover** | In-browser AI object, text & watermark eraser for e-commerce product shots and social images | **[nuhuang.com/ai-watermark](https://nuhuang.com/ai-watermark)** |
| **Diagram Studio** | Mermaid 11 & plain-text arrow diagram builder with watermark-free SVG & 2x PNG export | **[nuhuang.com/diagram](https://nuhuang.com/diagram)** |
| **E-Commerce Calculators** | Watermark-free invoice builder, cross-border margin & trading risk calculators | **[nuhuang.com](https://nuhuang.com)** |

> **中文简介**：开源免安装浏览器效率工具集 + 在线旗舰工作台 **[SnapVee Studio (nuhuang.com/snapvee)](https://nuhuang.com/snapvee)**，支持 **抖音 / 小红书 / B站 / YouTube / TikTok 无水印高清原画下载、原声 MP3 提取、AI 双语字幕与脑图、7 大社媒一键排版、商业封面生成** 及 **[AI 图片去水印 (nuhuang.com/ai-watermark)](https://nuhuang.com/ai-watermark)**。免费注册即享 540p 无水印直下与 7 天 AI 试用额度。

---

## Companion Chrome & Edge Extensions (Live on Official Stores)
- **AIChat2Doc Pro** — Export ChatGPT, Claude & Gemini long conversations cleanly to **PDF, Word (.docx) & Markdown** with intact code blocks, tables & math formulas → **[Install on Chrome Web Store](https://chromewebstore.google.com/detail/gmfmmaecbnpooabplgampgbabgkmbeic)**
- **EcomAsset Pro** — One-click batch downloader for high-res e-commerce product images, SKU variants & listing assets → **[Install on Chrome Web Store](https://chromewebstore.google.com/detail/jgnggjnmpaaokklcdcfehnbhfmfpigik)**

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

## Official Browser Extensions
- **AIChat2Doc Pro** ([Chrome Web Store](https://chromewebstore.google.com/detail/gmfmmaecbnpooabplgampgbabgkmbeic)) — Export ChatGPT, Claude & Gemini chats cleanly to PDF, Word & Markdown.
- **EcomAsset Pro** ([Chrome Web Store](https://chromewebstore.google.com/detail/jgnggjnmpaaokklcdcfehnbhfmfpigik)) — Batch extract clean product images & assets for e-commerce operators.

## License
Released under the [MIT License](./LICENSE).
