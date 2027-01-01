# Nihongo-Boss

Kotoba is an offline Japanese vocabulary app for JLPT N5.

Open index.html in Chrome or Edge. Home lets you resume your last lesson, choose Learn or Quiz for a chapter, open saved words across chapters, adjust display settings, and manage chapter files. Choose Quiz to pick a part and see the last full score. Retrying missed words preserves that score.

Learn uses the left and right arrow keys. Quiz uses 1–4 and Enter. Listen plays the whole word. Spell out separates kana sound groups. The example speaker plays the sentence. Brackets show readings even when romaji is off.

## Local data

Keep the project together. Use the same index.html path and browser profile to retain progress. Saved words, known words, settings, completed quiz scores and reading positions are browser-local. Switching parts or leaving a quiz ends that attempt. Imported chapters use IndexedDB. Clearing site data can erase progress and imports. Source PDFs and scans are excluded from this repository.

Chapters 1–3 contain 74, 67 and 73 entries. Warm-ups follow the first numbered part and practice words follow the last. Example sentences, translations and romanizations were added for this app. Some near-identical English glosses were clarified for quiz choices.

## Adding or updating a chapter

Home → Manage chapters → Import chapter accepts a prepared Kotoba JSON file containing three parts, annotated vocabulary and audio. Review the chapter number before confirming. Updates replace the browser copy, keep matching bookmarks and known words by ID, and clear that chapter’s quiz scores. Keep the JSON file if you want to install it again elsewhere. PDFs need preparation before import.

### Prepare a file locally

1. Create Chapter_4 and put the PDF there. Use Chapter_2/chapter.json and Chapter_2/cards.json as templates. Set the chapter title and three part names, icons and counts. Icons must exist in icons.js. Use at least four cards per part with unique English answers.
2. Put the cards in study order. Use a stable integer ID from 4000 to 4999 for Chapter 4, 5000 to 5999 for Chapter 5, and so on. Never reuse an old ID for a different word. Write each kanji group with its reading in square brackets. Include word and example romaji, meanings and translations. Optional pronunciation and speech fields override synthesized word and example readings respectively.
3. From the project root use Python 3.12 with pyopenjtalk-plus, numpy and soundfile. Install the dependencies in a local environment before building. Run the following in PowerShell, replacing 4 with the chapter number.

```powershell
python -m pip install pyopenjtalk-plus numpy soundfile
python tools/build.py 4
python tools/pack.py 4
```

4. Check the printed readings and listen to the generated clips. Import kotoba-4.json from Home. The generator writes Chapter_4/cards.js and audio files under audio. Rebuilding an existing chapter replaces its generated audio, so keep copies before editing. Chapter 1 uses the original words.js and original audio. It can be packaged with python tools/pack.py 1.

To bundle a chapter by default on all browsers, load its cards.js before chapters.js in index.html and follow the entries in chapters.js. An imported copy takes precedence on that browser.

## Credits

Vocabulary is based on the supplied PDFs. Speech was synthesized with pyopenjtalk-plus using HTS Voice Mei by the MMDAgent Project Team (Nagoya Institute of Technology, CC BY 3.0). The assets directory contains license notices for Mei, DM Sans and Lucide.
