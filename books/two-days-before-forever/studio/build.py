"""Build a standalone offline HTML reading shelf. Use Python 3 and Pillow."""
from pathlib import Path
from html import escape
import io, base64, json, re, sys
from PIL import Image
here=Path(__file__).resolve().parent
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else here.parent

def inline(s):
    s=escape(s)
    saved=[]
    def tok(x):
        saved.append(x)
        return '\x00'+str(len(saved)-1)+'\x00'
    s=re.sub(r'`([^`]+)`', lambda m:tok('<code>'+m[1]+'</code>'),s)
    s=re.sub(r'\[([^\]]+)\]\((https?://[^\s()]+)\)',lambda m:tok('<a href="'+m[2]+'" rel="noreferrer noopener" target="_blank">'+m[1]+'</a>'),s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
    s=re.sub(r'\*(.+?)\*',r'<em>\1</em>',s)
    for i in range(len(saved)-1,-1,-1): s=s.replace('\x00'+str(i)+'\x00',saved[i])
    return s

def md(s):
    out=[]
    for b in re.split(r'\n[ \t]*\n',s.strip()):
        b=b.strip()
        if not b:continue
        if b in ['***','---','* * *']: out.append('<hr>');continue
        if b.startswith('```'):out.append('<pre>'+escape('\n'.join(b.splitlines()[1:-1]))+'</pre>');continue
        listtype=None
        for line in b.splitlines():
            line=line.strip()
            head=re.match(r'^(#{1,6})\s+(.+)',line)
            num=re.match(r'^\d+[.)]\s+(.+)',line)
            bullet=re.match(r'^[-*+]\s+(.+)',line)
            ot='ol' if num else 'ul' if bullet else None
            if listtype!=ot:
                if listtype:out.append('</'+listtype+'>')
                if ot: out.append('<'+ot+'>')
                listtype=ot
            if ot:out.append('<li>'+inline((num or bullet)[1])+'</li>')
            elif head:out.append('<h3>'+inline(head[2])+'</h3>')
            elif line.startswith('>'):out.append('<blockquote>'+inline(line[1:].strip())+'</blockquote>')
            elif line:out.append('<p>'+inline(line)+'</p>')
        if listtype:out.append('</'+listtype+'>')
    return '\n'.join(out)

def raw(p):return p.read_text('utf-8-sig').replace('\r\n','\n').strip()
def title(s,default=''):
    m=re.search(r'^#\s+(.+)$',s,re.M)
    return m[1].strip().strip('*') if m else default
def plain(s):return re.sub(r'[*_`]','',s).strip()
def split(s,default):
    bits=re.split(r'(?m)^# (.+?)\s*$',s)
    pairs=[(plain(bits[i]),bits[i+1].strip()) for i in range(1,len(bits),2)]
    if bits[0].strip():pairs.insert(0,(default,bits[0].strip()))
    if pairs and not pairs[0][1] and len(pairs)>1:pairs.pop(0)
    return pairs
def texthead(s): return re.sub(r'^#\s+.+\n?', '',s,count=1).strip()
def by(s,p):
    search=re.search(r'\b(Claude|DeepSeek|Gemini|Grok|Copilot|ChatGPT)\b',p.stem.replace('_',' ')+' '+texthead(s)[:220], re.I)
    if search: return dict(claude='Claude',deepseek='DeepSeek',gemini='Gemini',grok='Grok',copilot='Copilot',chatgpt='ChatGPT')[search[1].lower()]
    return p.stem.replace('_',' ').title()

data=[]
def add(kind,name,author,parts,src='',filename=''):
    data.append(dict(kind=kind,name=name,author=author,parts=[dict(title=t,html=md(p)) for t,p in parts],src=src,stem=filename))
book=raw(root/'manuscript.md')
add('book','Two Days Before Forever','SOLARA Hennessey · ChatGPT',split(book,'Opening'))
for p in sorted((root/'voices').glob('*.md'), key=lambda f:(f.stem in ('A','B'), f.name)):
    if p.stem.upper() in {'README','CREDITS','NOTES'}:continue
    s=raw(p); name=plain(title(s,p.stem))
    add('story',name,by(s,p),[(name,texthead(s))])
for filename,label in [('Film','Short film'),('Pilot','TV pilot')]:
    p=root/'scripts'/(filename+'.md')
    if p.is_file():
        s=raw(p)
        name=plain(title(s,p.stem))
        add('story',name,label+' · ChatGPT',[(name,texthead(s))])
n=len(data)
if (root/'shared-brief.md').is_file():
    s=raw(root/'shared-brief.md');name=plain(title(s,'The shared invitation'))
    add('invitation',name,'SOLARA Hennessey',[(name,texthead(s))],s,'Shared_Invitation')
for p in sorted((root/'lanterns').glob('0*.md')):
    s=raw(p);name=plain(title(s,p.stem))
    add('guide',name,'SOLARA Hennessey',[(name,texthead(s))],s,p.stem)
buf=io.BytesIO()
im=Image.open(root/'Cover.jpg').convert('RGB')
im.thumbnail((520,780),Image.Resampling.LANCZOS)
im.save(buf,'JPEG',quality=82,optimize=True)
cover=base64.b64encode(buf.getvalue()).decode()
out=(here/'page.html').read_text()
fallback='<nav id="static-toc"><h2>Contents</h2><ul>'
for i,w in enumerate(data):
    fallback+='<li><a href="#static-'+str(i)+'">'+escape(w['name'])+'</a>'
    if i==0:
        fallback+='<ul>'+''.join('<li><a href="#part-'+str(j)+'">'+escape(p['title'])+'</a></li>' for j,p in enumerate(w['parts']))+'</ul>'
    fallback+='</li>'
fallback+='</ul></nav>'
for i,w in enumerate(data):
    fallback+='<section id="static-'+str(i)+'"><h2>'+escape(w['name'])+'</h2><p>'+escape(w['author'])+'</p>'
    for j,p in enumerate(w['parts']):
        if w['name']!=p['title']:
            fallback+='<h3 id="part-'+str(j)+'">'+escape(p['title'])+'</h3>'
        fallback+=p['html']+'<p><a href="#static-toc">Contents ↑</a></p>'
    fallback+='</section>' 
out=out.replace('@COVER@',cover).replace('@FALLBACK@',fallback).replace('@WORKS@',json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c'))
(root/'Story_Lantern.html').write_text(out,encoding='utf-8')
print('Story_Lantern.html',len(out.encode()),'bytes. Sections:',len(data[0]['parts']),'· Versions:',n,'· Writing guides and briefs:',len(data)-n)
print('Attribution:', [(d['name'], d['author']) for d in data[:n]])
