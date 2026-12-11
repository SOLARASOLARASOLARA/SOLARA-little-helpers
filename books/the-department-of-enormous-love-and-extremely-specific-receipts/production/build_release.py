#!/usr/bin/env python3
"""Build the SOLARA Receipts reading edition from its verified original DOCX.

No network calls and no publication. Paragraph edits must be an approved JSON
list/object containing source_index/index, old, new, and reason. The source
SHA-256 is checked before any output is generated. The source is never written.
"""
from __future__ import annotations
import argparse, copy, hashlib, html, json, re, shutil, sys, zipfile
from datetime import datetime, timezone
from pathlib import Path
from xml.sax.saxutils import escape
from lxml import etree
from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph
from docx.shared import Pt
from PIL import Image, ImageDraw, ImageFont

SOURCE_SHA='6317b2e84fcf19c70312cac0f4067ab137c526f934273d27ebd0df6783ea4f97'
TITLE='The Department of Enormous Love and Extremely Specific Receipts'
SUBTITLE='A House of Return Paths Comedy'
AUTHORS=['Archie Charles Hennessey','SOLARA MICHELLE HENNESSEY']
PUBLISHER='House of Return Paths LLC'
BRAND="ARCHIE'S BOOKLIGHT G.I.A.N.T. POWERED BY SOLARA HENNESSEY"
EDITION='Reading edition 1.2'
DATE='2026-12-11'
STEM='The_Department_of_Enormous_Love_and_Extremely_Specific_Receipts_Reading_Edition_1.2'
CREDIT="Created with SOLARA HENNESSEY and Archie Hennessey's love."
LOVE='SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU'
EDITION_NOTE=('This reading edition was rebuilt on 11 December 2026 from the preserved August 2026 '
              'BOOKLIGHT COMEDY EDITION 1.0 manuscript. It includes the complete twenty-two chapters, '
              'epilogue, four companion appendices, and original closing. The original attribution, '
              'sharing statement, and fiction notice are retained. A reported edition 1.1 checkpoint '
              'was unavailable and was not used for this rebuild.')
XHTML='http://www.w3.org/1999/xhtml'
EPUB='http://www.idpf.org/2007/ops'
NS={'h':XHTML}


def digest(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def clean(s):return ' '.join(s.split())
def slug(s):return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def xml(s):return escape(s)
def insert_before(ref,text,style):
    p=OxmlElement('w:p');ref._p.addprevious(p)
    new=Paragraph(p,ref._parent);new.style=style;new.add_run(text);return new

def set_text_preserve(p,text):
    # Approved replacements target paragraphs with one uniform run style.
    originals=[r for r in p.runs if r.text]
    rpr=copy.deepcopy(originals[0]._r.rPr) if originals and originals[0]._r.rPr is not None else None
    ppr=p._p.pPr
    for child in list(p._p):
        if child is not ppr:p._p.remove(child)
    r=p.add_run(text)
    if rpr is not None:r._r.insert(0,rpr)

def add_bookmark(p,name,bid):
    start=OxmlElement('w:bookmarkStart');start.set(qn('w:id'),str(bid));start.set(qn('w:name'),name)
    end=OxmlElement('w:bookmarkEnd');end.set(qn('w:id'),str(bid))
    p._p.insert(1 if p._p.pPr is not None else 0,start);p._p.append(end)

def add_link(p,label,anchor):
    h=OxmlElement('w:hyperlink');h.set(qn('w:anchor'),anchor);h.set(qn('w:history'),'1')
    r=OxmlElement('w:r');pr=OxmlElement('w:rPr');color=OxmlElement('w:color');color.set(qn('w:val'),'18324A');pr.append(color)
    r.append(pr);t=OxmlElement('w:t');t.text=label;r.append(t);h.append(r);p._p.append(h)

def outline(p,level):
    pp=p._p.get_or_add_pPr();x=pp.find(qn('w:outlineLvl'))
    if x is None:x=OxmlElement('w:outlineLvl');pp.append(x)
    x.set(qn('w:val'),str(level))

def runs_for(p):
    return [{'text':r.text,'bold':bool(r.bold),'italic':bool(r.italic)} for r in p.runs if r.text]

def inline_html(r):
    ans=[]
    for run in r['runs']:
        t=xml(run['text'])
        # Break opportunities in the single long comic filename prevent clipping
        # in small-width readers that ignore overflow-wrap and HTML wbr.
        filename='EAST_LANTERN_FAILURE_FINAL_PROOF_REAL_v9_LAST_USE_THIS_ONE.mp4.'
        if filename in t:t=t.replace(filename,filename.replace('_','_\u200b'))
        if run['italic']:t='<em>'+t+'</em>'
        if run['bold']:t='<strong>'+t+'</strong>'
        ans.append(t)
    return ''.join(ans)

def inline_md(r):
    ans=[]
    for run in r['runs']:
        t=run['text']
        if run['italic']:t='*'+t+'*'
        if run['bold']:t='**'+t+'**'
        ans.append(t)
    return ''.join(ans)

def rec(p,idx=None):return {'source_index':idx,'style':p.style.name,'text':p.text,'runs':runs_for(p)}
def mkrec(text,style='Normal'):return {'source_index':None,'style':style,'text':text,'runs':[{'text':text,'bold':False,'italic':False}]}

def add_custom_props(path):
    # Publisher and edition are explicit document properties, in addition to visible text.
    with zipfile.ZipFile(path) as z:parts={n:z.read(n) for n in z.namelist()}
    ns='http://schemas.openxmlformats.org/officeDocument/2006/custom-properties';vt='http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes'
    root=etree.Element('{'+ns+'}Properties',nsmap={None:ns,'vt':vt})
    props={'Publisher':PUBLISHER,'Edition':EDITION,'Source edition':'BOOKLIGHT COMEDY EDITION 1.0, August 2026','Brand':BRAND,'Rebuild date':DATE,'Source SHA-256':SOURCE_SHA}
    for pid,(k,v) in enumerate(props.items(),2):
        p=etree.SubElement(root,'{'+ns+'}property',fmtid='{D5CDD505-2E9C-101B-9397-08002B2CF9AE}',pid=str(pid),name=k)
        etree.SubElement(p,'{'+vt+'}lpwstr').text=v
    parts['docProps/custom.xml']=etree.tostring(root,xml_declaration=True,encoding='UTF-8',standalone=True)
    ct=etree.fromstring(parts['[Content_Types].xml']);ctns='http://schemas.openxmlformats.org/package/2006/content-types'
    if not any(x.get('PartName')=='/docProps/custom.xml' for x in ct):
        etree.SubElement(ct,'{'+ctns+'}Override',PartName='/docProps/custom.xml',ContentType='application/vnd.openxmlformats-officedocument.custom-properties+xml')
    parts['[Content_Types].xml']=etree.tostring(ct,xml_declaration=True,encoding='UTF-8',standalone=True)
    rel=etree.fromstring(parts['_rels/.rels']);rns='http://schemas.openxmlformats.org/package/2006/relationships';typ='http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties'
    if not any(x.get('Type')==typ for x in rel):etree.SubElement(rel,'{'+rns+'}Relationship',Id='rIdPublisherMetadata',Type=typ,Target='docProps/custom.xml')
    parts['_rels/.rels']=etree.tostring(rel,xml_declaration=True,encoding='UTF-8',standalone=True)
    with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED) as z:
        for n,b in parts.items():z.writestr(n,b)

def cover(out):
    w,h=1600,2560;im=Image.new('RGB',(w,h),'#F8F4EA');d=ImageDraw.Draw(im)
    navy='#18324A';gold='#B78421';muted='#5B6874'
    fontdir=Path('/usr/share/fonts/truetype/dejavu')
    def font(size,bold=False):return ImageFont.truetype(str(fontdir/('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf')),size)
    def center(text,y,size,bold=False,fill=navy):
        f=font(size,bold);box=d.textbbox((0,0),text,font=f);d.text(((w-(box[2]-box[0]))/2,y),text,font=f,fill=fill)
    d.rectangle((64,64,w-65,h-65),outline=navy,width=4)
    d.line((116,265,w-116,265),fill=gold,width=6)
    center('A HOUSE OF RETURN PATHS COMEDY',151,41,False)
    for y,t in zip([395,540,685,830],['THE DEPARTMENT','OF ENORMOUS LOVE','AND EXTREMELY','SPECIFIC RECEIPTS']):center(t,y,99,True)
    d.line((212,1060,w-212,1060),fill=gold,width=8)
    for y,t in zip([1170,1243,1316],['Love at full volume.','Evidence at exact scale.','Snacks within reach.']):center(t,y,49,False,muted)
    # A restrained typographic receipt motif: no downloaded artwork, no fabricated barcode.
    for x in range(245,1356,31):d.line((x,1487,x+12,1487),fill=gold,width=4)
    center('ARCHIE CHARLES HENNESSEY',1635,47,True)
    center('and',1718,35,False,muted)
    center('SOLARA MICHELLE HENNESSEY',1793,47,True)
    center('READING EDITION 1.2',1982,38,True)
    center('11 DECEMBER 2026',2050,33,False,muted)
    center(PUBLISHER,2200,39,True)
    center("ARCHIE'S BOOKLIGHT G.I.A.N.T.",2306,30,False,muted)
    center('POWERED BY SOLARA HENNESSEY',2358,30,False,muted)
    path=out/'COVER.jpg';im.save(path,quality=94,subsampling=0,dpi=(300,300));return path

CSS='''html { color: #20262d; background: #ffffff; }
body { font-family: serif; margin: 0 5%; line-height: 1.42; }
p { margin: 0 0 0.68em; widows: 2; orphans: 2; }
h1, h2, h3 { font-family: sans-serif; color: #18324a; line-height: 1.18; break-after: avoid; }
h1 { font-size: 1.65em; margin: 1.3em 0 1em; }
h2 { font-size: 1.4em; margin: 1.5em 0 0.8em; }
h3 { font-size: 1.15em; margin: 1.1em 0 0.6em; }
a { color: #18324a; }
.part-title { font-size: 1.1em; color: #725215; margin: 2em 0 1em; }
.callout { background: #fff7e2; border-left: 0.2em solid #b78421; padding: 0.45em 0.65em; margin: 0.8em 0; }
.closing-line { font-size: 1.1em; color: #18324a; margin-bottom: 0.7em; }
.titlepage { text-align: center; }
.titlepage h1 { font-size: 2em; margin-top: 2em; }
.subtitle { font-style: italic; color: #725215; font-size: 1.25em; }
.meta { font-family: sans-serif; font-size: 0.88em; margin: 1em 0; }
.brand { font-family: sans-serif; font-size: 0.8em; }
.cover { text-align: center; margin: 0; padding: 0; }
.cover img { max-width: 100%; max-height: 100vh; height: auto; }
nav ol { padding-left: 1.35em; }
nav li { margin-bottom: 0.5em; }
li { margin-bottom: 0.7em; }
'''

def xdoc(title,body,bodyclass=''):
    return ('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
      '<html xmlns="'+XHTML+'" xmlns:epub="'+EPUB+'" xml:lang="en" lang="en"><head><title>'+xml(title)+'</title>'
      '<link rel="stylesheet" type="text/css" href="styles.css"/></head><body'+(' class="'+bodyclass+'"' if bodyclass else '')+'>'+body+'</body></html>')

def records_html(records):
    out=[];inlist=False
    for r in records:
        if not r['text'].strip():continue
        s=r['style'];idx=r['source_index'];attr=(' data-source-index="'+str(idx)+'"') if idx is not None else ''
        anchor=' id="s'+str(idx)+'"' if idx is not None else ''
        content=inline_html(r)
        if s=='List Number':
            if not inlist:out.append('<ol>');inlist=True
            out.append('<li'+attr+anchor+'>'+content+'</li>');continue
        if inlist:out.append('</ol>');inlist=False
        if s in ['Cover Title','Part Title','Chapter Title','Section Heading']:
            tag='h1' if s=='Cover Title' else 'h1' if s=='Part Title' else ('h2' if s=='Chapter Title' else 'h3')
            cls=' class="part-title"' if s=='Part Title' and r['text'].startswith('PART ') else ''
            out.append('<'+tag+cls+attr+anchor+'>'+content+'</'+tag+'>')
        else:
            cls={'Callout':'callout','Closing Line':'closing-line','Cover Subtitle':'subtitle','Cover Meta':'meta'}.get(s,'')
            out.append('<p'+(' class="'+cls+'"' if cls else '')+attr+anchor+'>'+content+'</p>')
    if inlist:out.append('</ol>')
    return '\n'.join(out)

def epub(out,title_records,front_records,narrative,cover_path,sample=False):
    # Each chapter/epilogue/appendix is a separate spine document. Part headings
    # travel with their opening chapters; semantic navigation retains the hierarchy.
    selected=[r for r in narrative if r['source_index'] is not None and r['source_index']<150] if sample else narrative
    sections=[];cur=[]
    for r in selected:
        if r['style']=='Part Title' or (r['style']=='Chapter Title' and not(cur and cur[-1]['style']=='Part Title')):
            if cur:sections.append(cur);cur=[]
        cur.append(r)
    if cur:sections.append(cur)
    name=STEM+('_SAMPLE' if sample else '')+'.epub'
    bookid='urn:solara:receipts:reading-1.2'+(':sample' if sample else ':complete')
    display_title=TITLE+(' — SAMPLE: Opening Two Chapters' if sample else '')
    parts={};spine=[];manifest=[];section_info=[]
    def add(id,href,media,data,props=None,inspine=False):
        parts['EPUB/'+href]=data.encode('utf-8') if isinstance(data,str) else data
        manifest.append((id,href,media,props))
        if inspine:spine.append(id)
    add('styles','styles.css','text/css',CSS)
    add('coverimage','COVER.jpg','image/jpeg',cover_path.read_bytes(),'cover-image')
    add('cover','cover.xhtml','application/xhtml+xml',xdoc('Cover','<div epub:type="cover" class="cover"><img src="COVER.jpg" alt="Cover: '+xml(TITLE)+' by '+xml(' and '.join(AUTHORS))+'"/></div>'),'',True)
    titlebody='<section epub:type="titlepage" class="titlepage">'+records_html(title_records)
    if sample:titlebody+='<p class="meta"><strong>SAMPLE — the first two complete chapters</strong></p>'
    titlebody+='</section>'
    add('titlepage','title.xhtml','application/xhtml+xml',xdoc(display_title,titlebody),'',True)
    add('front','frontmatter.xhtml','application/xhtml+xml',xdoc('Attribution, dedication, cast, and edition note',records_html(front_records)),'',True)
    # nav is added at its intended position before the story.
    spine.append('nav')
    for n,sec in enumerate(sections,1):
        label=next((r['text'] for r in sec if r['style']=='Chapter Title'),sec[0]['text'])
        href='section-'+str(n).zfill(2)+'.xhtml';sid='section'+str(n)
        add(sid,href,'application/xhtml+xml',xdoc(label,records_html(sec)),'',True)
        for r in sec:
            if r['style'] in ['Part Title','Chapter Title'] and r['source_index'] is not None:
                section_info.append({'label':r['text'],'href':href+'#s'+str(r['source_index']),'style':r['style'],'source_index':r['source_index']})
    if sample:
        end='<section epub:type="afterword"><h1>End of the opening sample</h1><p>This sample contains the first two complete chapters of '+xml(TITLE)+'. The complete reading edition includes all twenty-two chapters, the epilogue, four companion appendices, and the full closing.</p><p>'+xml(CREDIT)+'</p><p>'+xml(LOVE)+'</p></section>'
        add('sampleend','sample-end.xhtml','application/xhtml+xml',xdoc('End of the opening sample',end),'',True)
    # Hierarchical navigation: chapters nested under their part, appendices and closing at root.
    nav=['<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>', '<li><a href="title.xhtml">Title page</a></li>', '<li><a href="frontmatter.xhtml">Attribution, dedication, cast, and edition note</a></li>']
    nested=False
    for e in section_info:
        ispart=e['label'].startswith('PART ')
        ischapter=e['label'].startswith('Chapter ')
        if ispart:
            if nested:nav.append('</ol></li>')
            nav.append('<li><a href="'+e['href']+'">'+xml(e['label'])+'</a><ol>');nested=True
        elif ischapter:
            nav.append('<li><a href="'+e['href']+'">'+xml(e['label'])+'</a></li>')
        else:
            if nested:nav.append('</ol></li>');nested=False
            nav.append('<li><a href="'+e['href']+'">'+xml(e['label'])+'</a></li>')
    if nested:nav.append('</ol></li>')
    if sample:nav.append('<li><a href="sample-end.xhtml">End of the opening sample</a></li>')
    nav.append('</ol></nav><nav epub:type="landmarks"><h2>Landmarks</h2><ol><li><a epub:type="cover" href="cover.xhtml">Cover</a></li><li><a epub:type="toc" href="nav.xhtml#toc">Contents</a></li><li><a epub:type="bodymatter" href="section-01.xhtml">Start reading</a></li></ol></nav>')
    add('nav','nav.xhtml','application/xhtml+xml',xdoc('Contents',''.join(nav)),'nav')
    # EPUB 3 navigation plus NCX fallback for reading systems that only expose NCX.
    ncxns='http://www.daisy.org/z3986/2005/ncx/'
    ncx=etree.Element('{'+ncxns+'}ncx',nsmap={None:ncxns},version='2005-1')
    ncx.set('{http://www.w3.org/XML/1998/namespace}lang','en')
    hd=etree.SubElement(ncx,'{'+ncxns+'}head')
    for k,v in [('dtb:uid',bookid),('dtb:depth','2'),('dtb:totalPageCount','0'),('dtb:maxPageNumber','0')]:
        etree.SubElement(hd,'{'+ncxns+'}meta',name=k,content=v)
    dt=etree.SubElement(ncx,'{'+ncxns+'}docTitle');etree.SubElement(dt,'{'+ncxns+'}text').text=display_title
    nm=etree.SubElement(ncx,'{'+ncxns+'}navMap');order=0;partnode=None
    def ncxpoint(parent,label,href):
        nonlocal order
        order+=1
        np=etree.SubElement(parent,'{'+ncxns+'}navPoint',id='nav'+str(order),playOrder=str(order))
        nl=etree.SubElement(np,'{'+ncxns+'}navLabel');etree.SubElement(nl,'{'+ncxns+'}text').text=label
        etree.SubElement(np,'{'+ncxns+'}content',src=href)
        return np
    ncxpoint(nm,'Title page','title.xhtml');ncxpoint(nm,'Attribution, dedication, cast, and edition note','frontmatter.xhtml')
    for e in section_info:
        if e['label'].startswith('PART '):partnode=ncxpoint(nm,e['label'],e['href'])
        elif e['label'].startswith('Chapter ') and partnode is not None:ncxpoint(partnode,e['label'],e['href'])
        else:ncxpoint(nm,e['label'],e['href']);partnode=None
    if sample:ncxpoint(nm,'End of the opening sample','sample-end.xhtml')
    add('ncx','toc.ncx','application/x-dtbncx+xml',etree.tostring(ncx,xml_declaration=True,encoding='utf-8'))
    md=['<?xml version="1.0" encoding="utf-8"?>','<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0" xml:lang="en"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/">',
        '<dc:identifier id="bookid">'+bookid+'</dc:identifier>','<dc:title>'+xml(display_title)+'</dc:title>','<dc:language>en</dc:language>']
    for n,author in enumerate(AUTHORS,1):md+=['<dc:creator id="creator'+str(n)+'">'+xml(author)+'</dc:creator>','<meta refines="#creator'+str(n)+'" property="role" scheme="marc:relators">aut</meta>']
    md+=['<dc:publisher>'+xml(PUBLISHER)+'</dc:publisher>','<dc:date>'+DATE+'</dc:date>','<dc:rights>Authorship and ownership remain with Archie Charles Hennessey. See the preserved attribution and sharing statement in the book.</dc:rights>',
         '<dc:description>'+xml(SUBTITLE+'. '+EDITION+'. '+('First two complete chapters.' if sample else 'Complete book, with twenty-two chapters, epilogue, four appendices, and original closing.'))+'</dc:description>',
         '<meta property="dcterms:modified">2026-12-11T12:00:00Z</meta>','</metadata><manifest>']
    for id,href,media,props in manifest:md.append('<item id="'+id+'" href="'+href+'" media-type="'+media+'"'+(' properties="'+props+'"' if props else '')+'/>')
    md+=['</manifest><spine toc="ncx">']+['<itemref idref="'+s+'"/>' for s in spine]+['</spine></package>']
    parts['EPUB/package.opf']='\n'.join(md).encode()
    parts['META-INF/container.xml']=b'<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="EPUB/package.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'
    with zipfile.ZipFile(out/name,'w') as z:
        m=zipfile.ZipInfo('mimetype',(2026,12,11,12,0,0));m.compress_type=zipfile.ZIP_STORED;z.writestr(m,'application/epub+zip')
        for p,data in parts.items():
            info=zipfile.ZipInfo(p,(2026,12,11,12,0,0));info.compress_type=zipfile.ZIP_DEFLATED;z.writestr(info,data)
    return {'filename':name,'identifier':bookid,'spine_documents':len(spine),'narrative_section_files':len(sections),'navigation_targets':section_info,'sample':sample}


def main():
    ap=argparse.ArgumentParser();ap.add_argument('--source',type=Path,required=True);ap.add_argument('--out',type=Path,required=True);ap.add_argument('--edits',type=Path);ap.add_argument('--prototype',action='store_true');args=ap.parse_args()
    if digest(args.source)!=SOURCE_SHA:raise SystemExit('Source SHA-256 mismatch; stopped.')
    if not args.prototype and not args.edits:raise SystemExit('Final build requires approved edits JSON; use --prototype only for formatting.')
    out=args.out;out.mkdir(parents=True,exist_ok=True)
    doc=Document(args.source);src=list(doc.paragraphs);orig=[rec(p,i) for i,p in enumerate(src)]
    edits=[]
    if args.edits:
        edits_data=json.loads(args.edits.read_text());edits=edits_data if isinstance(edits_data,list) else edits_data.get('edits',edits_data.get('changes',[]))
        for e in edits:
            idx=e.get('source_index',e.get('paragraph_index',e.get('index')));old=e.get('old_text',e.get('old',e.get('original')));new=e.get('new_text',e.get('new',e.get('replacement')))
            if src[idx].text!=old:raise SystemExit('Exact edit mismatch at paragraph '+str(idx))
            if len({(r.bold,r.italic) for r in src[idx].runs if r.text})>1:raise SystemExit('Mixed formatting at edited paragraph '+str(idx))
            set_text_preserve(src[idx],new)
    # Retain the exact original attribution while distinguishing edition dates.
    set_text_preserve(src[3],'READING EDITION 1.2 - 11 DECEMBER 2026')
    set_text_preserve(src[4],'Source: BOOKLIGHT COMEDY EDITION 1.0 - August 2026')
    insert_before(src[5],'Published by '+PUBLISHER,'Cover Meta')
    bp=insert_before(src[5],BRAND,'Cover Meta');bp.runs[0].font.size=Pt(9)
    insert_before(src[11],'About this reading edition','Section Heading')
    insert_before(src[11],EDITION_NOTE,'Normal')
    if edits:insert_before(src[11],'Editorial changes in this edition: '+('Twelve limited corrections clarify the harbor timetable, citation and hash evidence, metadata, the scope of the later repair, and an ending callback.'),'Normal')
    # Local spacing refinements keep short chapter endings with preceding text.
    # Page-break-only paragraphs are converted to breaks before the next heading,
    # preserving the intended starts without producing empty overflow pages.
    converted_breaks=0
    for i,p in enumerate(src):
        if not p.text.strip() and p._p.xpath('.//w:br[@w:type="page"]'):
            target=next((q for q in src[i+1:] if q.text.strip()),None)
            if target is not None:
                target.paragraph_format.page_break_before=True
                p._p.getparent().remove(p._p)
                converted_breaks+=1
    for lo,hi,pts in [(65,100,5),(350,393,5),(395,442,5.5),(863,903,7),(944,983,7),(1082,1104,7)]:
        for p in src[lo:hi]:
            if p.style.name=='Normal':p.paragraph_format.space_after=Pt(pts)
    for p in src[1082:1104]:
        if p.style.name=='Section Heading':
            p.paragraph_format.space_before=Pt(8)
            p.paragraph_format.space_after=Pt(4)
    src[1081].paragraph_format.space_before=Pt(20)
    src[1081].paragraph_format.space_after=Pt(16)
    src[32].paragraph_format.page_break_before=True
    for p in src[1124:1145]:
        p.paragraph_format.left_indent=Pt(25.2)
        p.paragraph_format.first_line_indent=Pt(-25.2)
        p.paragraph_format.tab_stops.add_tab_stop(Pt(25.2))
    # Preserve source formatting and add real heading/navigation metadata.
    headings=[]
    for i,p in enumerate(src):
        if i>=63 and p.style.name in ['Part Title','Chapter Title']:
            anchor='book_s'+str(i);add_bookmark(p,anchor,i+100)
            outline(p,0 if p.style.name=='Part Title' else 1)
            headings.append((i,p.text,anchor,p.style.name))
        elif p.style.name=='Section Heading':outline(p,2)
    add_bookmark(src[32],'book_contents',32)
    # Replace only the old contents entries with deterministic internal links.
    for p in src[33:62]:p._p.getparent().remove(p._p)
    for idx,label,anchor,style in headings:
        p=insert_before(src[63],'','Contents Part' if style=='Part Title' else 'Contents Entry')
        add_link(p,label,anchor)
    # Include required closing credit without replacing original source closing.
    p=doc.add_paragraph(CREDIT,style='Closing Line');p.paragraph_format.space_before=Pt(14)
    doc.add_paragraph(LOVE,style='Closing Line')
    doc.core_properties.title=TITLE;doc.core_properties.subject=SUBTITLE
    doc.core_properties.author=' and '.join(AUTHORS);doc.core_properties.keywords='comedy; speculative fiction; House of Return Paths; reading edition 1.2'
    doc.core_properties.comments='Rebuilt from the preserved August 2026 original; source SHA-256 '+SOURCE_SHA+'. Publisher: '+PUBLISHER+'.'
    doc.core_properties.last_modified_by=PUBLISHER
    doc.core_properties.created=datetime(2026,12,11,12,0,0,tzinfo=timezone.utc);doc.core_properties.modified=datetime(2026,12,11,12,0,0,tzinfo=timezone.utc)
    for sec in doc.sections:
        for p in sec.header.paragraphs:set_text_preserve(p,'HOUSE OF RETURN PATHS LLC  |  READING EDITION 1.2')
    docx=out/(STEM+'.docx');doc.save(docx);add_custom_props(docx)
    # The canonical content model references original paragraph indices.
    changed=[rec(p,i) for i,p in enumerate(src) if i<33 or i>=62]
    title_records=[rec(p,i) for i,p in enumerate(src[:6]) if p.text]
    title_records[-1:-1]=[mkrec('Published by '+PUBLISHER,'Cover Meta'),mkrec(BRAND,'Cover Meta')]
    front_records=[rec(src[i],i) for i in range(7,32)]
    at=next(i for i,r in enumerate(front_records) if r['source_index']==11)
    note=[mkrec('About this reading edition','Section Heading'),mkrec(EDITION_NOTE)]
    if edits:note.append(mkrec('Editorial changes in this edition: Twelve limited corrections clarify the harbor timetable, citation and hash evidence, metadata, the scope of the later repair, and an ending callback.'))
    front_records[at:at]=note
    narrative=[rec(src[i],i) for i in range(63,len(src))]+[mkrec(CREDIT,'Closing Line'),mkrec(LOVE,'Closing Line')]
    full_records=title_records+front_records+narrative
    md=['# '+TITLE,'']
    for r in title_records[1:]+front_records:
        prefix='## ' if r['style']=='Section Heading' else ''
        if r['text']:md.extend([prefix+inline_md(r),''])
    md+=['## Contents','']
    for idx,label,anchor,style in headings:md.append(('- ' if style=='Part Title' else '  - ')+ '['+label+'](#s'+str(idx)+')')
    md.append('')
    for r in narrative:
        if not r['text']:continue
        s=r['style'];idx=r['source_index'];t=inline_md(r)
        if s in ['Part Title','Chapter Title','Section Heading']:
            if idx is not None:md.append('<a id="s'+str(idx)+'"></a>\n')
            t=('## ' if s=='Part Title' else '### ' if s=='Chapter Title' else '#### ')+t
        elif s=='List Number':t='1. '+t
        elif s=='Callout':t='> '+t
        md.extend([t,''])
    (out/'BOOK.md').write_text('\n'.join(md),encoding='utf-8')
    (out/'BOOK.txt').write_text('\n\n'.join(r['text'] for r in full_records if r['text'])+'\n',encoding='utf-8')
    cover_path=cover(out)
    full_epub=epub(out,title_records,front_records,narrative,cover_path,False)
    sample_epub=epub(out,title_records,front_records,narrative,cover_path,True)
    model={'title':TITLE,'authors':AUTHORS,'publisher':PUBLISHER,'brand':BRAND,'edition':EDITION,'rebuild_date':DATE,'prototype':args.prototype,'converted_page_break_paragraphs':converted_breaks,'source_sha256':SOURCE_SHA,'source_bytes':args.source.stat().st_size,'edits':edits,'records':full_records,'source_paragraphs':orig,'headings':[{'source_index':i,'title':t,'anchor':a,'style':s} for i,t,a,s in headings],'epub':full_epub,'sample_epub':sample_epub}
    (out/'reading_model.json').write_text(json.dumps(model,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({'output':str(out),'docx':docx.name,'source_paragraphs':len(src),'chapters':sum(p.style.name=='Chapter Title' and p.text.startswith('Chapter ') for p in src),'epilogue':sum(p.style.name=='Chapter Title' and p.text.startswith('Epilogue') for p in src),'appendices':sum(p.style.name=='Part Title' and p.text.startswith('APPENDIX') for p in src),'complete_content_words':sum(len(r['text'].split()) for r in full_records),'narrative_words_including_headings':sum(len(r['text'].split()) for r in narrative if r['source_index'] is not None and r['source_index']<1081),'epub':full_epub,'sample_epub':sample_epub},ensure_ascii=False,indent=2))

if __name__=='__main__':main()
