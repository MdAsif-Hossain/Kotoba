# Nihongo Boss

[**Open Kotoba and start learning →**](https://mdasif-hossain.github.io/Nihongo-Boss/)

Practice Japanese vocabulary for the JLPT N5, one word at a time. Listen to the pronunciation, read a short example, then test yourself with the romaji hidden. The app is free and requires no account.

**20 chapters** · **60 lessons** · **1,108 vocabulary entries** · **3,324 audio clips**

![Kotoba lesson showing the word for Japanese, its hiragana reading, pronunciation controls and a translated example sentence](docs/screenshots/learn.png)

## Try a five-word quiz

Choose **Quiz** on a chapter and select **Quick 5** beside a lesson. The app gives priority to words you haven’t marked as known. For lessons with five words or fewer, choose the full quiz.

| Read the Japanese first | Flip for a pronunciation hint |
| :---: | :---: |
| ![Quiz card showing the Japanese question word with its hiragana reading and four choices](docs/screenshots/quiz.png) | ![The same card flipped to show nannin, with the answer choices unchanged](docs/screenshots/hint.png) |

Flipping shows how to say the word. You still choose the English meaning yourself. At the end, **Retry missed words** lets you focus on mistakes while keeping your full quiz score.

## Learn at your own pace

- **Listen** plays the whole word. **Spell out** highlights each kana group as you hear it. Adjust the two speeds separately in Settings.
- **Learn** shows kanji readings in brackets. Turn off romaji when you’re ready to read kana on your own.
- **Saved** collects bookmarks across chapters. **Mark as known** tracks words you can recall without help.

![Home page showing chapter progress, saved words, the chapter picker and separate Learn and Quiz buttons](docs/screenshots/home.png)

Use **Jump to a chapter** to find a topic, or **Resume** to return to your last card. On a keyboard, use the arrow keys in Learn, then **1–4** to answer and **Enter** to advance in a quiz.

## Use it offline

[Download the ZIP](https://github.com/MdAsif-Hossain/Nihongo-Boss/archive/refs/heads/main.zip), extract it, and open `index.html` in Chrome or Edge. Keep the extracted folders together so the audio and lessons load. No server or build step is required.

Progress, settings, bookmarks and full quiz scores stay in the current browser profile. The website and the downloaded copy have separate progress. Clearing browser data can erase it.

<details>
<summary>Run the course checks</summary>

With Python 3.12 and Chrome installed, run these commands from the project root.

```shell
python -m pip install playwright numpy soundfile
python tools/verify.py
```

The checks compare source cards with the bundled lessons, decode the audio, verify spelling timings and quiz choices, and exercise the interface in a temporary browser profile.

</details>
