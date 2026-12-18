import re
from pathlib import Path
p=Path('game/style.css');s=Path('.outline-work/style.before.css').read_text()
s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
def parse(s):
 out=[];depth=0;start=0;q=None
 for i,c in enumerate(s):
  if q:
   if c==q and s[i-1]!='\\':q=None
   continue
  if c in [chr(39),chr(34)]:q=c;continue
  if c=='{':
   if depth==0:head=s[start:i].strip();body=i+1
   depth+=1
  elif c=='}':
   depth-=1
   if depth==0:out.append((head,s[body:i]));start=i+1
 return out
sh={}
def shorthand(name,leaves):sh[name]=leaves.split()
for name in ['margin','padding','inset','border-width','border-style','border-color']:
 if name.startswith('border-'):leaves=['border-'+x+'-'+name[7:] for x in ['top','right','bottom','left']]
 elif name=='inset':leaves=['top','right','bottom','left']
 else:leaves=[name+'-'+x for x in ['top','right','bottom','left']]
 sh[name]=leaves
for edge in ['top','right','bottom','left']:
 sh['border-'+edge]=['border-'+edge+'-'+x for x in ['width','style','color']]
sh['border']=[x for edge in ['top','right','bottom','left'] for x in sh['border-'+edge]]+['border-image']
shorthand('border-radius','border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius')
shorthand('background','background-color background-image background-position background-size background-repeat background-origin background-clip background-attachment')
shorthand('font','font-style font-variant font-weight font-stretch font-size line-height font-family font-size-adjust font-kerning font-optical-sizing font-feature-settings font-variation-settings')
shorthand('animation','animation-name animation-duration animation-timing-function animation-delay animation-iteration-count animation-direction animation-fill-mode animation-play-state animation-timeline animation-range-start animation-range-end')
shorthand('transition','transition-property transition-duration transition-timing-function transition-delay transition-behavior')
shorthand('flex','flex-grow flex-shrink flex-basis')
shorthand('flex-flow','flex-direction flex-wrap')
shorthand('gap','row-gap column-gap')
shorthand('place-items','align-items justify-items')
shorthand('place-content','align-content justify-content')
shorthand('overflow','overflow-x overflow-y')
shorthand('outline','outline-width outline-style outline-color')
def compact(rules):
 seen=set();ats=set();out=[]
 for head,body in reversed(rules):
  if head.startswith('@'):
   if head.startswith('@keyframes'):
    if head in ats:continue
    ats.add(head)
   elif head.startswith('@media'):body=compact(parse(body))
   out.append((head,body.strip()));continue
  groups={}
  for sel in head.split(','):
   ds=[]
   for d in reversed(body.split(';')):
    if ':' not in d:continue
    prop,val=d.strip().split(':',1);important=bool(re.search(r'!\s*important\s*$',val));leaves=sh.get(prop,[prop])
    keys=[(sel.strip(),leaf,important) for leaf in leaves]
    if not all(k in seen or (k[0],k[1],True) in seen for k in keys):ds.append(d.strip())
    seen.update(keys)
   if ds:groups.setdefault(';'.join(reversed(ds)),[]).append(sel.strip())
  for ds,sels in groups.items():out.append((','.join(sels),ds))
 return '\n'.join(h+'{'+b+'}' for h,b in reversed(out))
p.write_text(compact(parse(s))+'\n')
print('CSS',len(Path('.outline-work/style.before.css').read_bytes()),'->',p.stat().st_size)
