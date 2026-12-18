from decimal import Decimal as D
import re
from pathlib import Path
counts={'M':2,'L':2,'H':1,'V':1,'C':6,'S':4,'Q':4,'T':2,'A':7,'Z':0}
def number(v):
 s=format(v,'f').rstrip('0').rstrip('.') if '.' in format(v,'f') else str(v)
 if s in ['','-0']:return '0'
 return s.replace('-0.','-.') if s.startswith('-0.') else s[1:] if s.startswith('0.') else s
def join(values):
 out=''
 for value in values:
  v=number(value)
  if out and not v.startswith('-') and not (v.startswith('.') and '.' in re.split('[ -]',out)[-1]):out+=' '
  out+=v
 return out
def commands(source):
 tokens=re.findall(r'[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?',source);out=[];i=0;cmd=None
 while i<len(tokens):
  if tokens[i].isalpha():cmd=tokens[i];i+=1
  if cmd.upper()=='Z':out.append((cmd,[]));cmd=None;continue
  n=counts[cmd.upper()];out.append((cmd,[D(x) for x in tokens[i:i+n]]));i+=n
  if cmd=='M':cmd='L'
  elif cmd=='m':cmd='l'
 return out
def absolute(source):
 x=y=sx=sy=D(0);out=[]
 for cmd,v in commands(source):
  kind=cmd.upper();rel=cmd.islower();a=list(v)
  if kind=='Z':x,y=sx,sy;out.append(('Z',[]));continue
  if kind=='H':a=[v[0]+(x if rel else 0),y];kind='L'
  elif kind=='V':a=[x,v[0]+(y if rel else 0)];kind='L'
  elif kind=='A':a[-2:]=[v[-2]+(x if rel else 0),v[-1]+(y if rel else 0)]
  elif rel:a=[n+(x if j%2==0 else y) for j,n in enumerate(v)]
  out.append((kind,a));x,y=a[-2:]
  if kind=='M':sx,sy=x,y
 return out
def optimize(source):
 try:canonical=absolute(source)
 except (ValueError,KeyError,TypeError):return source
 out='';last='';x=y=sx=sy=D(0)
 for kind,a in canonical:
  if kind=='Z':out+='z';x,y=sx,sy;last='z';continue
  rel=list(a)
  if kind=='A':rel[-2:]=[a[-2]-x,a[-1]-y]
  else:rel=[n-(x if j%2==0 else y) for j,n in enumerate(a)]
  choices=[(kind,a),(kind.lower(),rel)]
  if kind=='L':
   if a[1]==y:choices.extend([('H',[a[0]]),('h',[a[0]-x])])
   if a[0]==x:choices.extend([('V',[a[1]]),('v',[a[1]-y])])
  candidates=[]
  for cmd,v in choices:
   nums=join(v);prefix=cmd
   if cmd==last and kind!='M':
    prefix='' if nums.startswith('-') else ' '
   candidates.append((prefix+nums,cmd))
  chunk,last=min(candidates,key=lambda c:len(c[0]));out+=chunk;x,y=a[-2:]
  if kind=='M':sx,sy=x,y
 assert absolute(out)==canonical
 return out if len(out)<len(source) else source
if __name__=='__main__':
 for name in ['art','ember-art','grove-astral-art','hero-portraits']:
  p=Path('game/src/'+name+'.js');s=p.read_text();before=len(s.encode())
  s=re.sub(r'(?m)^( +)(M[^|\n]+)(?=\|)',lambda m:m[1]+optimize(m[2]),s)
  s=re.sub(r'd="(M[^"]+)"',lambda m:'d="'+optimize(m[1])+'"',s)
  s=re.sub(r'path\("(M[^"]+)"',lambda m:'path("'+optimize(m[1])+'"',s)
  s=re.sub(r'\["(M[^"]+)"',lambda m:'["'+optimize(m[1])+'"',s)
  p.write_text(s);print(name,'exact geometry savings',before-len(s.encode()))
