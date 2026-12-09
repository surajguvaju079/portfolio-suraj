"""Browser QA and reproducible CV exports. Requires Python Playwright.

Run after npm run build:
  python3 scripts/portfolio-browser.py
An installed Chromium can be selected with PORTFOLIO_CHROMIUM.
"""

from pathlib import Path
import json
import os
import shutil
import signal
import subprocess
import time
import urllib.request
import zipfile
from xml.sax.saxutils import escape

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ARTIFACTS = Path(os.environ.get("PORTFOLIO_QA_DIR", "/tmp/portfolio-qa"))
BASE = "http://127.0.0.1:3100"
ROLES = ["app-developer", "backend-developer", "full-stack-developer", "devops-engineer"]


def chromium_path():
    override = os.environ.get("PORTFOLIO_CHROMIUM")
    if override:
        return override
    matches = sorted((Path.home() / ".cache/ms-playwright").glob("chromium-*/chrome-linux*/chrome"))
    return str(matches[-1]) if matches else None


def start_server(log):
    server = subprocess.Popen(["npm", "run", "start", "--", "--hostname", "127.0.0.1", "--port", "3100"], cwd=ROOT, stdout=log, stderr=subprocess.STDOUT, start_new_session=True)
    for _ in range(60):
        try:
            urllib.request.urlopen(BASE, timeout=2).close()
            return server
        except (OSError, TimeoutError):
            if server.poll() is not None:
                raise RuntimeError((ARTIFACTS / "server.log").read_text())
            time.sleep(0.5)
    os.killpg(server.pid, signal.SIGTERM)
    server.wait(timeout=15)
    raise RuntimeError("The production preview did not become ready")


def export_docx(blocks, path):
    """Write a simple, editable, single-column Word CV without dependencies."""
    paragraphs = []
    page_number = 0
    for block in blocks:
        if block["tag"] == "PAGE":
            if page_number:
                paragraphs.append('<w:p><w:r><w:br w:type="page"/></w:r></w:p>')
            page_number += 1
            continue
        tag, value = block["tag"], escape(block["text"])
        style = {"H1": "Title", "H2": "Heading1", "H3": "Heading2"}.get(tag, "Normal")
        if tag == "LI":
            value = "• " + value
        paragraphs.append(f'<w:p><w:pPr><w:pStyle w:val="{style}"/></w:pPr><w:r><w:t xml:space="preserve">{value}</w:t></w:r></w:p>')
    document = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + "".join(paragraphs) + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="964" w:bottom="964" w:left="964"/></w:sectPr></w:body></w:document>'
    styles = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="20"/><w:color w:val="203127"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="260" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:rPr><w:b/><w:sz w:val="48"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="90"/></w:pPr><w:rPr><w:b/><w:sz w:val="21"/><w:color w:val="2A4E3B"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="100" w:after="40"/></w:pPr><w:rPr><w:b/><w:sz w:val="20"/></w:rPr></w:style></w:styles>'''
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')
        archive.writestr("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
        archive.writestr("word/_rels/document.xml.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
        archive.writestr("word/document.xml", document)
        archive.writestr("word/styles.xml", styles)


def main():
    ARTIFACTS.mkdir(parents=True, exist_ok=True)
    log = (ARTIFACTS / "server.log").open("w")
    server = start_server(log)
    report = {"checks": [], "pdfs": [], "pages": []}
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=chromium_path(), headless=True, args=["--no-sandbox"])
            context = browser.new_context(viewport={"width": 1440, "height": 1000}, reduced_motion="reduce")
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(BASE, wait_until="load")
            page.locator("#projects").scroll_into_view_if_needed()
            assert page.locator(".project-card").count() == 6
            page.get_by_role("button", name="Backend & DevOps", exact=True).click()
            assert page.locator(".project-card").count() > 0
            assert page.locator(".project-card").filter(has_text="Standard Interior").count() == 0
            page.get_by_role("button", name="All work", exact=True).click()
            page.get_by_role("button", name="Explore all 14 projects", exact=True).click()
            assert page.locator(".project-card").count() == 14
            page.get_by_role("button", name="Show selected work", exact=True).click()
            report["checks"].append("Project filters and expanded gallery")
            for image in page.locator(".project-card img").all():
                image.scroll_into_view_if_needed()
            page.wait_for_function("Array.from(document.querySelectorAll('.project-card img')).every(i => i.complete && i.naturalWidth > 0)")
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=str(ARTIFACTS / "desktop.png"), full_page=True)
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            report["checks"].append("Desktop rendering and all featured images loaded")
            links = page.locator('.project-card h3 a').evaluate_all("els => els.map(el => el.getAttribute('href'))")
            # Check all case studies, CV pages, and existing public app/policy routes.
            sitemap = urllib.request.urlopen(BASE + "/sitemap.xml").read().decode()
            import xml.etree.ElementTree as ET
            paths = [node.text.replace("https://surajguvaju.com.np", "") for node in ET.fromstring(sitemap).iter() if node.tag.endswith("}loc")]
            for path in paths:
                response = page.request.get(BASE + path)
                assert response.status == 200, (path, response.status)
                report["pages"].append(path or "/")
            report["checks"].append("Sitemap pages return HTTP 200, including existing app policies")
            page.goto(BASE + links[0], wait_until="load")
            assert page.locator("h1").inner_text() == "Team Bhariya"
            page.screenshot(path=str(ARTIFACTS / "case-study.png"), full_page=True)
            page.goto(BASE + "/cv", wait_until="load")
            page.get_by_role("tab", name="App developer", exact=True).click()
            assert page.get_by_role("tabpanel").get_by_role("heading", name="App Developer", exact=True).count() == 1
            page.get_by_role("tab", name="App developer", exact=True).press("ArrowRight")
            assert page.get_by_role("tab", name="Backend developer", exact=True).get_attribute("aria-selected") == "true"
            page.screenshot(path=str(ARTIFACTS / "cv-library.png"), full_page=True)
            report["checks"].append("CV selection and keyboard tab navigation")
            for role in ROLES:
                filename = "Suraj-Guvaju-" + "-".join(word.title() for word in role.split("-")) + "-CV"
                page.goto(BASE + "/cv/" + role, wait_until="load")
                page.emulate_media(media="print")
                page.evaluate("document.fonts.ready")
                bounds = page.locator(".resume-sheet").evaluate_all("els => els.map(el => ({height:el.clientHeight, content:el.scrollHeight, last:el.querySelector('section:last-of-type').getBoundingClientRect().bottom, footer:el.querySelector('footer').getBoundingClientRect().top}))")
                assert all(sheet["last"] < sheet["footer"] - 8 for sheet in bounds), (role, bounds)
                output = ROOT / "public/cv" / (filename + ".pdf")
                page.pdf(path=str(output), format="A4", print_background=True, prefer_css_page_size=True, display_header_footer=False, tagged=True)
                page.screenshot(path=str(ARTIFACTS / (role + ".png")), full_page=True)
                blocks = page.locator(".resume-sheet").evaluate_all("""sheets => sheets.flatMap(sheet => [{tag:'PAGE',text:''}, ...Array.from(sheet.querySelectorAll('h1,h2,h3,p,li,.resume-entry-heading>span,.resume-skills>div,.resume-project-url,.resume-continuation')).map(el => ({tag: el.tagName, text:el.innerText})).filter(b => b.text)])""")
                export_docx(blocks, ROOT / "public/cv" / (filename + ".docx"))
                (ROOT / "public/cv" / (filename + ".txt")).write_text("\n\n".join(b["text"] for b in blocks if b["tag"] != "PAGE"))
                report["pdfs"].append(str(output.relative_to(ROOT)))
                print("Exported", filename, flush=True)
                page.emulate_media(media="screen")
            shutil.copy2(ROOT / "public/cv/Suraj-Guvaju-Full-Stack-Developer-CV.pdf", ROOT / "public/resume.pdf")
            with zipfile.ZipFile(ROOT / "public/cv/Suraj-Guvaju-CV-Pack.zip", "w", zipfile.ZIP_DEFLATED) as archive:
                for extension in ("pdf", "docx", "txt"):
                    for path in sorted((ROOT / "public/cv").glob("*." + extension)):
                        archive.write(path, path.name)
            # Next.js indexes public files when its production server starts.
            # Restart so files created by this export are available to download.
            os.killpg(server.pid, signal.SIGTERM)
            server.wait(timeout=15)
            server = start_server(log)
            page.set_viewport_size({"width": 390, "height": 844})
            page.goto(BASE, wait_until="load")
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            page.get_by_role("button", name="Open menu").click()
            page.get_by_role("navigation", name="Mobile navigation").get_by_role("link", name="Work", exact=True).click()
            assert not page.get_by_role("navigation", name="Mobile navigation").count()
            for image in page.locator(".project-card img").all():
                image.scroll_into_view_if_needed()
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=str(ARTIFACTS / "mobile.png"), full_page=True)
            page.set_viewport_size({"width": 320, "height": 740})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            report["checks"].append("Mobile menu, anchor navigation, and no horizontal overflow at 390px and 320px")
            for role in ROLES:
                page.goto(BASE + "/cv/" + role, wait_until="load")
                assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
                href = page.get_by_role("link", name="Download PDF", exact=True).get_attribute("href")
                response = page.request.get(BASE + href)
                assert response.status == 200 and response.headers.get("content-type", "").startswith("application/pdf"), (href, response.status, response.headers.get("content-type"))
            report["checks"].append("All PDF download URLs serve application/pdf; mobile CV pages fit")
            report["browser_errors"] = errors
            assert not errors, errors
            browser.close()
        (ARTIFACTS / "report.json").write_text(json.dumps(report, indent=2))
        print(json.dumps(report, indent=2), flush=True)
    finally:
        if server.poll() is None:
            os.killpg(server.pid, signal.SIGTERM)
            server.wait(timeout=15)
        log.close()


if __name__ == "__main__":
    main()
