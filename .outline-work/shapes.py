from pathlib import Path
import re,json
names=['art','ember-art','grove-astral-art','hero-portraits']
specs={'path':['d','fill','stroke','stroke-width','opacity'],'circle':['cx','cy','r','fill','opacity'],'ellipse':['cx','cy','rx','ry','fill','opacity'],'rect':['x','y','width','height','fill','rx','opacity'],'stop':['stop-color','offset','stop-opacity']}
def raw_ranges(s):
 ranges=[]
 def quoted(i,q):
  i+=1
  while i<len(s):
   if s[i]=='\\':i+=2
   elif s[i]==q:return i+1
   else:i+=1
  raise ValueError('quote')
 def code(i,end=False):
  depth=0
  while i<len(s):
   c=s[i]
   if c in [chr(39),chr(34)]:i=quoted(i,c)
   elif c==chr(96):i=template(i)
   elif s[i:i+2]=='//':i=s.find('\n',i)+1
   elif s[i:i+2]=='/*':i=s.index('*/',i)+2
   elif c=='{':depth+=1;i+=1
   elif c=='}':
    if depth==0 and end:return i+1
    depth-=1;i+=1
   else:i+=1
  return i
 def template(i):
  i+=1;start=i
  while i<len(s):
   if s[i]=='\\':i+=2
   elif s[i]==chr(96):
    ranges.append((start,i));return i+1
   elif s[i:i+2]=='${':
    ranges.append((start,i));i=code(i+2,True);start=i
   else:i+=1
  raise ValueError('template')
 code(0)
 return ranges
for name in names:
 p=Path('game/src/'+name+'.js');s=p.read_text();Path('.outline-work/'+name+'.before.js').write_text(s)
 ranges=raw_ranges(s);used=set();changes=[]
 for m in re.finditer(r'<(path|circle|ellipse|rect|stop)\s+([^<>]*?)/>',s):
  # Only rewrite tags whose static characters occur in template text.
  if not any(a<=m.start()<b for a,b in ranges):continue
  attrs=dict(re.findall(r'([\w-]+)="([^"]*)"',m[2]));kind=m[1];keys=specs[kind]
  if set(attrs)-set(keys):continue
  args=[]
  for key in keys:
   if key not in attrs:args.append('null');continue
   v=attrs[key]
   if v.startswith('${') and v.endswith('}') and v.count('${')==1:args.append(v[2:-1])
   elif '${' in v:args.append(chr(96)+v+chr(96))
   elif re.fullmatch(r'-?(?:\d+(?:\.\d+)?|\.\d+)',v):args.append(v)
   else:args.append(json.dumps(v))
  while args and args[-1]=='null':args.pop()
  replacement='${'+kind+'('+','.join(args)+')}'
  if len(replacement)>=len(m[0]):continue
  changes.append((m.start(),m.end(),replacement));used.add(kind)
 for a,b,r in reversed(changes):s=s[:a]+r+s[b:]
 if used:s="import {"+','.join(sorted(used))+"} from './svg-shapes.js';\n"+s
 p.write_text(s);print(name,len(changes),'saved',Path('.outline-work/'+name+'.before.js').stat().st_size-p.stat().st_size)
