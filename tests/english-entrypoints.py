"""Run against the static site served at DALIA_BASE_URL."""
import os
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright, expect

base = os.environ.get("DALIA_BASE_URL", "http://127.0.0.1:8000/")
with sync_playwright() as playwright:
    engine = getattr(playwright, os.environ.get("BROWSER", "chromium"))
    with engine.launch(executable_path=os.environ.get("BROWSER_PATH")) as browser:
        for path, width in [("", 1440), ("index.html", 390), ("dalia-v8.0.6/", 390),
                            ("dalia-v8.0.6/index.html", 1440), ("english/", 390)]:
            page = browser.new_page(viewport={"width": width, "height": 844})
            page.goto(urljoin(base, path), wait_until="domcontentloaded")
            expect(page).to_have_url(urljoin(base, "english/"))
            expect(page.locator("#word-grid > *").first).to_be_visible()
            page.locator("#settings-open").click()
            expect(page.locator(".settings-panel")).to_be_visible()
            expect(page.get_by_text("Перейти к китайскому", exact=False)).to_have_count(0)
            page.close()
            print(f"OK {width}px /{path}", flush=True)
