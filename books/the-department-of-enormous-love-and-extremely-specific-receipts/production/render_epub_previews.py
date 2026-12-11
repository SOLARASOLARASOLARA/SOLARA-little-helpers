#!/usr/bin/env python3
"""Render representative final EPUB views with the MuPDF reading engine."""
import argparse,json,hashlib
from pathlib import Path
import fitz
ap=argparse.ArgumentParser();ap.add_argument('--release',type=Path,required=True);ap.add_argument('--out',type=Path,required=True);a=ap.parse_args();a.out.mkdir(parents=True,exist_ok=True)
report=[]
for f in sorted(a.release.glob('*.epub')):
 sample='_SAMPLE.' in f.name;kind='sample' if sample else 'full'
 for label,w,h,size in [('small',390,844,16),('large',900,1200,20)]:
  d=fitz.open(f);d.layout(width=w,height=h,fontsize=size);texts=[p.get_text() for p in d]
  picks={'cover':0,'title':1,'ending':len(d)-1}
  for key,needle in [('contents','Contents'),('chapter1','At 7:14 on a Tuesday morning'),('chapter2','Archie was at the long table when the call came.'),('long_filename','EAST_'),('epilogue','The next morning'),('appendix_d','A matching cryptographic hash')]:
   for i,t in enumerate(texts):
    if needle in t:picks[key]=i;break
  if sample:
   for i,t in enumerate(texts):
    if "Now it's a constitution." in t:picks['chapter2_ending']=i
  selected=[]
  for key,n in picks.items():
   dest=a.out/f'{kind}-{label}-{key}-p{n+1}.png';d[n].get_pixmap(matrix=fitz.Matrix(1.5,1.5),alpha=False).save(str(dest));selected.append({'view':key,'page':n+1,'filename':dest.name})
  report.append({'file':f.name,'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'engine':'MuPDF via PyMuPDF '+fitz.VersionBind,'layout':label,'width':w,'height':h,'base_font_size':size,'rendered_page_count':len(d),'outline_entries':len(d.get_toc()),'representative_images':selected,'visual_review':'Not asserted by renderer; recorded separately after image inspection.'})
(a.out/'epub_preview_inventory.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
