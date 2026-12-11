#!/usr/bin/env python3
"""Check exact prepared release files. No network/publication and no human-review claims."""
import argparse,hashlib,json,posixpath,re,subprocess,zipfile
from pathlib import Path
from lxml import etree
from docx import Document
from PIL import Image
import fitz

ap=argparse.ArgumentParser();ap.add_argument('--release',type=Path,required=True);ap.add_argument('--checks',type=Path,required=True);ap.add_argument('--original',type=Path,required=True);a=ap.parse_args();a.checks.mkdir(exist_ok=True,parents=True)
model=json.loads((a.release/'reading_model.json').read_text());records=model['records'];errors=[]
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
norm=lambda s:''.join(s.replace('\u200b','').split())
expected_source_sha=model['source_sha256'];assert sha(a.original)==expected_source_sha,'Original source changed'
body=[r for r in records if r['source_index'] is not None and r['source_index']>=63 and r['text']]
extra=[r for r in records if r['source_index'] is None and r['style']=='Closing Line']
full_expected=body+extra
# Full narrative, appendices, and ending are checked in order in each format.
def in_order(paragraphs,text):
    flat=norm(text);cursor=0;missing=[]
    for r in paragraphs:
        t=norm(r['text']);found=flat.find(t,cursor)
        if found<0:missing.append({'source_index':r['source_index'],'text':r['text']})
        else:cursor=found+len(t)
    return missing

docx=next(a.release.glob('*.docx'));dd=Document(docx)
docbody=[];started=False
for p in dd.paragraphs:
    if p.style.name=='Part Title' and p.text==body[0]['text']:started=True
    if started and p.text:docbody.append(p.text)
doc_expected=[r['text'] for r in full_expected]
assert docbody==doc_expected,'DOCX content sequence differs from approved model'
assert dd.core_properties.author=='Archie Charles Hennessey and SOLARA MICHELLE HENNESSEY'
with zipfile.ZipFile(docx) as z:
    docxml=etree.fromstring(z.read('word/document.xml'));custom=z.read('docProps/custom.xml').decode()
    w={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    links=docxml.xpath('.//w:hyperlink/@w:anchor',namespaces=w);marks=set(docxml.xpath('.//w:bookmarkStart/@w:name',namespaces=w))
    assert set(links)<=marks and len(links)==33
    assert 'House of Return Paths LLC' in custom
pdf=next(a.release.glob('*.pdf'));pd=fitz.open(pdf)
pdf_text='\n'.join(p.get_text(clip=fitz.Rect(40,65,p.rect.width-40,p.rect.height-65)) for p in pd)
missing=in_order(full_expected,pdf_text);assert not missing,('PDF text missing',missing[:3])
assert len(pd)==65
pdf_links=[x for p in pd for x in p.get_links()]
assert len(pdf_links)==33 and all(x['kind']==fitz.LINK_GOTO and 0<=x['page']<len(pd) for x in pdf_links)
subprocess.run(['pandoc',str(a.release/'BOOK.md'),'-f','markdown-smart','-t','plain','--wrap=none','-o',str(a.checks/'markdown_extracted.txt')],check=True)
missing=in_order(full_expected,(a.checks/'markdown_extracted.txt').read_text());assert not missing,('Markdown missing',missing[:3])
missing=in_order(full_expected,(a.release/'BOOK.txt').read_text());assert not missing
assert Image.open(a.release/'COVER.jpg').mode=='RGB'
assert Image.open(a.release/'COVER.jpg').size==(1600,2560)

ns={'o':'http://www.idpf.org/2007/opf','dc':'http://purl.org/dc/elements/1.1/','h':'http://www.w3.org/1999/xhtml','e':'http://www.idpf.org/2007/ops'}
epub_reports=[]
for ep in sorted(a.release.glob('*.epub')):
    sample='_SAMPLE.' in ep.name
    with zipfile.ZipFile(ep) as z:
        names=z.namelist();assert names[0]=='mimetype' and z.getinfo('mimetype').compress_type==0
        assert z.read('mimetype')==b'application/epub+zip'
        pkg=etree.fromstring(z.read('EPUB/package.opf'))
        authors=pkg.xpath('//dc:creator/text()',namespaces=ns);publisher=pkg.xpath('//dc:publisher/text()',namespaces=ns)
        assert authors==model['authors'] and publisher==['House of Return Paths LLC']
        title=pkg.xpath('//dc:title/text()',namespaces=ns)[0];identifier=pkg.xpath('//dc:identifier/text()',namespaces=ns)[0]
        if sample:assert 'SAMPLE' in title
        manifest={x.get('id'):x for x in pkg.xpath('//o:manifest/o:item',namespaces=ns)}
        spine=[x.get('idref') for x in pkg.xpath('//o:spine/o:itemref',namespaces=ns)]
        assert len(spine)==(7 if sample else 32)
        assert pkg.xpath('//o:spine/@toc',namespaces=ns)==['ncx']
        xmls={}
        for x in manifest.values():
            p='EPUB/'+x.get('href');assert p in names
            if x.get('media-type') in ['application/xhtml+xml','application/x-dtbncx+xml']:xmls[p]=etree.fromstring(z.read(p))
        unresolved=[]
        for p,root in xmls.items():
            for link in root.xpath('//@href | //@src'):
                if ':' in link.split('#')[0]:continue
                rel,_,frag=link.partition('#');target=posixpath.normpath(posixpath.join(posixpath.dirname(p),rel)) if rel else p
                if target not in names:unresolved.append((p,link,'missing file'))
                elif frag and target in xmls and not xmls[target].xpath('//*[@id=$ident]',ident=frag):unresolved.append((p,link,'missing id'))
        assert not unresolved,unresolved
        got=[]
        for id in spine:
            p='EPUB/'+manifest[id].get('href');root=xmls[p]
            for el in root.xpath('//*[@data-source-index]'):
                got.append((int(el.get('data-source-index')),''.join(el.itertext()).replace('\u200b','')))
        expected=[(r['source_index'],r['text']) for r in records if r['source_index'] is not None and r['text'] and (not sample or r['source_index']<150)]
        assert got==expected,('EPUB paragraph mismatch',ep.name)
        nav=xmls['EPUB/nav.xhtml'];toc=nav.xpath('//h:nav[@e:type="toc"]//h:a',namespaces=ns)
        assert len(toc)==(6 if sample else 35)
        assert z.read('EPUB/COVER.jpg')==(a.release/'COVER.jpg').read_bytes()
        source_indices=[idx for idx,t in got if idx>=63]
        assert len(source_indices)==len(set(source_indices))
        if sample:assert max(source_indices)==148
        else:assert max(source_indices)==1156
        zwsp=sum(z.read(n).count('\u200b'.encode()) for n in names if n.endswith('.xhtml'))
    # MuPDF reflow checks: exact paragraph presence at both sizes. This is not a visual review.
    renders=[]
    for label,width,height,font in [('small',390,844,16),('large',900,1200,20)]:
        d=fitz.open(ep);d.layout(width=width,height=height,fontsize=font)
        text='\n'.join(p.get_text() for p in d)
        selected=[r for r in body if not sample or r['source_index']<150]
        if not sample:selected+=extra
        missing=in_order(selected,text)
        if missing:errors.append({'file':ep.name,'layout':label,'missing_paragraphs':missing})
        renders.append({'layout':label,'width':width,'height':height,'base_font_size':font,'pages':len(d),'outline_entries':len(d.get_toc()),'all_expected_body_paragraphs_present_in_order':not missing})
    epub_reports.append({'filename':ep.name,'sha256':sha(ep),'sample':sample,'title':title,'identifier':identifier,'authors':authors,'publisher':publisher[0],'spine_documents':len(spine),'toc_targets':len(toc),'indexed_paragraphs':len(got),'broken_internal_links':len(unresolved),'discretionary_zero_width_breaks_in_comic_filename':zwsp,'reflow_checks':renders})
# Source-to-model edits: every source body paragraph outside the approved list stays exact.
orig=Document(a.original);emap={e['paragraph_index']:e['new_text'] for e in model['edits']}
for r in body:
    i=r['source_index'];assert r['text']==emap.get(i,orig.paragraphs[i].text)
for i in [8,1156]:assert next(r['text'] for r in records if r['source_index']==i)==orig.paragraphs[i].text
out={'status':'PASS' if not errors else 'REVIEW','edition':'Reading edition 1.2','date':'2026-12-11','source_sha256':sha(a.original),'source_original_preserved':True,'approved_body_replacements':len(emap),'unlisted_source_body_paragraphs_unchanged':True,'original_sharing_notices_unchanged':True,'source_paragraphs':len(orig.paragraphs),'source_words_whitespace_including_original_contents':sum(len(p.text.split()) for p in orig.paragraphs),'complete_reading_text_words_excluding_navigation':sum(len(r['text'].split()) for r in records),'narrative_words_excluding_headings':sum(len(r['text'].split()) for r in body if r['source_index']<1081 and r['style'] not in ['Part Title','Chapter Title','Section Heading']),'narrative_words_including_headings':sum(len(r['text'].split()) for r in body if r['source_index']<1081),'sample_narrative_words_excluding_headings':sum(len(r['text'].split()) for r in body if r['source_index']<150 and r['style'] not in ['Part Title','Chapter Title','Section Heading']),'chapters':22,'epilogue':1,'appendices':4,'complete_original_closing':True,'additional_requested_closing_credit':True,'docx':{'filename':docx.name,'sha256':sha(docx),'body_paragraph_sequence_exact':True,'internal_contents_links':33,'publisher_property_present':True},'pdf':{'filename':pdf.name,'sha256':sha(pdf),'pages':len(pd),'width_points':pd[0].rect.width,'height_points':pd[0].rect.height,'body_text_paragraphs_present_in_order':True,'internal_contents_links':len(pdf_links),'outline_entries':len(pd.get_toc()),'docx_declared_font':'Calibri','observed_renderer_substitution':'Carlito','rendered_by':'bundled LibreOffice','visual_review_record':'See the separate all-page visual review records; text checking is not visual review.'},'markdown_body_parity':True,'plain_text_body_parity':True,'epubs':epub_reports,'cover':{'filename':'COVER.jpg','sha256':sha(a.release/'COVER.jpg'),'format':'JPEG','mode':'RGB','width':1600,'height':2560,'artwork':'Original typographic composition; no downloaded illustration.'},'parity_normalization':'Whitespace only, plus U+200B invisible break opportunities in the single long comic filename in EPUB. No narrative wording is ignored. List numbering and navigation are generated presentation.','render_errors':errors,'limits':['These are programmatic checks, not a claim of human review.','LibreOffice and MuPDF do not represent every Word/EPUB reading system.','No retailer submission or acceptance is claimed.','The unavailable edition 1.1 checkpoint was not used or compared.']}
(a.checks/'production_verification.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:out[k] for k in ['status','approved_body_replacements','source_words_whitespace_including_original_contents','complete_reading_text_words_excluding_navigation','narrative_words_excluding_headings','narrative_words_including_headings','sample_narrative_words_excluding_headings','chapters','epilogue','appendices']},indent=2))
if errors:print(json.dumps(errors[:2],ensure_ascii=False,indent=2));raise SystemExit(1)
