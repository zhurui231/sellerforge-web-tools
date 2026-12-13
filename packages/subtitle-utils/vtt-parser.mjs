// Zero-dependency WebVTT / SRT subtitle parser, exporter, and SSRF-safe public URL extractor.

const TIME_LINE_RE = /^(\d{2}:)?\d{2}:\d{2}[.,]\d{3}\s*-->\s*(\d{2}:)?\d{2}:\d{2}[.,]\d{3}/;

/**
 * Normalize a VTT/SRT timestamp token to HH:MM:SS.mmm
 */
export function normalizeTimestamp(raw) {
  const clean = String(raw || '').trim().split(/\s+/)[0].replace(',', '.');
  if (/^\d{2}:\d{2}\.\d{3}$/.test(clean)) return '00:' + clean;
  if (/^\d{2}:\d{2}:\d{2}\.\d{3}$/.test(clean)) return clean;
  return '00:00:00.000';
}

/**
 * Parse WebVTT or SRT text into clean, deduplicated cue objects.
 */
export function parseSubtitles(rawText) {
  const lines = String(rawText || '').replace(/\r/g, '').split('\n');
  const cues = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (TIME_LINE_RE.test(line)) {
      const [startRaw, endRaw] = line.split('-->');
      const startFull = normalizeTimestamp(startRaw);
      const endFull = normalizeTimestamp(endRaw);
      i++;
      const textParts = [];
      while (i < lines.length && lines[i].trim() !== '') {
        const cleaned = lines[i]
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&nbsp;/g, ' ')
          .trim();
        if (cleaned) textParts.push(cleaned);
        i++;
      }
      const text = textParts.join(' ').replace(/\s+/g, ' ').trim();
      if (text && (!cues.length || cues[cues.length - 1].text !== text)) {
        cues.push({
          id: cues.length + 1,
          start: startFull.slice(0, 8),
          end: endFull.slice(0, 8),
          startFull,
          endFull,
          text,
          translated: '',
        });
      }
    } else {
      i++;
    }
  }
  return cues;
}

/**
 * Export cue array to SRT, VTT, or plain TXT (original, translated, or bilingual).
 */
export function exportSubtitles(cues, { format = 'srt', mode = 'both' } = {}) {
  const list = Array.isArray(cues) ? cues : [];
  const formatLine = c => {
    if (mode === 'both' && c.translated) return `${c.text}\n${c.translated}`;
    if (mode === 'trans' && c.translated) return c.translated;
    return c.text;
  };
  if (format === 'txt') {
    return list.map(formatLine).join('\n\n');
  }
  if (format === 'vtt') {
    return (
      'WEBVTT\n\n' +
      list
        .map(c => `${c.startFull || c.start + '.000'} --> ${c.endFull || c.end + '.000'}\n${formatLine(c)}`)
        .join('\n\n')
    );
  }
  return list
    .map((c, idx) => {
      const st = (c.startFull || c.start + '.000').replace('.', ',');
      const en = (c.endFull || c.end + '.000').replace('.', ',');
      return `${idx + 1}\n${st} --> ${en}\n${formatLine(c)}`;
    })
    .join('\n\n');
}

/**
 * Extract the first public http(s) URL from messy social share copy, blocking loopback/RFC1918 SSRF hosts.
 */
export function extractSafePublicUrl(raw) {
  const txt = String(raw || '').trim();
  const match = txt.match(/https?:\/\/[^\s<>"'，。！？；）】\]]+/i);
  const candidate = match ? match[0] : txt;
  let u;
  try {
    u = new URL(candidate);
  } catch {
    throw new Error('Invalid URL format');
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    throw new Error('Only http/https URLs are allowed');
  }
  const h = u.hostname.toLowerCase();
  if (
    h === 'localhost' ||
    h.endsWith('.local') ||
    h.endsWith('.internal') ||
    /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) ||
    h === '::1' ||
    h.startsWith('[')
  ) {
    throw new Error('Private/local network URLs are blocked');
  }
  return u.toString();
}
