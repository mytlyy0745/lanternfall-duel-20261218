exec(open('.outline-work/dead-css.py').read())
rules=[[h,b] for h,b in parse(Path('.outline-work/style.candidate.css').read_text())]
def leaves(body):
 return {leaf for d in body.split(';') if ':' in d for leaf in sh.get(d.split(':',1)[0],[d.split(':',1)[0]])}
groups={}
for i,(h,b) in enumerate(rules):
 if not h.startswith('@'):groups.setdefault(h,[]).append(i)
for h,positions in groups.items():
 if len(positions)<2:continue
 target=positions[-1];sels=h.split(',')
 if any(sel not in selector_nodes for sel in sels):continue
 for pos in reversed(positions[:-1]):
  moved=[];kept=[]
  for d in rules[pos][1].split(';'):
   if ':' not in d:continue
   props=leaves(d);blocked=False
   for j in range(pos+1,target):
    other,body=rules[j]
    if other.startswith('@media'):blocked=True;break
    if other.startswith('@') or not (props&leaves(body)):continue
    for a in sels:
     for b in other.split(','):
      if specificity(a)!=specificity(b):continue
      if b not in selector_nodes or selector_nodes[a]&selector_nodes[b]:blocked=True;break
     if blocked:break
    if blocked:break
   (kept if blocked else moved).append(d)
  rules[pos][1]=';'.join(kept)
  if moved:rules[target][1]=';'.join(moved)+';'+rules[target][1]
text='\n'.join(h+'{'+b+'}' for h,b in rules if b)+'\n'
without_keyframes='\n'.join(b for h,b in rules if not h.startswith('@keyframes'))
source=''.join(p.read_text() for p in Path('game/src').glob('*.js'))
unused={h for h,b in rules if h.startswith('@keyframes') and not re.search(r'\b'+h.split()[-1]+r'\b',without_keyframes+source)}
text='\n'.join(h+'{'+b+'}' for h,b in rules if b and h not in unused)+'\n'
Path('game/style.css').write_text(text);print('Merged CSS',len(text.encode()),'unused keyframes',unused)
