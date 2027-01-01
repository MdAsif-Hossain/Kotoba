# Spelling audio

Spell out uses [VOICEVOX Nemo](https://voicevox.hiroshiba.jp/nemo/term/) style 10004. Keep the credit in Settings and follow the linked terms when reusing or distributing the recordings. Do not use the recordings to train models. The site serves static MP3 files. No speech service, model download or API key is needed by learners.

## Regenerating a chapter

Use Python 3.12 with NumPy, SoundFile, pyopenjtalk-plus and the [VOICEVOX Core 0.17.3 Python wheel](https://github.com/VOICEVOX/voicevox_core/releases/tag/0.17.3). Set VOICEVOX_RUNTIME to the absolute path of the extracted [runtime library](https://github.com/VOICEVOX/onnxruntime-builder/releases/tag/voicevox_onnxruntime-1.17.3) and VOICEVOX_NEMO to the absolute path of [n0.vvm](https://github.com/VOICEVOX/voicevox_vvm/releases/tag/0.18.0). Keep these dependencies outside the published files.

From the repository root, run `python tools/build.py --spell-only 1` for Chapter 1. Append more chapter numbers to reuse the same voice and sound cache. This reads existing cards and rewrites the spelling tracks, displayed groups and end times. Omit `--spell-only` to rebuild the chapter from source including Listen and example recordings.

Review new readings for particles, word boundaries and long vowels in tools/spelling.py. Check both individual groups and whole spellings by ear. Run `python tools/verify.py` with Playwright and Chrome installed. Publish the MP3 files and matching card scripts together. Change the spelling URL version in app.js when the timing changes.
