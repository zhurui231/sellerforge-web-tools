#!/usr/bin/env python3
"""Lightweight local Whisper ASR helper for M4 (transcribes Douyin/XHS/BiliBili/local audio with timestamps)."""
import json, sys, os

def fmt_ts(sec):
    sec = max(0.0, float(sec))
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    ms = int(round((sec - int(sec)) * 1000))
    if ms >= 1000:
        ms = 999
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"

def main():
    if len(sys.argv) < 2:
        print(json.dumps({"ok": False, "error": "Missing audio path"}))
        sys.exit(1)
    audio_path = sys.argv[1]
    local_dir = os.path.expanduser("~/.cache/whisper-tiny")
    model_size = os.environ.get("WHISPER_MODEL", local_dir if os.path.isdir(local_dir) and os.path.isfile(os.path.join(local_dir, "model.bin")) else "tiny")
    from faster_whisper import WhisperModel
    is_local = os.path.isdir(model_size)
    model = WhisperModel(model_size, device="cpu", compute_type="int8", local_files_only=is_local)
    segments, info = model.transcribe(audio_path, beam_size=1, vad_filter=True)
    cues = []
    for idx, seg in enumerate(segments, 1):
        txt = (seg.text or "").strip()
        if not txt:
            continue
        st = fmt_ts(seg.start)
        en = fmt_ts(seg.end)
        cues.append({
            "id": idx,
            "start": st[:8],
            "end": en[:8],
            "startFull": st,
            "endFull": en,
            "text": txt,
            "translated": ""
        })
        if len(cues) >= 300:
            break
    print(json.dumps({"ok": True, "lang": info.language or "auto", "cues": cues}, ensure_ascii=False))

if __name__ == "__main__":
    main()
