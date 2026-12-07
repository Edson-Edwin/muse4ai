# Download page check for 2.1.0-beta.2 (Windows installer + experimental Linux archive), EN/VI, desktop + phone,
# the changelog page, the update manifest and llms.txt.
#   BASE=http://localhost:8080 python3 dl_check.py      (BASE=https://muse4ai.andrewbabo.com after publishing)
# Pictures go to $SHOTS (default /tmp/browser/dl41/screenshots), not into the repository.
import asyncio, os
from pathlib import Path
from playwright.async_api import async_playwright, expect

SHOTS = Path(os.environ.get("SHOTS", "/tmp/browser/dl41/screenshots"))
SHOTS.mkdir(parents=True, exist_ok=True)
expect.set_options(timeout=20_000)
BASE = os.environ.get("BASE", "http://localhost:8080")
V = "2.1.0-beta.2"
EXE = "/__l5e/assets-v1/6fb8a21c-fb8d-4cee-b525-001b061ae081/muse4ai-setup-win-x64.exe"
TGZ = "/__l5e/assets-v1/4a6b1e63-b8f0-4719-825e-3393bc8594eb/muse4ai-linux-x64.tar.gz"
SHA = "54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d"
WSHA = "97D0AF758F3D8B8A08CD248A65983C425D002FC1EDBD084EAD28C209CAFD9A9B"
WBYTES = 175053033

async def one(browser, path, vp, tag, n):
    context = await browser.new_context(viewport=vp)
    page = await context.new_page()
    page.on("pageerror", lambda e: print("PAGEERROR:", e))
    page.on("console", lambda m: m.type == "error" and print("CONSOLE ERROR:", m.text))
    try:
        await page.goto(BASE + path, wait_until="domcontentloaded")
        sec = page.get_by_role("region", name="Linux (x64)")
        await expect(sec).to_be_visible()
        await expect(sec.get_by_text(n["badge"], exact=True)).to_be_visible()
        link = sec.get_by_role("link", name=n["button"], exact=True)
        await expect(link).to_have_attribute("href", TGZ)
        await expect(link).to_have_attribute("download", f"Muse4AI-{V}-linux-x64.tar.gz")
        await expect(sec.get_by_text(n["size"], exact=True)).to_be_visible()
        await sec.get_by_text(n["verify"], exact=True).click()
        await expect(sec.get_by_text(SHA, exact=True)).to_be_visible()
        await expect(sec.get_by_text(f"sha256sum Muse4AI-{V}-linux-x64.tar.gz")).to_be_visible()
        await expect(sec.get_by_role("link", name=n["guide"], exact=True)).to_have_attribute("href", n["guide_href"])
        main = page.get_by_role("main")
        await expect(main.get_by_role("link", name=n["win"], exact=True)).to_have_attribute("href", EXE)
        await expect(main.get_by_text(V, exact=True).first).to_be_visible()
        await expect(main.get_by_text(n["wsize"], exact=True)).to_be_visible()
        await expect(main.get_by_text(WSHA, exact=True)).to_be_attached()
        overflow = await page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        print(f"{tag}: linux block ok, windows link + size ok, horizontal overflow {overflow}px")
        assert overflow <= 0, "page scrolls sideways"
        await page.screenshot(path=str(SHOTS / f"{tag}-top.png"))
        await sec.screenshot(path=str(SHOTS / f"{tag}-linux.png"))
    except Exception:
        print("URL:", page.url)
        print((await page.locator("body").aria_snapshot())[:7000])
        await page.screenshot(path=str(SHOTS / f"{tag}-failure.png"))
        raise
    finally:
        await context.close()

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True)
        en = dict(badge="Experimental", button="Download for Linux (.tar.gz)", verify="Verify the archive", guide="How to run it on Linux", guide_href="/docs/install-linux", win="Download Muse4AI for Windows", size="132 MB", wsize="166.9 MB")
        vi = dict(badge="Thử nghiệm", button="Tải cho Linux (.tar.gz)", verify="Kiểm tra gói tải về", guide="Cách chạy trên Linux", guide_href="/vi/docs/install-linux", win="Tải Muse4AI cho Windows", size="132 MB", wsize="166,9 MB")
        await one(browser, "/download", {"width": 1280, "height": 1800}, "en-desktop", en)
        await one(browser, "/vi/download", {"width": 1280, "height": 1800}, "vi-desktop", vi)
        await one(browser, "/download", {"width": 390, "height": 844}, "en-phone", en)
        await one(browser, "/vi/download", {"width": 390, "height": 844}, "vi-phone", vi)
        ctx = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await ctx.new_page()
        page.on("pageerror", lambda e: print("PAGEERROR:", e))
        try:
            await page.goto(BASE + "/vi/changelog", wait_until="domcontentloaded")
            await expect(page.get_by_role("heading", name=V, exact=True)).to_be_visible()
            await expect(page.get_by_text("Cho AI agent: agent giờ tự dọn được phần mình tạo ra.", exact=False)).to_be_visible()
            await expect(page.get_by_role("heading", name="2.1.0-beta.1", exact=True)).to_be_visible()
            await page.goto(BASE + "/changelog", wait_until="domcontentloaded")
            await expect(page.get_by_role("heading", name=V, exact=True)).to_be_visible()
            await expect(page.get_by_text("For AI agents: an agent can now tidy up after itself.", exact=False)).to_be_visible()
            print("changelog: vi + en show", V, "above 2.1.0-beta.1")
            await page.screenshot(path=str(SHOTS / "en-changelog.png"))
        except Exception:
            print("URL:", page.url)
            print((await page.locator("body").aria_snapshot())[:5000])
            raise
        r = await ctx.request.get(BASE + "/releases/latest.json")
        j = await r.json()
        print("latest.json:", r.status, j["version"], j["bytes"], j["sha256"][:12], j["url"].split("/")[-1], "| linux key:", "linux" in j)
        assert j["version"] == V and j["bytes"] == WBYTES and j["sha256"] == WSHA and j["url"].endswith(EXE)
        t = await (await ctx.request.get(BASE + "/llms.txt")).text()
        print("llms.txt lists linux:", TGZ in t, "| lists exe:", EXE in t, "| names", V + ":", V in t)
        assert TGZ in t and EXE in t
        await ctx.close()
        await browser.close()

asyncio.run(main())
