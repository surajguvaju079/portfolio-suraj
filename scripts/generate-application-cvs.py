"""Generate two role-specific CVs, each as an editable DOCX, PDF and text file.

Requires: python-docx, reportlab, pypdf (optionally pymupdf for review images).
Example: PYTHONPATH=/tmp/suraj-cv-libs python3 scripts/generate-application-cvs.py
Content and verified URLs: docs/application-cv-content.json.
"""
from pathlib import Path
from html import escape
import json
import zipfile

from docx import Document
from docx.shared import Pt, Mm, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from reportlab.platypus import SimpleDocTemplate, Paragraph, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
CONTENT = json.loads((ROOT / 'docs/application-cv-content.json').read_text())
OUT = ROOT / 'public/cv'
REVIEW = Path('/tmp/suraj-cv-review')
INK = '20342D'
GREEN = '275D4C'
GRAY = '52635B'
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')
for name, filename in [('CV', 'DejaVuSans.ttf'), ('CVBold', 'DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONT_DIR / filename)))
pdfmetrics.registerFontFamily('CV', normal='CV', bold='CVBold', italic='CV', boldItalic='CVBold')


def link_markup(label, url):
    return f'<a href="{escape(url, quote=True)}" color="#{GREEN}">{escape(label)}</a>'


def blocks_for(role):
    p, r = CONTENT['profile'], CONTENT['roles'][role]
    blocks = []
    def add(kind, text='', **extra):
        blocks.append(dict(kind=kind, text=text, **extra))
    add('name', p['name'].upper())
    add('role', r['title'])
    add('contact', f"{p['location']}  |  {p['phone']}  |  {p['email']}")
    add('profile', links=[(p['website'].removeprefix('https://'), p['website']), (p['github'].removeprefix('https://'), p['github']), (p['linkedin'].removeprefix('https://www.'), p['linkedin'])])
    add('profile', links=[('Google Play developer: ' + p['play'].removeprefix('https://'), p['play'])])
    add('section', 'Professional summary')
    add('body', r['summary'])
    add('section', 'Technical skills')
    for label, value in r['skills']:
        add('skill', value, label=label)
    add('section', 'Professional experience')
    for item in r['experience']:
        add('job', f"{item['company']}  |  {item['period']}")
        add('position', item['title'])
        for bullet in item['bullets']:
            add('bullet', bullet)
    add('page')
    add('continuation', p['name'] + '  |  ' + r['title'])
    add('section', 'Selected engineering projects')
    for item in r['projects']:
        add('project', item['name'])
        add('stack', item['stack'])
        add('body', item['description'])
    add('section', 'Live projects & app links')
    for item in CONTENT['live_projects']:
        add('live', item['name'], url=item['url'])
    add('note', 'GovAssist is a deployed academic frontend demo; backend/model availability has not been verified. Sajilo Nirman links to the product website; my contribution was to the mobile app.')
    add('section', 'Teaching & coordination')
    teaching = CONTENT['teaching']
    add('teaching', f"{teaching['title']} | {teaching['company']} | {teaching['period']}")
    add('body', teaching['bullets'][0])
    add('section', 'Education')
    for item in CONTENT['education']:
        add('education', item['detail'], label=item['name'])
    return blocks


SPECS = {
    'name': (24, 27, 0, 5, INK, True),
    'role': (12, 16, 0, 5, GREEN, True),
    'contact': (8.6, 12, 0, 2, GRAY, False),
    'profile': (8.0, 11, 0, 2, GREEN, False),
    'section': (9.4, 12.5, 10, 5, GREEN, True),
    'body': (9.5, 13, 0, 4, INK, False),
    'skill': (9.1, 12.5, 0, 3, INK, False),
    'job': (10, 13.5, 8, 2, INK, True),
    'position': (9.2, 12, 0, 2, GRAY, True),
    'bullet': (9.5, 13, 0, 3, INK, False),
    'continuation': (12, 16, 0, 4, INK, True),
    'project': (9.8, 13, 6, 1, INK, True),
    'stack': (8.5, 11, 0, 2, GRAY, False),
    'live': (8.4, 11.7, 0, 3, INK, False),
    'note': (7.9, 10.5, 2, 2, GRAY, False),
    'teaching': (9.1, 12.5, 0, 2, INK, True),
    'education': (8.7, 12, 0, 4, INK, False),
}


def export_pdf(blocks, path, title):
    styles = {}
    for kind, (size, leading, before, after, color, bold) in SPECS.items():
        styles[kind] = ParagraphStyle(kind, fontName='CVBold' if bold else 'CV', fontSize=size, leading=leading, spaceBefore=before, spaceAfter=after, textColor=colors.HexColor('#' + color), alignment=TA_LEFT, keepWithNext=kind in ('name', 'role', 'section', 'job', 'position', 'project', 'stack', 'continuation'), leftIndent=10 if kind == 'bullet' else 0, firstLineIndent=-8 if kind == 'bullet' else 0)
    story = []
    for b in blocks:
        kind = b['kind']
        if kind == 'page':
            story.append(PageBreak())
            continue
        value = escape(b['text'])
        if kind == 'section':
            value = value.upper()
        elif kind in ('skill', 'education'):
            value = f"<b>{escape(b['label'])}:</b> {value}"
        elif kind == 'profile':
            value = '  |  '.join(link_markup(label, url) for label, url in b['links'])
        elif kind == 'live':
            value = f"<b>{value}</b> — {link_markup(b['url'], b['url'])}"
        elif kind == 'bullet':
            value = '• ' + value
        story.append(Paragraph(value, styles[kind]))
    def footer(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor('#CCD6D0'))
        canvas.line(45.35, 35, A4[0] - 45.35, 35)
        canvas.setFont('CV', 7.4)
        canvas.setFillColor(colors.HexColor('#' + GRAY))
        canvas.drawString(45.35, 23, f"Suraj Guvaju | {title}")
        canvas.drawRightString(A4[0] - 45.35, 23, f"{doc.page} / 2")
        canvas.restoreState()
    pdf = SimpleDocTemplate(str(path), pagesize=A4, rightMargin=45.35, leftMargin=45.35, topMargin=37, bottomMargin=47, title=f'Suraj Guvaju — {title} CV', author='Suraj Guvaju', subject='Professional experience, technical skills, and live project links', pageCompression=1)
    pdf.build(story, onFirstPage=footer, onLaterPages=footer)


def word_link(p, label, url, size):
    h = OxmlElement('w:hyperlink')
    h.set(qn('r:id'), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    r = OxmlElement('w:r')
    props = OxmlElement('w:rPr')
    color = OxmlElement('w:color')
    color.set(qn('w:val'), GREEN)
    props.append(color)
    fonts = OxmlElement('w:rFonts')
    fonts.set(qn('w:ascii'), 'Arial'); fonts.set(qn('w:hAnsi'), 'Arial')
    props.append(fonts)
    sz = OxmlElement('w:sz'); sz.set(qn('w:val'), str(round(size * 2)))
    props.append(sz)
    r.append(props)
    t = OxmlElement('w:t')
    t.set(qn('xml:space'), 'preserve')
    t.text = label
    r.append(t)
    h.append(r)
    p._p.append(h)


def export_docx(blocks, path, title):
    doc = Document()
    section = doc.sections[0]
    section.page_height, section.page_width = Mm(297), Mm(210)
    section.top_margin, section.bottom_margin = Mm(13), Mm(16)
    section.left_margin = section.right_margin = Mm(16)
    section.footer_distance = Mm(7)
    normal = doc.styles['Normal']
    normal.font.name = 'Arial'
    normal.font.size = Pt(9.5)
    normal.paragraph_format.space_after = Pt(3)
    doc.core_properties.title = f'Suraj Guvaju — {title} CV'
    doc.core_properties.author = 'Suraj Guvaju'
    for b in blocks:
        kind = b['kind']
        if kind == 'page':
            doc.add_page_break()
            continue
        p = doc.add_paragraph()
        size, leading, before, after, color, bold = SPECS[kind]
        fmt = p.paragraph_format
        fmt.space_before, fmt.space_after = Pt(before), Pt(after)
        fmt.line_spacing = Pt(leading)
        fmt.keep_with_next = kind in ('name', 'role', 'section', 'job', 'position', 'project', 'stack', 'continuation')
        fmt.widow_control = True
        if kind == 'bullet':
            fmt.left_indent, fmt.first_line_indent = Pt(10), Pt(-8)
        # Set paragraph run defaults so hyperlinks have the same text size.
        ppr = p._p.get_or_add_pPr()
        rpr = OxmlElement('w:rPr')
        sz = OxmlElement('w:sz'); sz.set(qn('w:val'), str(round(size * 2))); rpr.append(sz)
        ppr.append(rpr)
        if kind in ('skill', 'education'):
            p.add_run(b['label'] + ': ').bold = True
            p.add_run(b['text'])
        elif kind == 'profile':
            for index, (label, url) in enumerate(b['links']):
                if index: p.add_run('  |  ')
                word_link(p, label, url, size)
        elif kind == 'live':
            p.add_run(b['text']).bold = True
            p.add_run(' — ')
            word_link(p, b['url'], b['url'], size)
        else:
            p.add_run(('• ' if kind == 'bullet' else '') + (b['text'].upper() if kind == 'section' else b['text']))
        for run in p.runs:
            run.font.name = 'Arial'
            run.font.size = Pt(size)
            run.font.color.rgb = RGBColor.from_string(color)
            if bold: run.bold = True
        if kind == 'section':
            p.style = doc.styles['Heading 1']
            # Explicit formatting preserves the shared layout despite Word theme defaults.
            p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(before), Pt(after)
            p.paragraph_format.line_spacing = Pt(leading)
            for run in p.runs:
                run.font.name = 'Arial'; run.font.size = Pt(size); run.bold = True
                run.font.color.rgb = RGBColor.from_string(GREEN)
    foot = section.footer.paragraphs[0]
    foot.paragraph_format.space_before = Pt(3)
    run = foot.add_run(f'Suraj Guvaju | {title}'); run.font.size = Pt(7.5)
    run.font.color.rgb = RGBColor.from_string(GRAY)
    foot.add_run(' ' * 12 + 'Page ')
    field = OxmlElement('w:fldSimple'); field.set(qn('w:instr'), 'PAGE'); foot._p.append(field)
    doc.save(path)


def plain_text(blocks):
    lines = []
    for b in blocks:
        if b['kind'] == 'page': lines.append('\n')
        elif b['kind'] == 'profile': lines.append(' | '.join(url for _, url in b['links']))
        elif b['kind'] == 'live': lines.append(b['text'] + ' — ' + b['url'])
        elif b['kind'] in ('skill', 'education'): lines.append(b['label'] + ': ' + b['text'])
        else: lines.append(('• ' if b['kind'] == 'bullet' else '') + b['text'])
    return '\n\n'.join(lines) + '\n'


def verify(pdf_path, docx_path, role):
    pdf = PdfReader(pdf_path)
    assert len(pdf.pages) == 2, (pdf_path, len(pdf.pages))
    text = '\n'.join(p.extract_text() for p in pdf.pages)
    assert '2022–2024' in text
    assert 'Full-Stack Engineer' in text
    links = {str(a.get_object().get('/A', {}).get('/URI', '')) for p in pdf.pages for a in p.get('/Annots', [])}
    required = {x['url'] for x in CONTENT['live_projects']} | {CONTENT['profile'][k] for k in ['website', 'github', 'linkedin', 'play']}
    assert required <= links, ('Missing PDF links', required - links)
    assert CONTENT['roles'][role]['title'] in text
    assert 'In progress' not in text and 'release preparation' not in text
    doc = Document(docx_path)
    word_links = {r.target_ref for r in doc.part.rels.values() if r.reltype == RT.HYPERLINK}
    assert required <= word_links, ('Missing Word links', required - word_links)
    with zipfile.ZipFile(docx_path) as z:
        assert z.testzip() is None
    return {'pdf':str(pdf_path.relative_to(ROOT)), 'docx':str(docx_path.relative_to(ROOT)), 'pages':len(pdf.pages), 'verified_hyperlinks':len(required), 'word_hyperlinks':len(word_links), 'selectable_text':True}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    REVIEW.mkdir(parents=True, exist_ok=True)
    results = []
    produced = []
    for role, r in CONTENT['roles'].items():
        base = 'Suraj-Guvaju-' + '-'.join(w.title() for w in role.split('-')) + '-CV'
        blocks = blocks_for(role)
        pdf, docx = OUT / (base + '.pdf'), OUT / (base + '.docx')
        export_pdf(blocks, pdf, r['title'])
        export_docx(blocks, docx, r['title'])
        txt = OUT / (base + '.txt')
        txt.write_text(plain_text(blocks))
        results.append(verify(pdf, docx, role))
        produced.extend([pdf, docx, txt])
        try:
            import pymupdf
            with pymupdf.open(pdf) as document:
                for number, page in enumerate(document):
                    page.get_pixmap(matrix=pymupdf.Matrix(1.5, 1.5)).save(REVIEW / f'{role}-{number+1}.png')
        except ImportError:
            pass
    with zipfile.ZipFile(OUT / 'Suraj-Guvaju-Developer-CVs.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for path in produced: archive.write(path, path.name)
    # Keep the existing compatibility download synchronized.
    (ROOT / 'public/resume.pdf').write_bytes((OUT / 'Suraj-Guvaju-Full-Stack-Developer-CV.pdf').read_bytes())
    print(json.dumps(results, indent=2))
    (REVIEW / 'document-checks.json').write_text(json.dumps(results, indent=2) + '\n')


if __name__ == '__main__':
    main()
