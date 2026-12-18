from pathlib import Path
import re,json
def value(v):
 if v is None:return 'null'
 if re.fullmatch(r'-?(?:\d+(?:\.\d+)?|\.\d+)',v):return v
 if re.fullmatch(r'\$\{id\}[-\w]+',v):return 'id+'+json.dumps(v[5:])
 if '${' in v:return chr(96)+v+chr(96)
 return json.dumps(v)
for name in ['art','ember-art','grove-astral-art','hero-portraits']:
 p=Path('game/src/'+name+'.js');s=p.read_text();before=len(s.encode());used=set()
 def convert(m):
  tag,attrs,body=m.groups();attrs=dict(re.findall(r'([\w-]+)="([^"]*)"',attrs))
  stops=re.findall(r'\$\{stop\((.*?)\)\}',body)
  if not stops or re.sub(r'\$\{stop\((.*?)\)\}','',body).strip():return m[0]
  kind='linear' if tag=='linearGradient' else 'radial'
  if set(attrs)-set(['id','x1','y1','x2','y2'] if kind=='linear' else ['id']):return m[0]
  table='['+','.join('['+v+']' for v in stops)+']'
  args=[value(attrs.get('id')),table]
  if kind=='linear':
   args.extend(value(attrs.get(k)) for k in ['x2','y2','x1','y1'])
   while args[-1]=='null':args.pop()
  used.add(kind);return '${'+kind+'('+','.join(args)+')}'
 s=re.sub(r'<(linearGradient|radialGradient)\s+([^<>]*?)>(.*?)</\1>',convert,s,flags=re.S)
 if used:
  s=s.replace('import {','import {'+','.join(sorted(used))+',',1)
  if not re.search(r'\bstop\(',s):s=s.replace(',stop}', '}').replace('stop,','')
 p.write_text(s);print(name,'gradient savings',before-len(s.encode()))
