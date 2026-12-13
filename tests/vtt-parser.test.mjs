import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeTimestamp,
  parseSubtitles,
  exportSubtitles,
  extractSafePublicUrl,
} from '../packages/subtitle-utils/vtt-parser.mjs';

test('normalizeTimestamp pads MM:SS.mmm and converts SRT comma', () => {
  assert.equal(normalizeTimestamp('01:23.456'), '00:01:23.456');
  assert.equal(normalizeTimestamp('00:01:23,456'), '00:01:23.456');
  assert.equal(normalizeTimestamp('01:02:03.400 align:start'), '01:02:03.400');
});

test('parseSubtitles strips HTML tags, entities, and consecutive duplicates', () => {
  const sample = `WEBVTT

00:00.000 --> 00:02.500
<c>Hello &amp; welcome</c>

00:02.500 --> 00:04.000
Hello &amp; welcome

00:04.000 --> 00:07.120
Second <b>line</b> here`;

  const cues = parseSubtitles(sample);
  assert.equal(cues.length, 2);
  assert.equal(cues[0].text, 'Hello & welcome');
  assert.equal(cues[0].startFull, '00:00:00.000');
  assert.equal(cues[1].text, 'Second line here');
  assert.equal(cues[1].end, '00:00:07');
});

test('exportSubtitles generates valid bilingual SRT, VTT, and TXT', () => {
  const cues = [
    { id: 1, start: '00:00:00', end: '00:00:03', startFull: '00:00:00.000', endFull: '00:00:03.500', text: 'Hello world', translated: '你好世界' },
  ];
  const srt = exportSubtitles(cues, { format: 'srt', mode: 'both' });
  assert.match(srt, /^1\n00:00:00,000 --> 00:00:03,500\nHello world\n你好世界$/);

  const vtt = exportSubtitles(cues, { format: 'vtt', mode: 'trans' });
  assert.match(vtt, /^WEBVTT\n\n00:00:00\.000 --> 00:00:03\.500\n你好世界$/);

  const txt = exportSubtitles(cues, { format: 'txt', mode: 'orig' });
  assert.equal(txt, 'Hello world');
});

test('extractSafePublicUrl extracts share URLs and blocks private SSRF targets', () => {
  assert.equal(
    extractSafePublicUrl('Check this out https://example.com/video/123，快来看看'),
    'https://example.com/video/123'
  );
  assert.throws(() => extractSafePublicUrl('http://127.0.0.1:8080/admin'), /blocked/);
  assert.throws(() => extractSafePublicUrl('http://192.168.1.1/secret'), /blocked/);
  assert.throws(() => extractSafePublicUrl('http://localhost:3000'), /blocked/);
  assert.throws(() => extractSafePublicUrl('file:///etc/passwd'), /http\/https/);
});
