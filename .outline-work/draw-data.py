from pathlib import Path
import re
exec(Path('.outline-work/shapes.py').read_text().split('for name in names:')[0])
specs={'path':['d','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity','fill-rule','stroke-linecap','stroke-linejoin'],'circle':['cx','cy','r','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity'],'ellipse':['cx','cy','rx','ry','fill','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity'],'rect':['x','y','width','height','fill','rx','stroke','stroke-width','opacity','transform','fill-opacity','stroke-opacity']}
for name in ['art','ember-art','grove-astral-art']:
 p=Path('game/src/'+name+'.js');s=Path('.outline-work/'+name+'.before.js').read_text();ranges=raw_ranges(s);tags=[]
 for m in re.finditer(r'<(path|circle|ellipse|rect)\s+([^<>]*?)/>',s):
  if not any(a<=m.start()<b for a,b in ranges):continue
  attrs=dict(re.findall(r'([\w-]+)="([^"]*)"',m[2]));keys=specs[m[1]]
  if set(attrs)-set(keys):continue
  values=[];valid=True
  for key in keys:
   v=attrs.get(key,'')
   if v.startswith('${paint(') and v.endswith(')}'):v='@'+v[9:-3]
   elif '${' in v:valid=False;break
   values.append(v)
  if not valid:continue
  while values and not values[-1]:values.pop()
  tags.append((m.start(),m.end(),m[1]+'|'+'|'.join(values)))
 runs=[]
 for tag in tags:
  if runs and not s[runs[-1][-1][1]:tag[0]].strip():runs[-1].append(tag)
  else:runs.append([tag])
 changes=[]
 for run in runs:
  a,b=run[0][0],run[-1][1]
  # Every art scope containing these tags already owns its palette function.
  headers=list(re.finditer(r'(?:export )?function [^{}]+\{',s[:a]))
  scope=s[headers[-1].start():a] if headers else ''
  if 'paint' not in scope:continue
  replacement='${draw(paint,'+chr(96)+'\n  '+'\n  '.join(x[2] for x in run)+'\n '+chr(96)+')}'
  if len(replacement)<b-a:changes.append((a,b,replacement))
 for a,b,r in reversed(changes):s=s[:a]+r+s[b:]
 s="import {draw} from './svg-shapes.js';\n"+s
 p.write_text(s);print(name,'original',Path('.outline-work/'+name+'.before.js').stat().st_size,'->',p.stat().st_size)
