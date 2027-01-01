"""Render reviewable Japanese spelling groups with VOICEVOX Nemo.

Use the official core, runtime and Nemo model locally. The web client only
needs the finished MP3 files. See tools/voice.md for versions and attribution.
"""

import io
import os
import re
from functools import lru_cache
from pathlib import Path

import numpy as np
import soundfile as sf

RATE = 48000
STYLE = 10004
# Keep written particles on the card while pronouncing them in context.
PARTICLES = {
    38: (-1, "ワ"),
    2042: (-1, "ワ"),
    3052: (-1, "ワ"),
    4029: (2, "エ"),
    4035: (0, "エ"),
    7046: (0, "ワ"),
}
# Each group keeps its own spelling. A long vowel is sustained rather
# than interrupted by silence. Do not merge across word boundaries.
LENGTHEN = {
    "あ": "あかがさざただなはばぱまやらわゃ",
    "お": "おこごそぞとどのほぼぽもよろょ",
    "い": "いきぎしじちにひびぴみり",
    "う": "おこごそぞとどのほぼぽもよろょぅうくぐすずつぬふぶぷむゆるゅ",
    "え": "えけげせぜてでねへべぺめれ",
}


def katakana(text):
    return "".join(chr(ord(c) + 96) if "ぁ" <= c <= "ゖ" else c for c in text)


def groups(card, reading):
    """Return (display, spoken, extra gap) without losing a written kana."""
    pieces = []
    text = re.sub("[～()？…]", "", reading)
    for match in re.finditer(
        "[ぁ-ゖァ-ヶ][ぁぃぅぇぉゃゅょァィゥェォャュョ]*[ーっッ]*", text
    ):
        unit = match.group()
        sep = text[: match.start()][-1:]
        long = (
            unit in LENGTHEN
            and sep
            and sep in LENGTHEN[unit]
            # Keep the two beats in ううん distinct from うん, and the
            # boundary between えき and いん in えきいん.
            and card["id"] != 12018
            and not (card["id"] in (19038, 20032) and unit == "い")
        )
        if unit in ("ん", "ン") or long:
            pieces[-1][0] += unit
            pieces[-1][1] += "ー" if long else "ン"
        else:
            if sep in ("、", "／", "・") and pieces:
                pieces[-1][2] = 0.32
            pieces.append([unit, katakana(unit).replace("ヲ", "オ"), 0.0])
    if card["id"] in PARTICLES:
        pos, phone = PARTICLES[card["id"]]
        pieces[pos][1] = phone
    expected = re.sub("[ 、／・]", "", text)
    if not pieces or "".join(p[0] for p in pieces) != expected:
        raise ValueError((card["id"], reading, pieces))
    return pieces


@lru_cache(maxsize=1)
def engine():
    import pyopenjtalk
    from voicevox_core.blocking import (
        Onnxruntime,
        OpenJtalk,
        Synthesizer,
        VoiceModelFile,
    )

    rt = Onnxruntime.load_once(filename=os.environ["VOICEVOX_RUNTIME"])
    dictionary = Path(pyopenjtalk.__file__).parent / "dictionary"
    syn = Synthesizer(
        rt, OpenJtalk(str(dictionary)), acceleration_mode="CPU", cpu_num_threads=2
    )
    with VoiceModelFile.open(os.environ["VOICEVOX_NEMO"]) as model:
        syn.load_voice_model(model)
    return syn


@lru_cache(maxsize=512)
def segment(phones):
    syn = engine()
    query = syn.create_audio_query_from_kana(phones.replace("ー", "") + "'", STYLE)
    ms = query.accent_phrases[0].moras
    for i, m in enumerate(ms):
        if m.consonant:
            m.consonant_length = (
                0.135
                if m.consonant in ("s", "sh", "ts", "ch", "f", "h", "hy")
                else 0.097
            )
        m.pitch = 5.37 - 0.085 * i
        m.vowel_length = 0.211 if m.consonant else 0.254
        if m.vowel == "cl":
            m.pitch = 0
            m.vowel_length = 0.16
        elif i:
            m.vowel_length = 0.198
    if "ー" in phones:
        ms[0].vowel_length += 0.175
    query.pre_phoneme_length = 0.085
    query.post_phoneme_length = 0.10
    query.output_sampling_rate = RATE
    x, sr = sf.read(io.BytesIO(syn.synthesis(query, STYLE)))
    assert sr == RATE and np.isfinite(x).all()
    # Retain fricative onsets and natural releases, remove outer silence.
    ix = np.flatnonzero(np.abs(x) > max(abs(x)) * 0.012)
    x = x[max(0, ix[0] - 1440) : ix[-1] + 2400].copy()
    x[:360] *= np.linspace(0, 1, 360)
    x[-960:] *= np.linspace(1, 0, 960)
    x *= min(0.78 / max(abs(x)), 0.128 / np.sqrt(np.mean(x * x)))
    return x


def spell(card, reading):
    pieces = groups(card, reading)
    chunks = []
    for i, (unit, phones, gap) in enumerate(pieces):
        x = segment(phones)
        # A modest downward contour across the word avoids repeated pitch resets.
        frac = i / max(1, len(pieces) - 1)
        shift = (
            1.0 if len(pieces) == 1 else 1.02 - 0.065 * frac + (0.025 if i == 1 else 0)
        )
        x = np.interp(np.arange(0, len(x), shift), np.arange(len(x)), x)
        silence = (
            0.09
            if i == len(pieces) - 1
            else (0.29 if phones.endswith("ッ") else 0.23) + gap
        )
        chunks.append(np.r_[x, np.zeros(round(silence * RATE))])
    card["units"] = [p[0] for p in pieces]
    card["ends"] = (np.cumsum([len(x) for x in chunks]) / RATE).round(4).tolist()
    return np.concatenate(chunks)
