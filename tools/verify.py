"""Offline regression checks. Run with Python, Playwright, Chrome, NumPy and SoundFile."""
import json
import re
from pathlib import Path

import numpy as np
import soundfile as sf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def check_card(card):
    for key in ("wordReading", "exampleReading", "dictionary"):
        bare = re.sub(r"[一-龯]+\[[ぁ-んー・]+\]", "", card.get(key, ""))
        assert not re.search("[一-龯]", bare), (card["id"], key)
    for key in ("wordReading", "exampleReading", "en", "roma", "exampleRoma", "translation"):
        assert card[key].strip(), (card["id"], key)
    assert len(card["units"]) == len(card["ends"]) > 0
    reading = re.sub(r"(?:[一-龯]+|[A-Z0-9-]+[ァ-ヶー]*)\[([ぁ-ん・ー]+)\]", r"\1", card["wordReading"])
    assert "".join(card["units"]) == re.sub("[～()？… 、／・]", "", reading), card["id"]
    assert all(u[0] not in "ぁぃぅぇぉゃゅょっんーァィゥェォャュョッン" for u in card["units"]), card["id"]
    assert np.all(np.diff([0] + card["ends"]) > 0)
    for mode in ("word", "spell", "example"):
        path = ROOT / "audio" / f"{card['id']}-{mode}.mp3"
        samples, rate = sf.read(path)
        assert rate == 48000 and 0.1 < np.max(np.abs(samples)) <= 1, path
        if mode == "spell":
            assert abs(len(samples) / rate - card["ends"][-1]) < 0.01, path
            start = 0
            for end in card["ends"]:
                stop = round(end * rate)
                assert np.max(np.abs(samples[start:stop])) > 0.05, (path, start)
                assert np.max(np.abs(samples[stop-round(.06*rate):stop])) < .01, (path, stop)
                start = stop


def check_course(page):
    chapters = page.evaluate("chapters")
    assert [c["id"] for c in chapters] == list(range(1, 21))
    ids = set()
    for chapter in chapters:
        folder = ROOT / f"Chapter_{chapter['id']}"
        metadata = json.loads((folder / "chapter.json").read_text(encoding="utf-8-sig"))
        assert all(chapter[k] == v for k, v in metadata.items()), folder
        cards = chapter["cards"]
        assert len(chapter["parts"]) == 3
        assert sum(part[2] for part in chapter["parts"]) == len(cards)
        if chapter["id"] > 1:
            source = json.loads((folder / "cards.json").read_text(encoding="utf-8-sig"))
            assert len(source) == len(cards)
            for raw, card in zip(source, cards):
                assert all(card[k] == v for k, v in raw.items()), raw["id"]
        for card in cards:
            assert card["id"] not in ids
            ids.add(card["id"])
            if chapter["id"] >= 11:
                # The fixed mealtime greeting is also used among friends.
                sentence = card["exampleReading"].replace("いただきます", "")
                assert not re.search("です|でした|ます|ました|ません|ましょう|ください", sentence), card["id"]
                assert not re.search(r"(desu|deshita|masu|mashita|masen|mashō|kudasai)\b",
                                     card["exampleRoma"].replace("itadakimasu", "")), card["id"]
            check_card(card)
    print(f"{len(ids)} cards and {3 * len(ids)} audio clips checked")
    failures = page.evaluate("""() => {
      const failures = []
      for (const c of chapters) {
        selectChapter(c.id)
        for (let i=0; i<parts.length; i++) {
          progress.part=i
          startQuiz()
          for (; word(); quiz.index++) {
            prepareQuestion()
            const choices=quiz.options
            const key=word()
            if (!choices.includes(key) || new Set(choices.map(x=>x.en)).size!==4 ||
                choices.some(x=>x!==key && x.contrastGroup && x.contrastGroup===key.contrastGroup))
              failures.push(key.id)
          }
        }
      }
      chapter=null
      quiz=null
      return failures
    }""")
    assert not failures, failures


def check_interface(page):
    def click(action):
        page.locator(f'button[data-action="{action}"]:visible').first.click()

    assert page.locator('input[type="file"],[data-action="manage"],[data-action="import"]').count() == 0
    page.select_option("#jump", "20")
    assert page.evaluate("document.activeElement.dataset.action") == "study:20"
    click("pick:20")
    click("quick:20-0")
    click("play:spell")
    page.wait_for_selector(".spelling .speaking")
    assert not page.locator(".back").is_visible()
    click("flip")
    page.wait_for_selector(".back:visible")
    for _ in range(5):
        click("answer:" + str(page.evaluate("quiz.options.indexOf(word())")))
        click("continue")
        assert not page.locator(".back").is_visible()
    assert "5 / 5" in page.locator("#workspace").inner_text()
    click("restart")
    assert page.evaluate("quiz.items.length===5")
    click("learn")
    assert page.locator(".example small").text_content() == "Informal example"
    for mode in ("word", "spell", "example"):
        click("play:" + mode)
        page.wait_for_function("!audio.paused && audio.currentTime > 0.05")
        if mode == "spell":
            page.wait_for_function("audio.ended && !document.querySelector('.speaking')")
            click("sound:1")
            page.wait_for_function("!audio.paused && audio.currentTime >= word().ends[0]")
            click("sound:0")
            page.wait_for_function("audio.paused && !document.querySelector('.speaking')")
            assert page.evaluate("Math.abs(audio.currentTime-word().ends[0]) < .1")
        else:
            assert not page.locator(".spelling").count()
    click("save")
    page.reload()
    click("saved")
    assert page.locator("dialog .entry").count() == 1


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 360, "height": 800})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.set_default_timeout(6000)
        page.goto((ROOT / "index.html").as_uri())
        page.wait_for_selector("article")
        check_course(page)
        check_interface(page)
        assert not errors, errors
        print("Passed")
