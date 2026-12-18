from pathlib import Path
import re
for name in ['art','ember-art','grove-astral-art','hero-portraits']:
 p=Path('game/src/'+name+'.js');s=p.read_text();before=len(s.encode());used=False
 def run(m):
  global used
  rows=re.findall(r'\$\{path\(([^}\n]*?)\)\}',m[0])
  if len(rows)<3:return m[0]
  used=True;return '${paths([\n  '+',\n  '.join('['+x+']' for x in rows)+'\n ])}'
 s=re.sub(r'\$\{path\([^}\n]*?\)\}(?:\s*\$\{path\([^}\n]*?\)\})+',run,s)
 if used:s=s.replace('import {','import {paths,',1)
 p.write_text(s);print(name,'path run savings',before-len(s.encode()))
