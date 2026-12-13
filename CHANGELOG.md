# Changelog

## v1.0.0 (2026-12-13)
- **Browser Tools**: Open-sourced 5 standalone, zero-backend browser utilities:
  - `tools/text-to-diagram/` (Mermaid 11 + Plain-Text Arrow Studio with watermark-free SVG & 2x PNG export)
  - `tools/watermark-free-invoice/` (Zero-signup PDF/Print invoice generator)
  - `tools/cross-border-margin-calc/` (Landed-cost & e-commerce profit margin calculator)
  - `tools/trading-risk-calc/` (Position sizing & Risk:Reward calculator)
  - `tools/paylink-builder/` (Lightweight payment link builder)
- **Core Packages**:
  - `packages/subtitle-utils/` (`vtt-parser.mjs` WebVTT/SRT cue parser, bilingual exporter, SSRF-safe URL extractor + Node test suite)
  - `packages/cloudflare-edge-media-proxy/` (`_worker.js` SSRF-allowlisted Cloudflare Pages streaming media proxy with HTTP Range 206 support)
  - `packages/whisper-subtitle-cli/` (`transcribe_audio.py` offline `faster-whisper` timestamped transcription CLI)
- **CI/CD**: Added GitHub Actions workflow (`ci.yml`) running Node tests and Python syntax checks on every push and PR.
