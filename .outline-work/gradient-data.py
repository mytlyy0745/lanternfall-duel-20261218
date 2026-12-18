from pathlib import Path
import re
for name in ['art','ember-art','grove-astral-art']:
 p=Path('game/src/'+name+'.js');s=p.read_text();before=len(s.encode());tags=[]
 for m in re.finditer(r'<(linearGradient|radialGradient)\s+([^<>]*?)>(.*?)</\1>',s,re.S):
  kind,attrs,body=m.groups();attrs=dict(re.findall(r'([\w-]+)="([^"]*)"',attrs))
  if set(attrs)-{'id','x1','y1','x2','y2'}:continue
  ident=attrs.get('id','')
  if not ident.startswith('${id}-'):continue
  stops=[]
  for st in re.finditer(r'<stop\s+([^<>]*?)/>',body):
   a=dict(re.findall(r'([\w-]+)="([^"]*)"',st[1]))
   if set(a)-{'stop-color','offset','stop-opacity'}:break
   fields=[a.get(k,'') for k in ['stop-color','offset','stop-opacity']]
   while not fields[-1]:fields.pop()
   stops.append(','.join(fields))
  else:
   fields=[('linear' if kind=='linearGradient' else 'radial'),ident[6:],attrs.get('x2',''),attrs.get('y2',''),';'.join(stops),attrs.get('x1',''),attrs.get('y1','')]
   while not fields[-1]:fields.pop()
   tags.append((m.start(),m.end(),'|'.join(fields)))
 runs=[]
 for tag in tags:
  if runs and not s[runs[-1][-1][1]:tag[0]].strip():runs[-1].append(tag)
  else:runs.append([tag])
 for run in reversed(runs):
  replacement='${gradients(id,'+chr(96)+'\n '+'\n '.join(x[2] for x in run)+'\n '+chr(96)+')}'
  s=s[:run[0][0]]+replacement+s[run[-1][1]:]
 if runs:s=s.replace('import {draw}', 'import {draw,gradients}')
 s=re.sub(r'(?m)^  path\|',' ',s)
 p.write_text(s);print(name,'gradient/data savings',before-len(s.encode()))
