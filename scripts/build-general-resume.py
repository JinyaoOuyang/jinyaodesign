"""Build the general portfolio resume in the supplied purple-accent style.

Run using the bundled Python runtime with reportlab, pypdf, and pypdfium2.
The reference and existing public resume are never modified by this script.
"""
from pathlib import Path
from contextlib import contextmanager
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from pypdf import PdfReader, PdfWriter
from pypdf.generic import (
    ArrayObject, BooleanObject, DictionaryObject, NameObject, NumberObject, TextStringObject,
)
import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output/pdf/Jinyao_Ouyang_General_Resume.pdf'
PREVIEW = ROOT / 'output/pdf/Jinyao_Ouyang_General_Resume.png'
OUT.parent.mkdir(parents=True, exist_ok=True)

PURPLE = '#704BAD'
INK = '#111111'
MUTED = '#5B5962'
LEFT, WIDTH = 54, 504
pdf = canvas.Canvas(str(OUT), pagesize=(612, 792), pageCompression=1)
pdf.setTitle('Jinyao Ouyang | Product Designer & Design Engineer')
pdf.setAuthor('Jinyao Ouyang')
pdf.setSubject('General portfolio resume: product design, interactive experiences, and AI-assisted development')

styles = {
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9, leading=11.7, textColor=HexColor(INK)),
    'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=8.5, leading=10.8, textColor=HexColor(MUTED)),
    'role': ParagraphStyle('role', fontName='Helvetica-Bold', fontSize=9.3, leading=11.9, textColor=HexColor(INK)),
    'small': ParagraphStyle('small', fontName='Helvetica', fontSize=8.6, leading=11.2, textColor=HexColor(INK)),
}
y = 742
reading_order = []
marked_content = []
role_bullets = None


@contextmanager
def marked(tag, siblings):
    mcid = len(marked_content)
    element = {'tag': tag, 'mcid': mcid, 'links': []}
    siblings.append(element)
    marked_content.append(element)
    first_link = pdf._annotationCount
    pdf.addLiteral(f'/{tag} <</MCID {mcid}>> BDC')
    try:
        yield
    finally:
        pdf.addLiteral('EMC')
        element['links'] = range(first_link, pdf._annotationCount)


def add_structure(file):
    writer = PdfWriter(clone_from=file)
    root = writer.root_object
    page = writer.pages[0]
    page_ref = page.indirect_reference
    annotations = page['/Annots']
    parents = ArrayObject([None] * len(marked_content))
    number_tree = ArrayObject([NumberObject(0), parents])

    def dictionary(**entries):
        return DictionaryObject({NameObject('/' + name): value for name, value in entries.items()})

    structure = dictionary(Type=NameObject('/StructTreeRoot'))
    structure_ref = writer._add_object(structure)

    def element_ref(tag, parent):
        element = dictionary(Type=NameObject('/StructElem'), S=NameObject('/' + tag), P=parent, Pg=page_ref)
        return element, writer._add_object(element)

    def add_element(item, parent):
        element, ref = element_ref(item['tag'], parent)
        if 'mcid' in item:
            mcid = item['mcid']
            parents[mcid] = ref
            children = ArrayObject([NumberObject(mcid)])
            for index in item['links']:
                annotation_ref = annotations[index]
                annotation = annotation_ref.get_object()
                key = NumberObject(index + 1)
                uri = annotation['/A']['/URI']
                annotation[NameObject('/StructParent')] = key
                annotation[NameObject('/Contents')] = TextStringObject(uri.removeprefix('mailto:'))
                link, link_ref = element_ref('Link', ref)
                link[NameObject('/K')] = dictionary(Type=NameObject('/OBJR'), Obj=annotation_ref, Pg=page_ref)
                number_tree.extend([key, link_ref])
                children.append(link_ref)
            element[NameObject('/K')] = children[0] if len(children) == 1 else children
        else:
            element[NameObject('/K')] = ArrayObject(add_element(child, ref) for child in item['children'])
        return ref

    document = {'tag': 'Document', 'children': reading_order}
    structure[NameObject('/K')] = add_element(document, structure_ref)
    structure[NameObject('/ParentTree')] = writer._add_object(dictionary(Nums=number_tree))
    structure[NameObject('/ParentTreeNextKey')] = NumberObject(len(annotations) + 1)
    page[NameObject('/StructParents')] = NumberObject(0)
    page[NameObject('/Tabs')] = NameObject('/S')
    root[NameObject('/StructTreeRoot')] = structure_ref
    root[NameObject('/MarkInfo')] = dictionary(Marked=BooleanObject(True))
    root[NameObject('/Lang')] = TextStringObject('en-US')
    root[NameObject('/ViewerPreferences')] = dictionary(DisplayDocTitle=BooleanObject(True))
    page.compress_content_streams()
    writer.write(file)


def text(value, style='body', indent=0, gap=3, tag='P', siblings=reading_order):
    global y
    p = Paragraph(value, styles[style])
    _, height = p.wrap(WIDTH - indent, 740)
    with marked(tag, siblings):
        p.drawOn(pdf, LEFT + indent, y - height)
    y -= height + gap


def section(value):
    global y
    y -= 6
    pdf.setFont('Helvetica-Bold', 10)
    pdf.setFillColor(HexColor(PURPLE))
    with marked('H2', reading_order):
        pdf.drawString(LEFT, y - 10, value.upper())
    y -= 19


def bullet(value):
    pdf.setFont('Helvetica', 9)
    pdf.setFillColor(HexColor(INK))
    item = []
    role_bullets.append({'tag': 'LI', 'children': item})
    with marked('Lbl', item):
        pdf.drawString(LEFT + 2, y - 8.5, '\u2022')
    text(value, indent=11, gap=3, tag='LBody', siblings=item)


def role(value, location_dates):
    global role_bullets
    text(value, 'role', gap=2, tag='H3')
    text(location_dates, 'meta', gap=4)
    role_bullets = []
    reading_order.append({'tag': 'L', 'children': role_bullets})


pdf.setFont('Helvetica-Bold', 18)
pdf.setFillColor(HexColor(INK))
with marked('H1', reading_order):
    pdf.drawString(LEFT, y, 'JINYAO OUYANG')
y -= 16
pdf.setFont('Helvetica', 9.3)
pdf.setFillColor(HexColor(PURPLE))
with marked('P', reading_order):
    pdf.drawString(LEFT, y, 'Product Designer | Design Engineering | Interactive Experiences')
y -= 8
text('Grand Rapids, MI | Open to US Remote &amp; Relocation', 'small', gap=2)
text('<link href="mailto:katherineoyjy@gmail.com" color="#111111">katherineoyjy@gmail.com</link>'
     ' | <link href="https://www.jinyaodesign.com" color="#111111">www.jinyaodesign.com</link>'
     ' | <link href="https://github.com/JinyaoOuyang" color="#111111">github.com/JinyaoOuyang</link>', 'small', gap=10)

text('Product designer and hands-on builder working across digital products and physical-digital experiences. '
     'Connects interaction design, visual systems, and AI-assisted implementation, with experience shipping a '
     'Shopify-backed storefront and delivering gesture-controlled showroom interfaces.', gap=2)

section('Experience')
role('Product Designer &amp; Design Engineer | Yili US Industrial / FLEXI-CASA',
     'Grand Rapids, MI | Feb 2023 - Present')
bullet('Own design and implementation for consumer-facing commerce experiences, from user journeys and information '
       'architecture to responsive interfaces and launch.')
bullet('Designed and shipped a live brand landing page and custom Next.js storefront in three weeks, connecting '
       'product discovery, cart, and checkout to Shopify through the Storefront API.')
bullet('Built a reusable Figma and AI-assisted product-image workflow, delivering 36 images across six SKUs '
       'with shared layout templates and visual review criteria.')
bullet('Partner with US marketing and China-based operations teams to align product content, catalog needs, '
       'implementation constraints, and launch priorities.')

role('Product Designer (Graduate Intern) | TEAGUE', 'Bellevue, WA | Jun 2022 - Dec 2022')
bullet('Explored WebVR and digital product concepts, translating research and user needs into interaction '
       'models and prototypes.')
bullet('Collaborated with design, research, and engineering colleagues to communicate concepts and refine '
       'solutions within technical constraints.')

role('Interactive Experience Designer | Guangzhou Silk Road Visual Technology',
     'Guangzhou, China | Aug 2020 - Aug 2021')
bullet('Designed four Leap Motion gestures, interaction flows, and a three-screen UI for the deployed '
       'TIAN HE YI PIN immersive showroom.')
bullet('Gathered client requirements, incorporated manager and client feedback, and prepared engineering '
       'handoffs; collaborated with engineers during implementation, on-site testing, and delivery.')

role('UX Design Intern | Skyworth', 'China | Jul - Aug 2019')
bullet('Contributed early VR shopping concepts and reviewed information architecture across digital shopping experiences.')

section('Selected Projects')
text('<b><link href="https://www.jinyaodesign.com/work/isleo" color="#111111">Isleo - iOS Focus Companion</link>:</b> '
     'Designed and built a working React Native / Expo app where daily focus grows an island; '
     'created Blender assets, layered reveal animations, and local progress persistence using AI-assisted development.', 'small', gap=5)
text('<b><link href="https://www.jinyaodesign.com/work/trail" color="#111111">Trail - AI Job-Search Copilot</link>:</b> '
     'Designed and built the initial web app and Chrome extension in four days, connecting job capture, '
     'resume-fit analysis, and application tracking with Next.js, Supabase, and OpenRouter.', 'small', gap=5)
text('<b><link href="https://www.jinyaodesign.com" color="#111111">Interactive Portfolio</link>:</b> '
     'Designed and built a custom Next.js website with Blender-authored 3D scenes and hover animations, '
     'using AI coding collaborators and GitHub.', 'small', gap=1)

section('Education')
text('<b>University of Washington</b> - M.S., Technology Innovation (HCI) | 2021-2023', 'small', gap=3)
text('<b>South China University of Technology</b> - B.E., Industrial Design | 2016-2020', 'small', gap=1)

section('Skills')
text('<b>Product &amp; UX:</b> Figma, user flows, interaction design, information architecture, responsive UI, '
     'prototyping, usability testing, visual systems.', 'small', gap=3)
text('<b>Creative &amp; Technical:</b> AI-assisted development, Next.js, Shopify Storefront API, HTML/CSS, '
     'React / React Native / TypeScript (working knowledge), Blender, Claude Code, Codex, GitHub.', 'small', gap=3)
text('<b>Collaboration:</b> Client presentations, stakeholder feedback, engineering handoff, cross-functional '
     'delivery; English and Mandarin.', 'small', gap=0)

assert y >= 36, f'Content too close to the page edge: {y:.1f}'
pdf.save()
add_structure(OUT)
reader = PdfReader(str(OUT))
assert len(reader.pages) == 1
assert len(reader.pages[0].get('/Annots', [])) >= 5
document = pdfium.PdfDocument(str(OUT))
document[0].render(scale=2).to_pil().save(str(PREVIEW))
print(f'PDF: {OUT}\nPreview: {PREVIEW}\nBottom margin: {y:.1f} pt')
