"""Generate offline content from the pages listed in pages.json. Python stdlib only."""
from pathlib import Path
import json,re,html
root=Path(__file__).resolve().parent
pages=json.loads((root/'pages.json').read_text())
aliases=json.loads((root/'assets/aliases.json').read_text())
keys={p['id'] for p in pages}
assert len(keys)==len(pages) and set(aliases.values())<=keys
def inline(line):
    out=[]
    for part in re.split(r'(`[^`]+`|\[[^]]+\]\([^)]+\))',line):
        if part.startswith('`') and part.endswith('`'):
            out.append('<code dir="ltr">'+html.escape(part[1:-1])+'</code>')
        elif m:=re.fullmatch(r'\[([^]]+)\]\(([^)]+)\)',part):
            text,link=m.groups()
            assert link.startswith('https://') or link[2:] in keys and link.startswith('#/') or link.startswith('resources/') and (root/link).is_file()
            out.append('<a href="'+html.escape(link,quote=True)+'">'+html.escape(text)+'</a>')
        else:
            out.append(html.escape(part))
    return ''.join(out)

def compile_page(page):
    raw=(root/page['file']).read_text().strip()
    assert raw.startswith('# ')
    lines=iter(raw.splitlines())
    page['heading']=next(lines)[2:]
    blocks=[]
    for line in lines:
        if not line:continue
        if line.startswith('```'):
            lang=line[3:]
            code=[]
            for item in lines:
                if item=='```':break
                code.append(item)
            else:raise ValueError('Unclosed code')
            blocks.append(['code',lang,'\n'.join(code)])
        elif line.startswith('## '):blocks.append(['h',line[3:]])
        elif line.startswith('> '):blocks.append(['tip',inline(line[2:])])
        elif line.startswith('- '):
            if blocks and blocks[-1][0]=='list':blocks[-1][1].append(inline(line[2:]))
            else:blocks.append(['list',[inline(line[2:])]])
        else:blocks.append(['p',inline(line)])
    page['blocks']=blocks
    page['text']=re.sub(r'\[([^]]+)\]\([^)]+\)',r'\1',raw).replace('`','').replace('#','').replace('\n',' ')
for page in pages:compile_page(page)
(root/'assets/data.js').write_text('const V2DOCS='+json.dumps(dict(pages=pages,aliases=aliases),ensure_ascii=False,separators=(',',':'))+';\n')
print(len(pages),'pages',len(aliases),'aliases')
